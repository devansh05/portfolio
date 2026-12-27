export type EmploymentMonth =
  | "01"
  | "02"
  | "03"
  | "04"
  | "05"
  | "06"
  | "07"
  | "08"
  | "09"
  | "10"
  | "11"
  | "12";

export type EmploymentDate = `${number}-${EmploymentMonth}`;

export type Experience = {
  id: string;
  startDate: EmploymentDate;
  endDate: EmploymentDate | null;
};