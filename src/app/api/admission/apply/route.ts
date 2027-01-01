import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  isEmailConfigured,
  sendAdmissionEmails,
  type AdmissionFormData,
} from "~/lib/email";
import {
  isAdmissionStorageConfigured,
  persistAdmission,
} from "~/lib/admissions";
import { isRateLimited } from "~/lib/rate-limit";

export const dynamic = "force-dynamic";

const text = (max: number) => z.string().trim().max(max);
const required = (max: number) => text(max).min(1);
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9][0-9\s-]{6,19}$/, "Enter a valid phone number");

const admissionSchema = z.object({
  studentName: required(100),
  fatherName: required(100),
  motherName: text(100).optional(),
  dob: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date of birth")
    .refine((v) => {
      const d = new Date(`${v}T00:00:00Z`);
      if (Number.isNaN(d.getTime())) return false;
      const year = d.getUTCFullYear();
      return year >= 1990 && d.getTime() <= Date.now();
    }, "Enter a valid date of birth"),
  gender: required(20),
  gradeApplying: required(40),
  cnicOrBForm: text(20).optional(),
  previousSchool: text(150).optional(),
  guardianName: required(100),
  relationToStudent: text(40).optional(),
  mobileNo: phone,
  emergencyContact: z.union([phone, z.literal("")]).optional(),
  email: z.string().trim().max(254).email("Enter a valid email address"),
  address: required(300),
  academicSession: text(20).optional(),
  transportNeeded: text(10).optional(),
  remarks: text(1000).optional(),
  /** Honeypot: hidden from people, filled in by bots. */
  website: z.string().optional(),
});

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function clientIp(req: Request): string {
  return (
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

export async function POST(req: Request) {
  if (await isRateLimited(`admission:${clientIp(req)}`, MAX_PER_WINDOW, WINDOW_MS)) {
    return NextResponse.json(
      {
        error:
          "Too many applications from this connection. Please try again later.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = admissionSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    const message =
      first?.message && first.code !== "invalid_type"
        ? first.message
        : "Please fill out all required fields marked with *.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
  const input = parsed.data;

  const year = new Date().getFullYear();
  const registrationId = `MSN-ADM-${year}-${randomUUID().replace(/-/g, "").slice(0, 10).toUpperCase()}`;

  // Honeypot filled: pretend success so bots don't adapt, but send nothing.
  if (input.website) {
    return NextResponse.json({
      success: true,
      message: "Application submitted successfully!",
      registrationId,
    });
  }


  const applicationData: AdmissionFormData = {
    registrationId,
    studentName: input.studentName,
    fatherName: input.fatherName,
    motherName: input.motherName ?? "",
    dob: input.dob,
    gender: input.gender,
    gradeApplying: input.gradeApplying,
    cnicOrBForm: input.cnicOrBForm ?? "",
    previousSchool: input.previousSchool ?? "",
    guardianName: input.guardianName,
    relationToStudent: input.relationToStudent ?? "Parent/Guardian",
    mobileNo: input.mobileNo,
    emergencyContact: input.emergencyContact ?? "",
    email: input.email,
    address: input.address,
    academicSession: input.academicSession ?? `${year}–${year + 1}`,
    transportNeeded: input.transportNeeded ?? "No",
    remarks: input.remarks ?? "",
  };

  // Durability first: persist to private R2 prefix before email, so an
  // SMTP outage can no longer lose an application.
  let stored = false;
  if (isAdmissionStorageConfigured()) {
    try {
      await persistAdmission(applicationData);
      stored = true;
    } catch (error) {
      console.error(`[admission] persist failed for ${registrationId}:`, error);
    }
  }
  let emailed = false;
  if (isEmailConfigured() || process.env.NODE_ENV !== "production") {
    try {
      await sendAdmissionEmails(applicationData);
      emailed = true;
    } catch (error) {
      console.error(
        `[admission] failed to send application ${registrationId}:`,
        error,
      );
    }
  }
  if (!stored && !emailed) {
    return NextResponse.json(
      {
        error:
          "Online applications are temporarily unavailable. Please call or WhatsApp the school office to apply.",
      },
      { status: 503 },
    );
  }

  // Log only the reference number: applicant details are personal data.
  console.log(`[admission] application ${registrationId} received`);

  return NextResponse.json({
    success: true,
    message: "Application submitted successfully!",
    registrationId,
  });
}
