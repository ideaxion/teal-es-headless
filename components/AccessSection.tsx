export default function AccessSection() {
  return (
    <section id="access" className="bg-dark-text px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-screen-xl">
        {/* Encabezado */}
        <div className="mb-16 text-center">
          <h2 className="font-urbanist text-3xl font-normal tracking-widest text-white lg:text-4xl">
            UBICACIÓN & CONTACTO
          </h2>
          <p className="mt-2 text-sm tracking-widest text-white/60">
            Visítanos en nuestro estudio boutique
          </p>
        </div>

        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Mapa */}
          <div className="aspect-video w-full overflow-hidden lg:flex-1">
            <iframe
              src="https://maps.google.com/maps?q=10.491, -66.850&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TEAL Salon Mapa"
              className="h-full w-full"
            />
          </div>

          {/* Tabla de Información */}
          <div className="lg:w-96">
            <table className="w-full text-base">
              <tbody className="divide-y divide-white/10">
                <tr>
                  <th className="py-4 pr-6 text-left text-xs font-medium tracking-widest text-white/50 align-top">
                    Estudio
                  </th>
                  <td className="py-4 text-white font-semibold">TEAL Salon</td>
                </tr>
                <tr>
                  <th className="py-4 pr-6 text-left text-xs font-medium tracking-widest text-white/50 align-top">
                    Dirección
                  </th>
                  <td className="py-4 text-white">
                    Av. Principal de Las Mercedes, Edificio Galería, Piso 4
                    <br />
                    Caracas, Venezuela
                  </td>
                </tr>
                <tr>
                  <th className="py-4 pr-6 text-left text-xs font-medium tracking-widest text-white/50 align-top">
                    Horario
                  </th>
                  <td className="py-4 text-white">
                    Martes a Sábado
                    <br />
                    9:00 AM – 7:00 PM
                    <br />
                    <span className="text-white/60 text-sm">Domingos y Lunes previa cita</span>
                  </td>
                </tr>
                <tr>
                  <th className="py-4 pr-6 text-left text-xs font-medium tracking-widest text-white/50 align-top">
                    Reservas
                  </th>
                  <td className="py-4">
                    <a
                      href="#menu"
                      className="text-teal-primary underline underline-offset-4 hover:opacity-80 font-medium"
                    >
                      Reservar Cita en Línea
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
