"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import ScrollAnimation from "@/components/ScrollAnimation";

const faqs = [
  {
    question: "¿Cómo puedo realizar una reserva?",
    answer:
      "Puedes agendar directamente desde nuestra plataforma en línea o comunicándote por WhatsApp / teléfono para coordinar tu cita según disponibilidad.",
  },
  {
    question: "¿Cuánto tiempo duran los servicios?",
    answer:
      "Solo corte: ~60 min / Corte y Coloración: ~150 min / Tratamientos de Alisado o Keratina: ~180 min (varía según el volumen y largo del cabello).",
  },
  {
    question: "¿Cuál es la política de cancelación o reprogramación?",
    answer:
      "Agradecemos notificar con al menos 24 a 48 horas de anticipación para reprogramar tu cita sin costo.",
  },
  {
    question: "¿Cuentan con estacionamiento cercano?",
    answer:
      "Sí, contamos con estacionamiento privado para clientes y varias alternativas de parqueo cómodo en los alrededores del salón.",
  },
  {
    question: "¿Puedo asistir con acompañantes o niños?",
    answer: "¡Por supuesto! Recibimos a familias y acompañantes en nuestro espacio lounge.",
  },
];

export default function FaqSection() {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="faq" className="bg-gray-100 px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-screen-xl">
        <SectionHeading title="PREGUNTAS FRECUENTES" subtitle="Resuelve tus dudas antes de tu visita" />

        <div className="mx-auto max-w-2xl">
          {faqs.map((faq, i) => (
            <ScrollAnimation key={i} delay={i * 0.05}>
              <div className="border-b border-dark-text/10">
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={openIndexes.has(i)}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg py-5 text-left transition-colors hover:bg-teal-primary/5"
                >
                  <span className="text-sm font-medium leading-relaxed text-dark-text lg:text-base">
                    {faq.question}
                  </span>
                  <span
                    className={`flex-shrink-0 text-teal-primary transition-transform duration-200 ${
                      openIndexes.has(i) ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndexes.has(i) ? "max-h-48 pb-5" : "max-h-0"
                  }`}
                >
                  <p className="text-sm leading-loose text-dark-text/70 lg:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
