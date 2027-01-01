import {
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import { BUCKET, s3Client } from "~/lib/s3";
import type { AdmissionFormData } from "~/lib/email";

/** Private prefix: never in PUBLIC_MEDIA_PREFIXES, so /api/images can't serve it. */
export const ADMISSIONS_PREFIX = "admissions/";

export function isAdmissionStorageConfigured(): boolean {
  return Boolean(
    process.env.AWS_ACCESS_KEY_ID ?? process.env.S3_ACCESS_KEY_ID,
  ) && Boolean(process.env.AWS_SECRET_ACCESS_KEY ?? process.env.S3_SECRET_ACCESS_KEY);
}

export function admissionKey(registrationId: string): string {
  const year = /MSN-ADM-(\d{4})-/.exec(registrationId)?.[1] ?? "unknown";
  return `${ADMISSIONS_PREFIX}${year}/${registrationId}.json`;
}

export async function persistAdmission(data: AdmissionFormData): Promise<void> {
  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: admissionKey(data.registrationId),
      Body: JSON.stringify({ ...data, receivedAt: new Date().toISOString() }),
      ContentType: "application/json",
      CacheControl: "private, no-store",
    }),
  );
}

export async function listAdmissions(limit = 100) {
  const page = await s3Client.send(
    new ListObjectsV2Command({
      Bucket: BUCKET,
      Prefix: ADMISSIONS_PREFIX,
      MaxKeys: Math.min(Math.max(limit, 1), 500),
    }),
  );
  return (page.Contents ?? [])
    .filter((o) => o.Key?.endsWith(".json"))
    .map((o) => ({
      registrationId: o.Key!.split("/").pop()!.replace(/\.json$/, ""),
      key: o.Key,
      lastModified: o.LastModified?.toISOString(),
      size: o.Size,
    }))
    .sort((a, b) => (b.lastModified ?? "").localeCompare(a.lastModified ?? ""));
}

export async function getAdmission(registrationId: string) {
  if (!/^MSN-ADM-\d{4}-[A-Z0-9]{10}$/.test(registrationId)) return null;
  const res = await s3Client.send(
    new GetObjectCommand({ Bucket: BUCKET, Key: admissionKey(registrationId) }),
  );
  if (!res.Body) return null;
  return JSON.parse(await res.Body.transformToString()) as unknown;
}
