export type MenuItem = {
  name: string;
  price: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  items: MenuItem[];
  note?: string;
};

export const menuCategories: MenuCategory[] = [
  {
    id: "cut",
    title: "CORTE Y ESTILO",
    items: [
      { name: "Corte de Dama (Incluye tratamiento desintoxicante y lavado)", price: "$45" },
      { name: "Corte de Caballero", price: "$35" },
      { name: "Corte Estudiantil (Jóvenes y universitarios)", price: "$30" },
      { name: "Suplemento por Cabello Largo", price: "+$10" },
      { name: "Corte Infantil (Niños)", price: "$20" },
    ],
    note: "Incluye champú y secado profesional",
  },
  {
    id: "color",
    title: "COLORACIÓN Y MECHAS",
    items: [
      { name: "Retoque de Raíz", price: "$50+" },
      { name: "Coloración Completa", price: "$65+" },
      { name: "Balayage / HighLights Completo", price: "$90+" },
      { name: "Mechas Adicionales / Matizado", price: "$35+" },
      { name: "Coloración Orgánica (Henna)", price: "$55+" },
      { name: "Baño de Brillo (Gloss / Manicura Capilar)", price: "$50+" },
    ],
  },
  {
    id: "perm",
    title: "ALISADOS Y ONDULADOS",
    items: [
      { name: "Ondulado de Diseño / Permanente", price: "$65+" },
      { name: "Alisado Suave (Sin Plancha)", price: "$85+" },
      { name: "Alisado Progresivo / Keratina Definitiva", price: "$150+" },
    ],
  },
  {
    id: "treatment",
    title: "TRATAMIENTOS INTENSIVOS",
    items: [
      { name: "Tratamiento Reparador de Puntas", price: "$25+" },
      { name: "Tratamiento de Reconstrucción de Hidrógeno", price: "$40+" },
      { name: "Tratamiento de Reconstrucción Profunda (5 Pasos)", price: "$60+" },
    ],
  },
  {
    id: "other",
    title: "SERVICIOS ADICIONALES",
    items: [
      { name: "Peinado de Evento / Recogido Especial", price: "$50+" },
      { name: "Lavado y Secado Profesional (Solo secado)", price: "$40" },
    ],
  },
];

export const menuNote = "※ Si el servicio no incluye corte de cabello, se agregará un adicional de +$25";
