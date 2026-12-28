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

export type ExperienceSection =
  | "architecture"
  | "aiEngineering"
  | "leadership"
  | "contributions"
  | "impact";

export type Experience = {
  id: string;
  startDate: EmploymentDate;
  endDate: EmploymentDate | null;
  featured: boolean;
  technologies?: readonly string[];
  sections?: readonly ExperienceSection[];
};
