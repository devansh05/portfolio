import type { Experience } from "@/types/experience";

export const EXPERIENCES = [
  {
    id: "wex",
    startDate: "2026-02",
    endDate: null,
  },
  {
    id: "walmart",
    startDate: "2024-09",
    endDate: "2026-01",
  },
  {
    id: "nielsen",
    startDate: "2021-10",
    endDate: "2024-09",
  },
] as const satisfies readonly Experience[];
