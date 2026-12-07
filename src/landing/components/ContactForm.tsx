/**
 * landing/components/ContactForm.tsx
 * Formulario de demo con validación en tiempo real y retroalimentación inmediata.
 */

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Boton } from './Button';
import { IconoLanding } from './Icon';

type Campo = 'nombre' | 'correo' | 'empresa' | 'tipo' | 'mensaje';
type Valores = Record<Campo, string>;
type Errores = Partial<Record<Campo, string>>;

const INICIALES: Valores = { nombre: '', correo: '', empresa: '', tipo: 'demo', mensaje: '' };

/** Validación pura por campo: devuelve un mensaje o undefined. */
function validar(campo: Campo, valor: string): string | undefined {
  const texto = valor.trim();

  if (campo === 'nombre' && texto.length < 2) return 'Indica tu nombre (al menos 2 caracteres).';
  if (campo === 'correo') {
    if (!texto) return 'Indica tu correo electrónico.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto)) return 'Escribe un correo válido, por ejemplo nombre@empresa.com.';
  }
  if (campo === 'mensaje' && texto.length < 10) return 'Cuéntanos brevemente qué necesitas (mínimo 10 caracteres).';
  return undefined;
}

type Props = { onEnviado: () => void };

/** Formulario accesible: etiquetas visibles, aria-invalid y errores junto al campo. */
export function ContactForm({ onEnviado }: Props) {
  const [valores, setValores] = useState<Valores>(INICIALES);
  const [tocados, setTocados] = useState<Partial<Record<Campo, boolean>>>({});
  const [enviando, setEnviando] = useState(false);

  const errores: Errores = {
    nombre: validar('nombre', valores.nombre),
    correo: validar('correo', valores.correo),
    mensaje: validar('mensaje', valores.mensaje),
  };

  const alCambiar = (evento: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const campo = evento.target.name as Campo;
    setValores((actuales) => ({ ...actuales, [campo]: evento.target.value }));
  };

  const alSalir = (campo: Campo) => setTocados((actuales) => ({ ...actuales, [campo]: true }));

  const alEnviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const campos: Campo[] = ['nombre', 'correo', 'mensaje'];
    setTocados({ nombre: true, correo: true, mensaje: true });

    const primerError = campos.find((campo) => validar(campo, valores[campo]));
    if (primerError) {
      document.querySelector<HTMLElement>(`[name="${primerError}"]`)?.focus();
      return;
    }

    setEnviando(true);
    // Simulación de envío: sustituir por la llamada real al API cuando exista el endpoint.
    window.setTimeout(() => {
      setEnviando(false);
      setValores(INICIALES);
      setTocados({});
      onEnviado();
    }, 900);
  };

  const errorDe = (campo: Campo) => (tocados[campo] ? errores[campo] : undefined);

  return (
    <form className="lp-form" onSubmit={alEnviar} noValidate aria-busy={enviando}>
      <div className="lp-form__fila">
        <div className="lp-campo">
          <label htmlFor="lp-nombre">Nombre completo <span aria-hidden="true">*</span></label>
          <input
            id="lp-nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            placeholder="Tu nombre"
            value={valores.nombre}
            onChange={alCambiar}
            onBlur={() => alSalir('nombre')}
            aria-invalid={Boolean(errorDe('nombre'))}
            aria-describedby={errorDe('nombre') ? 'lp-error-nombre' : undefined}
          />
          {errorDe('nombre') && <span className="lp-campo__error" id="lp-error-nombre">{errorDe('nombre')}</span>}
        </div>

        <div className="lp-campo">
          <label htmlFor="lp-correo">Correo corporativo <span aria-hidden="true">*</span></label>
          <input
            id="lp-correo"
            name="correo"
            type="email"
            autoComplete="email"
            placeholder="nombre@empresa.com"
            value={valores.correo}
            onChange={alCambiar}
            onBlur={() => alSalir('correo')}
            aria-invalid={Boolean(errorDe('correo'))}
            aria-describedby={errorDe('correo') ? 'lp-error-correo' : undefined}
          />
          {errorDe('correo') && <span className="lp-campo__error" id="lp-error-correo">{errorDe('correo')}</span>}
        </div>
      </div>

      <div className="lp-form__fila">
        <div className="lp-campo">
          <label htmlFor="lp-empresa">Empresa <span className="lp-campo__opcional">(opcional)</span></label>
          <input
            id="lp-empresa"
            name="empresa"
            type="text"
            autoComplete="organization"
            placeholder="Nombre de tu organización"
            value={valores.empresa}
            onChange={alCambiar}
          />
        </div>

        <div className="lp-campo">
          <label htmlFor="lp-tipo">¿Qué te interesa?</label>
          <select id="lp-tipo" name="tipo" value={valores.tipo} onChange={alCambiar}>
            <option value="demo">Solicitar una demo</option>
            <option value="cotizacion">Cotización</option>
            <option value="soporte">Soporte y capacitación</option>
          </select>
        </div>
      </div>

      <div className="lp-campo">
        <label htmlFor="lp-mensaje">Mensaje <span aria-hidden="true">*</span></label>
        <textarea
          id="lp-mensaje"
          name="mensaje"
          rows={5}
          placeholder="Cuéntanos qué proceso quieres optimizar…"
          value={valores.mensaje}
          onChange={alCambiar}
          onBlur={() => alSalir('mensaje')}
          aria-invalid={Boolean(errorDe('mensaje'))}
          aria-describedby={errorDe('mensaje') ? 'lp-error-mensaje' : undefined}
        />
        {errorDe('mensaje') && <span className="lp-campo__error" id="lp-error-mensaje">{errorDe('mensaje')}</span>}
      </div>

      <div className="lp-form__pie">
        <Boton type="submit" icon="arrow" iconEnd loading={enviando}>
          Enviar solicitud
        </Boton>
        <span className="lp-form__aviso">
          <IconoLanding name="shield" size={16} /> Responderemos en un plazo máximo de 24 horas laborables.
        </span>
      </div>
    </form>
  );
}
