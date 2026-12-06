export type Plan = {
  id: "sesion" | "mensual" | "trimestral";
  name: string;
  price: number; // en euros
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "sesion",
    name: "Sesión individual",
    price: 60,
    period: "pago único",
    description: "Ideal para resolver un bloqueo concreto o conocernos.",
    features: ["1 sesión de 60 min", "Resumen y plan de acción", "Seguimiento por email 7 días"],
  },
  {
    id: "mensual",
    name: "Programa mensual",
    price: 200,
    period: "al mes",
    description: "Acompañamiento continuo para avanzar con constancia.",
    features: [
      "4 sesiones de 60 min",
      "Plan de objetivos personalizado",
      "Soporte por WhatsApp",
      "Ejercicios y recursos semanales",
    ],
    highlighted: true,
  },
  {
    id: "trimestral",
    name: "Transformación 90 días",
    price: 540,
    period: "pago único",
    description: "Un proceso completo para un cambio profundo.",
    features: [
      "12 sesiones de 60 min",
      "Evaluación inicial y final",
      "Soporte prioritario",
      "Acceso a todos los recursos",
    ],
  },
];

export function getPlan(id: string) {
  return PLANS.find((p) => p.id === id);
}
