import ScrollAnimation from "@/components/ScrollAnimation";
import Button from "@/components/Button";

export default function AboutSection() {
  return (
    <section id="about" className="bg-white px-6 py-24 lg:py-36">
      <div className="mx-auto max-w-2xl text-center">
        <ScrollAnimation className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm tracking-[0.3em] text-teal-primary uppercase font-semibold">
              Salón de Belleza & Estilismo Boutique
            </p>
            <div className="mt-2 h-px w-12 bg-teal-primary" />
          </div>

          <p className="font-accent text-5xl lg:text-7xl font-light leading-none tracking-tight text-dark-text">
            Tu Historia. Tu Estilo.
          </p>

          <div className="mt-4 flex flex-col gap-5">
            <p className="text-lg font-light leading-relaxed tracking-wide text-dark-text lg:text-xl">
              TEAL es un espacio exclusivo concebido para renovar tu imagen personal.
            </p>
            <p className="text-base leading-loose text-dark-text/70 lg:text-lg">
              Conectamos con la esencia única de cada cliente,
              <br className="hidden lg:block" />
              diseñando cortes, tonos y tratamientos de autor con precisión artesanal.
            </p>
            <p className="text-base leading-loose text-dark-text/70 lg:text-lg">
              Disfruta de una experiencia relajante, privada e inolvidable.
            </p>
          </div>

          <div className="mt-4">
            <Button
              variant="primary"
              href="#menu"
              aria-label="Ver Menú de Servicios"
            >
              VER SERVICIOS
            </Button>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
