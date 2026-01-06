import React, { useState, type FC } from "react";
import {
  FaBed,
  FaBriefcase,
  FaCalculator,
  FaCalendarAlt,
  FaCog,
  FaExclamationCircle,
  FaUserGraduate,
} from "react-icons/fa";
import type { SimulationConfig } from "../types";

interface ConfigurationFormProps {
  onCalculate: (config: SimulationConfig) => void;
}

interface FormErrors {
  workDays?: string;
  restDays?: string;
  inductionDays?: string;
  simulationDays?: string;
  general?: string;
}

export const ConfigurationForm: FC<ConfigurationFormProps> = ({
  onCalculate,
}) => {
  const [formData, setFormData] = useState<SimulationConfig>({
    workDays: 14,
    restDays: 7,
    inductionDays: 5,
    simulationDays: 30,
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (data: SimulationConfig): boolean => {
    const newErrors: FormErrors = {};

    if (data.workDays < 1) newErrors.workDays = "Mínimo 1 día";
    if (data.restDays < 1) newErrors.restDays = "Mínimo 1 día";
    if (data.inductionDays < 1) newErrors.inductionDays = "Mínimo 1 día";

    if (data.inductionDays >= data.workDays) {
      newErrors.inductionDays = `Debe ser menor a Días Trabajo (${data.workDays})`;
    }

    const cycleLength = data.workDays + data.restDays;
    if (data.simulationDays < cycleLength) {
      newErrors.simulationDays = `Mínimo un ciclo completo (${cycleLength} días)`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numValue = value === "" ? 0 : parseInt(value);

    const updatedData = {
      ...formData,
      [name]: numValue,
    };

    setFormData(updatedData);

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate(formData)) {
      onCalculate(formData);
    }
  };

  const inputContainerClass = "relative group";

  const getInputClasses = (hasError: boolean) =>
    `w-full h-10 px-3 bg-neutral-950/50 border rounded-lg text-sm text-white transition-all outline-none ` +
    (hasError
      ? "border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
      : "border-neutral-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 hover:border-neutral-700 placeholder-neutral-600");

  const iconBoxClass = (colorClass: string) =>
    `flex items-center justify-center w-6 h-6 rounded bg-${colorClass}-500/10 text-${colorClass}-400 mr-2`;

  return (
    <div className="w-full max-w-5xl mx-auto mt-8">
      <div className="bg-neutral-900/80 backdrop-blur-sm p-6 rounded-xl border border-white/5 shadow-2xl transition-all">
        <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
          <div className="p-2 bg-neutral-800 rounded-lg border border-neutral-700">
            <FaCog className="text-neutral-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white leading-tight">
              Parámetros del Régimen
            </h2>
            <p className="text-xs text-neutral-500">
              Configura los ciclos de trabajo y descanso.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-7">
            <div className={inputContainerClass}>
              <div className="flex items-center mb-2">
                <div className={iconBoxClass("blue")}>
                  <FaBriefcase size={10} />
                </div>
                <label className="text-xs font-medium text-neutral-300">
                  Días Trabajo (N)
                </label>
              </div>
              <input
                type="number"
                name="workDays"
                min="1"
                value={formData.workDays || ""}
                onChange={handleChange}
                className={getInputClasses(!!errors.workDays)}
              />
              {errors.workDays && (
                <div className="absolute -bottom-5 left-0 text-[10px] text-red-400 flex items-center gap-1 animate-pulse">
                  <FaExclamationCircle /> {errors.workDays}
                </div>
              )}
            </div>

            <div className={inputContainerClass}>
              <div className="flex items-center mb-2">
                <div className={iconBoxClass("emerald")}>
                  <FaBed size={10} />
                </div>
                <label className="text-xs font-medium text-neutral-300">
                  Días Descanso (M)
                </label>
              </div>
              <input
                type="number"
                name="restDays"
                min="1"
                value={formData.restDays || ""}
                onChange={handleChange}
                className={getInputClasses(!!errors.restDays)}
              />
              {errors.restDays && (
                <div className="absolute -bottom-5 left-0 text-[10px] text-red-400 flex items-center gap-1 animate-pulse">
                  <FaExclamationCircle /> {errors.restDays}
                </div>
              )}
            </div>

            <div className={inputContainerClass}>
              <div className="flex items-center mb-2 justify-between w-full">
                <div className="flex items-center">
                  <div className={iconBoxClass("amber")}>
                    <FaUserGraduate size={10} />
                  </div>
                  <label className="text-xs font-medium text-neutral-300">
                    Días Inducción
                  </label>
                </div>
              </div>
              <input
                type="number"
                name="inductionDays"
                min="1"
                value={formData.inductionDays || ""}
                onChange={handleChange}
                className={getInputClasses(!!errors.inductionDays)}
              />
              {errors.inductionDays && (
                <div className="absolute -bottom-5 left-0 text-[10px] text-red-400 flex items-center gap-1 animate-pulse whitespace-nowrap">
                  <FaExclamationCircle /> {errors.inductionDays}
                </div>
              )}
            </div>

            <div className={inputContainerClass}>
              <div className="flex items-center mb-2">
                <div className={iconBoxClass("purple")}>
                  <FaCalendarAlt size={10} />
                </div>
                <label className="text-xs font-medium text-neutral-300">
                  Total Días
                </label>
              </div>
              <input
                type="number"
                name="simulationDays"
                min="1"
                value={formData.simulationDays || ""}
                onChange={handleChange}
                className={getInputClasses(!!errors.simulationDays)}
              />
              {errors.simulationDays && (
                <div className="absolute -bottom-5 left-0 text-[10px] text-red-400 flex items-center gap-1 animate-pulse whitespace-nowrap">
                  <FaExclamationCircle /> {errors.simulationDays}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end mt-10 border-t border-white/5 pt-4">
            <button
              type="submit"
              // Deshabilitamos visualmente si hay errores graves visibles
              className="group relative flex items-center gap-2 h-10 px-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400
              text-white text-sm font-medium tracking-wide rounded-lg shadow-lg shadow-blue-900/20 border border-blue-400/20 
              transition-all duration-200 active:scale-[0.98] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaCalculator className="text-blue-100 group-hover:text-white transition-colors text-xs" />
              <span>Calcular</span>
              <div className="absolute inset-0 rounded-lg bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
