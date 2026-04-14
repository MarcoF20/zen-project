export const services = [
  {
    id: 1,
    name: "Reformer Pilates",
    description:
      "Entrenamiento de bajo impacto enfocado en la fuerza, la postura y el movimiento controlado usando la maquina",
    category: "pilates",
    level: "intermediate",
    price: "$18 USD",

  },
  {
    id: 2,
    name: "Barre Sculpt",
    description:
      "Una fusion dinamica de movimientos inspirados en ballet, entrenamiento de fuerza, diseñado para tonificar musculos",
    category: "barre",
    level: "all",
    price: "$15 USD",
  },
  {
    id: 3,
    name: "Mat Pilates Essentials",
    description:
      "Clase enfocada en estabilidad, flexibilidad y control de la respiracion, ideal para principiantes",
    category: "pilates",
    level: "beginner",
    price: "$12 USD",
  },
  {
    id: 4,
    name: "Reformer Pilates",
    description:
      "Entrenamiento de bajo impacto enfocado en la fuerza, la postura y el movimiento controlado usando la maquina",
    category: "pilates",
    level: "intermediate",
    price: "$18 USD",

  },
  {
    id: 5,
    name: "Barre Sculpt",
    description:
      "Una fusion dinamica de movimientos inspirados en ballet, entrenamiento de fuerza, diseñado para tonificar musculos",
    category: "barre",
    level: "all",
    price: "$15 USD",
  },
  {
    id: 6,
    name: "Mat Pilates Essentials",
    description:
      "Clase enfocada en estabilidad, flexibilidad y control de la respiracion, ideal para principiantes",
    category: "pilates",
    level: "beginner",
    price: "$12 USD",
  },
];
export const teachers = [
  {
    id: 1,
    name: "Sofia Laurent",
    role: "Fundadora e instructura de cabecera",
    specialty: ["Pilates", "Wellness"],
    photo: "https://images.unsplash.com/photo-1544717305-2782549b5136",
  },
  {
    id: 2,
    name: "Marco Rivera",
    role: "Especialista en Barre",
    specialty: ["Barre", "Strength"],
    photo: "https://images.unsplash.com/photo-1594737625785-cb8b2f5a7b30",
  },
  {
    id: 3,
    name: "Ana López",
    role: "Instructor de pilates",
    specialty: ["Reformer", "Core"],
    photo: "https://images.unsplash.com/photo-1550345332-09e3ac987658",
  },
  {
    id: 4,
    name: "Sofia Laurent",
    role: "Fundadora e instructura de cabecera",
    specialty: ["Pilates", "Wellness"],
    photo: "https://images.unsplash.com/photo-1544717305-2782549b5136",
  },
  {
    id: 5,
    name: "Marco Rivera",
    role: "Especialista en Barre",
    specialty: ["Barre", "Strength"],
    photo: "https://images.unsplash.com/photo-1594737625785-cb8b2f5a7b30",
  },
  {
    id: 6,
    name: "Ana López",
    role: "Instructor de pilates",
    specialty: ["Reformer", "Core"],
    photo: "https://images.unsplash.com/photo-1550345332-09e3ac987658",
  },
];
export function initials(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}