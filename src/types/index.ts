export interface SimulationConfig {
  workDays: number;
  restDays: number;
  inductionDays: number;
  simulationDays: number;
}

export type SupervisorState = "S" | "I" | "P" | "B" | "D" | "-";

export interface DayData {
  day: number;
  s1: SupervisorState;
  s2: SupervisorState;
  s3: SupervisorState;
  countP: number;
  alert: string | null;
}

export interface SupervisorAgent {
  id: string;
  state: SupervisorState;
  daysInState: number;
  totalPDays: number;
  hasWorkedEver: boolean;
  lockedUntil: number;
}
