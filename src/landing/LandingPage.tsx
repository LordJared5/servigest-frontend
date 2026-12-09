/**
 * landing/LandingPage.tsx
 * Página corporativa de ServiGestión: composición de secciones y estado global.
 * Toda la identidad visual vive en landing.css (paleta definida al inicio).
 */

import { useMemo, useState } from 'react';
import { Cabecera, IDS_SECCIONES } from './components/Header';
import { Hero } from './components/Hero';
import { StatCard } from './components/StatCard';
import { ServiceCard } from './components/ServiceCard';
import { Steps } from './components/Steps';
import { ProductSection } from './components/ProductSection';
import { FAQ } from './components/FAQ';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { Boton } from './components/Button';
import { IconoLanding } from './components/Icon';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useReveal } from './hooks/useReveal';
import './landing.css';

const ESTADISTICAS = [
  { valor: '120+', etiqueta: 'Clientes activos', detalle: 'Organizaciones que confían en la plataforma.', icono: 'users' as const },
  { valor: '8.400+', etiqueta: 'Servicios gestionados', detalle: 'Solicitudes seguidas de punta a punta.', icono: 'ticket' as const },
  { valor: '96%', etiqueta: 'Satisfacción', detalle: 'Valoración de clientes y coordinadores.', icono: 'target' as const },
];

const SERVICIOS = [
  {
    icono: 'file' as const,
    titulo: 'Registro',
    descripcion: 'Cada solicitud queda documentada con categoría, prioridad, sede y responsable.',
  },
  {
    icono: 'users' as const,
    titulo: 'Asignación',
    descripcion: 'El especialista adecuado según disponibilidad, especialidad y carga de trabajo.',
  },
  {
    icono: 'chart' as const,
    titulo: 'Indicadores',
    descripcion: 'Tiempos de resolución, carga por técnico y cumplimiento de acuerdos.',
  },
];

/** Entrada de la landing corporativa, integrada en el mismo enrutador de la app. */
export function LandingPage() {
  const ids = useMemo(() => IDS_SECCIONES, []);
  const activo = useScrollSpy(ids);
  const [mostrarToast, setMostrarToast] = useState(false);
  useReveal();

  return (
    <div className="lp">
      <Cabecera activo={activo} />

      <main>
        <Hero />

        <section className="lp-section lp-nosotros" id="nosotros" aria-labelledby="lp-nosotros-title">
          <div className="lp-contenedor">
            <div className="lp-cabecera-seccion lp-cabecera-seccion--centro lp-reveal">
              <span className="lp-eyebrow">QUIÉNES SOMOS</span>
              <h2 id="lp-nosotros-title">Orden para cada servicio, claridad para cada decisión</h2>
              <p className="lp-section__lead">
                ServiGestión nace para resolver un problema concreto: solicitudes dispersas, seguimiento
                incierto y equipos que no saben qué hacer después. Convertimos ese caos en un flujo claro,
                medible y auditable.
              </p>
            </div>
            <div className="lp-stats">
              {ESTADISTICAS.map((dato) => (
                <StatCard key={dato.etiqueta} {...dato} />
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section lp-servicios" id="servicios" aria-labelledby="lp-servicios-title">
          <div className="lp-contenedor">
            <div className="lp-cabecera-seccion lp-reveal">
              <div>
                <span className="lp-eyebrow">SERVICIOS</span>
                <h2 id="lp-servicios-title">Todo lo que tu operación necesita</h2>
              </div>
              <p className="lp-section__lead">
                Funcionalidades pensadas para trabajar juntas, sin duplicar esfuerzos ni perder información.
              </p>
            </div>
            <div className="lp-servicios__grid">
              {SERVICIOS.map((servicio) => (
                <ServiceCard key={servicio.titulo} {...servicio} href="#proyectos" />
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section lp-proceso" aria-labelledby="lp-proceso-title">
          <div className="lp-contenedor">
            <div className="lp-cabecera-seccion lp-cabecera-seccion--centro lp-reveal">
              <span className="lp-eyebrow">CÓMO FUNCIONA</span>
              <h2 id="lp-proceso-title">Tres pasos, un flujo completo</h2>
              <p className="lp-section__lead">De la solicitud inicial al cierre documentado, sin saltos ni vacíos.</p>
            </div>
            <Steps />
          </div>
        </section>

        <ProductSection />

        <section className="lp-section lp-faq-section" id="faq" aria-labelledby="lp-faq-title">
          <div className="lp-contenedor lp-faq-section__grid">
            <div className="lp-reveal">
              <span className="lp-eyebrow">PREGUNTAS FRECUENTES</span>
              <h2 id="lp-faq-title">Resolvemos tus dudas</h2>
              <p className="lp-section__lead">
                Si necesitas algo más, escríbenos: respondemos en un plazo máximo de 24 horas laborables.
              </p>
              <Boton href="#contacto" variant="secondary" icon="arrow" iconEnd>
                Hablar con el equipo
              </Boton>
            </div>
            <FAQ />
          </div>
        </section>

        <section className="lp-cta" aria-labelledby="lp-cta-title">
          <span className="lp-orbit lp-orbit--clara" aria-hidden="true" />
          <div className="lp-contenedor lp-cta__inner lp-reveal">
            <div>
              <h2 id="lp-cta-title">Da el siguiente paso hacia una operación más ordenada</h2>
              <p>Conoce la plataforma con datos reales y sin compromiso. Tu equipo merece menos ruido y más resultados.</p>
            </div>
            <div className="lp-cta__acciones">
              <Boton href="/login" size="lg" variant="light" icon="arrow" iconEnd>Iniciar sesión</Boton>
              <Boton href="#contacto" size="lg" variant="outline">Solicitar demo</Boton>
            </div>
          </div>
        </section>

        <section className="lp-section lp-contacto" id="contacto" aria-labelledby="lp-contacto-title">
          <div className="lp-contenedor lp-contacto__grid">
            <div className="lp-contacto__copy lp-reveal">
              <span className="lp-eyebrow">CONTACTO</span>
              <h2 id="lp-contacto-title">Solicita una demostración</h2>
              <p className="lp-section__lead">
                Cuéntanos brevemente tu proceso y te mostraremos cómo ServiGestión puede ordenarlo.
                Sin letra pequeña ni compromisos.
              </p>
              <ul className="lp-contacto__datos">
                <li><IconoLanding name="mail" size={19} /> contacto@servigestion.ec</li>
                <li><IconoLanding name="phone" size={19} /> +593 98 038 0511</li>
                <li><IconoLanding name="pin" size={19} /> Guayaquil, Ecuador</li>
              </ul>
            </div>
            <div className="lp-contacto__form lp-reveal">
              <ContactForm onEnviado={() => setMostrarToast(true)} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      {mostrarToast && (
        <Toast
          mensaje="Solicitud enviada correctamente"
          detalle="Te contactaremos en un plazo máximo de 24 horas laborables."
          onClose={() => setMostrarToast(false)}
        />
      )}
    </div>
  );
}
