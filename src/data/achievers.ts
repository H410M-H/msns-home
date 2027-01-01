// Single source of truth for board distinction holders (homepage + popups).
export interface Achiever {
  name: string;
  year: number;
  rollNo: string;
  marks: number;
}

export const allAchievers: Achiever[] = [
  // --- Original Data ---
  { name: "Saqib Zafar", year: 2010, rollNo: "-", marks: 899 },
  { name: "Faizan Shafique", year: 2010, rollNo: "-", marks: 834 },
  { name: "Hafiz Faizan Azam", year: 2010, rollNo: "-", marks: 822 },
  { name: "Gul-e-Saman", year: 2012, rollNo: "405130", marks: 842 },
  { name: "Rehan Asif", year: 2012, rollNo: "431818", marks: 804 },
  { name: "Friha Kanwal", year: 2012, rollNo: "405128", marks: 798 },
  { name: "Malik Usama Mehmood", year: 2013, rollNo: "441421", marks: 831 },
  { name: "Hassan Mehmood", year: 2013, rollNo: "441420", marks: 816 },
  { name: "Furhan Ansar", year: 2013, rollNo: "441433", marks: 792 },
  { name: "Tahir Akbar", year: 2014, rollNo: "453224", marks: 762 },
  { name: "Ayesha Siddiqa", year: 2014, rollNo: "404150", marks: 760 },
  { name: "Faiza Mushtaq", year: 2014, rollNo: "404151", marks: 760 },
  { name: "Hafsa Asif", year: 2015, rollNo: "404709", marks: 912 },
  { name: "Tehreem Naz", year: 2016, rollNo: "422042", marks: 990 },
  { name: "Saffa Irfan", year: 2016, rollNo: "421884", marks: 912 },
  { name: "Zahdan Khalid", year: 2016, rollNo: "405552", marks: 856 },
  { name: "Dua Cheema", year: 2016, rollNo: "421353", marks: 835 },
  { name: "Ali Hassan Hussain", year: 2017, rollNo: "416278", marks: 1001 },
  { name: "Hassaan Azam", year: 2017, rollNo: "433765", marks: 938 },
  { name: "Nihad Ahmad Bajwa", year: 2018, rollNo: "406207", marks: 1012 },
  { name: "Haram Khalid", year: 2018, rollNo: "118468", marks: 909 },
  { name: "Ali Suleman Butt", year: 2019, rollNo: "413467", marks: 950 },
  { name: "Ali Haider", year: 2019, rollNo: "413219", marks: 950 },
  { name: "Arbab Mushtaq", year: 2020, rollNo: "489996", marks: 970 },
  { name: "Aleena Suleman", year: 2021, rollNo: "508830", marks: 1090 },
  { name: "Adan Irfan", year: 2021, rollNo: "508824", marks: 1075 },
  { name: "Hassan Butt", year: 2021, rollNo: "404726", marks: 938 },
  { name: "Ibrar Hussain Butt", year: 2022, rollNo: "403416", marks: 1005 },
  { name: "Hajra Asif", year: 2022, rollNo: "483997", marks: 958 },

  // --- 10th Class Distinctions (2023–2024) ---
  { name: "Faiqa Irfan", year: 2023, rollNo: "500490", marks: 1042 },
  { name: "Dawood Ali", year: 2024, rollNo: "402849", marks: 1017 },
  { name: "Syeda Hadia Kazmi", year: 2024, rollNo: "484558", marks: 1014 },
  { name: "Talha Akram", year: 2024, rollNo: "403068", marks: 1014 },
  { name: "Mehak", year: 2024, rollNo: "472410", marks: 992 },

  // --- 9th Class Distinctions ---
  {
    name: "Mukarram Fayaz Cheema (9th)",
    year: 2024,
    rollNo: "104562",
    marks: 524,
  },
  { name: "Ayesha Mehmood (9th)", year: 2024, rollNo: "263207", marks: 521 },
  { name: "Zaryab Faisal (9th)", year: 2024, rollNo: "104441", marks: 513 },
  {
    name: "Abdul Hadi Warraich (9th)",
    year: 2024,
    rollNo: "104472",
    marks: 506,
  },
  { name: "Muhammad Hassam (9th)", year: 2024, rollNo: "104414", marks: 506 },
  { name: "Muhammad Zaid (9th)", year: 2024, rollNo: "104066", marks: 501 },
  { name: "Syeda Hadia Kazmi (9th)", year: 2023, rollNo: "203552", marks: 483 },
  {
    name: "Sibgha Farooq Cheema (9th)",
    year: 2024,
    rollNo: "201070",
    marks: 466,
  },
  {
    name: "Abdul Rehman Mansha (9th)",
    year: 2024,
    rollNo: "104664",
    marks: 457,
  },
  { name: "Abdullah Zubair (9th)", year: 2024, rollNo: "104335", marks: 438 },
  { name: "Aneeba Fatima (9th)", year: 2024, rollNo: "200810", marks: 412 },
  { name: "Um e Kulsoom (9th)", year: 2024, rollNo: "201184", marks: 407 },

  // --- Result 2025 ---
  { name: "M. Zaid Bin Haroon", year: 2025, rollNo: "403348", marks: 1134 },
  { name: "M. Ali Rafay", year: 2025, rollNo: "403438", marks: 1121 },
  { name: "Mukarram Fayaz Cheema", year: 2025, rollNo: "403773", marks: 1120 },
  { name: "M. Ibraheem", year: 2025, rollNo: "403354", marks: 1047 },
  { name: "Abdul Hadi Warraich", year: 2025, rollNo: "403623", marks: 1045 },
  { name: "Umer Saleem", year: 2025, rollNo: "403497", marks: 1044 },
  { name: "Sibgha Farooq Cheema", year: 2025, rollNo: "482362", marks: 1016 },
  { name: "Aneeba Fatima", year: 2025, rollNo: "482254", marks: 922 },

  // --- 10th Class Distinctions (2026) ---
  { name: "Momina", year: 2026, rollNo: "489953", marks: 1122 },
  { name: "Rehan Akhtar", year: 2026, rollNo: "403428", marks: 1037 },
  { name: "Ateeqa Noreen", year: 2026, rollNo: "490206", marks: 1011 },
  { name: "Saira Nasar", year: 2026, rollNo: "489817", marks: 909 },
  { name: "Shuja Ahmed", year: 2026, rollNo: "403666", marks: 894 },
  { name: "Faizan Ali", year: 2026, rollNo: "403605", marks: 892 },
  { name: "Armaan Ansar", year: 2026, rollNo: "489708", marks: 871 },
  { name: "Subhan Ali", year: 2026, rollNo: "403132", marks: 837 },
  { name: "Umama Shahbaz", year: 2026, rollNo: "490314", marks: 819 },
  { name: "Hira Tariq", year: 2026, rollNo: "489966", marks: 817 },
  { name: "Muhammad Ahmad", year: 2026, rollNo: "403271", marks: 782 },
  { name: "Muhammad Abdullah", year: 2026, rollNo: "403152", marks: 773 },
  { name: "Noor Fatima", year: 2026, rollNo: "489803", marks: 747 },
  {
    name: "Muhammad Mahir Yar Cheema",
    year: 2026,
    rollNo: "403589",
    marks: 712,
  },
  { name: "Jannat Shahzad", year: 2026, rollNo: "490171", marks: 702 },
  { name: "Mohammad Sobhan Jamil", year: 2026, rollNo: "584550", marks: 657 },
];
