import type {
  DayData,
  SimulationConfig,
  SupervisorAgent,
  SupervisorState,
} from "../types";

/**
 * Genera el ciclo estático del Supervisor 1 (S1) basado en la configuración.
 * S1 es la referencia inmutable del sistema.
 */
const generateS1Cycle = (
  totalDays: number,
  config: SimulationConfig,
): SupervisorState[] => {
  const { workDays, restDays, inductionDays } = config;
  const timeline: SupervisorState[] = [];
  let isFirstCycle = true;

  while (timeline.length < totalDays) {
    timeline.push("S");
    const iDays = isFirstCycle ? inductionDays : 0;
    for (let k = 0; k < iDays; k++) timeline.push("I");
    const pDays = workDays - 1 - iDays;
    for (let k = 0; k < pDays; k++) timeline.push("P");
    timeline.push("B");
    const dDays = restDays - 1;
    for (let k = 0; k < dDays; k++) timeline.push("D");
    isFirstCycle = false;
  }
  return timeline.slice(0, totalDays);
};

/**
 * Motor de simulación. Utiliza una máquina de estados con "Lookahead" (previsión)
 * para garantizar la cobertura de 2 supervisores en todo momento.
 */
export const calculateSchedule = (config: SimulationConfig): DayData[] => {
  const totalDays = config.simulationDays;
  const timeline: DayData[] = [];
  const s1Timeline = generateS1Cycle(totalDays, config);

  const s2: SupervisorAgent = {
    id: "S2",
    state: "S",
    daysInState: 0,
    totalPDays: 0,
    hasWorkedEver: false,
    lockedUntil: -1,
  };
  const s3: SupervisorAgent = {
    id: "S3",
    state: "-",
    daysInState: 0,
    totalPDays: 0,
    hasWorkedEver: false,
    lockedUntil: -1,
  };

  // Calcula días necesarios para llegar a P (Viaje + Inducción + Descanso previo)
  const calculatePrepTime = (agent: SupervisorAgent): number => {
    const inductionNeeded = !agent.hasWorkedEver ? config.inductionDays : 0;
    let days = 1 + inductionNeeded;
    if (agent.state === "B") days += 1;
    return days;
  };

  // FASE 1: Transiciones de Estado Naturales
  for (let currentDay = 0; currentDay < totalDays; currentDay++) {
    const s1State = s1Timeline[currentDay];

    [s2, s3].forEach((agent) => {
      if (currentDay <= agent.lockedUntil) {
        return;
      }

      if (agent.state === "B") {
        if (agent.daysInState >= 1) {
          agent.state = "D";
          agent.daysInState = 0;
        }
      } else if (agent.state === "S") {
        if (agent.daysInState >= 1) {
          if (!agent.hasWorkedEver) {
            agent.state = "I";
            agent.daysInState = 0;
            agent.lockedUntil = currentDay + config.inductionDays - 1;
          } else {
            agent.state = "P";
            agent.daysInState = 0;
            agent.totalPDays = 0;
          }
        }
      } else if (agent.state === "I") {
        agent.state = "P";
        agent.daysInState = 0;
        agent.totalPDays = 0;
        agent.hasWorkedEver = true;
      }
    });

    const agentsAvailable = [s2, s3].filter(
      (a) => (a.state === "D" || a.state === "-") && currentDay > a.lockedUntil,
    );

    // FASE 2: Previsión (Lookahead)
    // Despertamos a S2/S3 con antelación si detectamos que S1 dejará de perforar pronto.
    agentsAvailable.forEach((agent) => {
      const prepTime = calculatePrepTime(agent);
      const targetDay = currentDay + prepTime;

      if (targetDay < totalDays) {
        const futureS1 = s1Timeline[targetDay];

        if (futureS1 !== "P") {
          agent.state = "S";
          agent.daysInState = 0;
        }
      }
    });

    // FASE 3: Resolución de Conflictos (Regla de 3)
    const isP = (s: SupervisorState) => s === "P";
    const pCount =
      (isP(s1State) ? 1 : 0) +
      (isP(s2.state) ? 1 : 0) +
      (isP(s3.state) ? 1 : 0);

    // Si hay exceso de personal, baja el supervisor con mayor fatiga acumulada
    if (pCount === 3) {
      if (s2.totalPDays >= s3.totalPDays) {
        s2.state = "B";
        s2.daysInState = 0;
      } else {
        s3.state = "B";
        s3.daysInState = 0;
      }
    }

    // Ajuste visual para bloqueos
    if (currentDay <= s2.lockedUntil && !s2.hasWorkedEver) s2.state = "I";
    if (currentDay <= s3.lockedUntil && !s3.hasWorkedEver) s3.state = "I";

    timeline.push({
      day: currentDay,
      s1: s1State,
      s2: s2.state,
      s3: s3.state,
      countP: 0,
      alert: null,
    });

    if (s2.state === "P") s2.totalPDays++;
    if (s3.state === "P") s3.totalPDays++;

    s2.daysInState++;
    s3.daysInState++;
  }

  // Validación final y alertas
  timeline.forEach((d) => {
    let c = 0;
    if (d.s1 === "P") c++;
    if (d.s2 === "P") c++;
    if (d.s3 === "P") c++;
    d.countP = c;

    // Buffer de arranque para evitar falsos positivos iniciales
    const buffer = config.inductionDays + 2;

    if (d.day > buffer) {
      if (c === 3) d.alert = "ERROR: 3 Perforando";
      if (c === 1) d.alert = "ERROR: Solo 1 Perforando";
    }
  });

  return timeline;
};
