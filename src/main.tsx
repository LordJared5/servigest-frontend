/**
 * apps/web/src/main.tsx
 * es el punto de entrada del frontend y monta los proveedores de React.
 *
 * Los bloques internos se documentan con comentarios para facilitar su lectura.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Aplicacion } from './app/App';
import { ProveedoresAplicacion } from './app/providers';
import './styles.css';
import './theme.css';

function mensajeValidacion(elemento: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  if (elemento.validity.valueMissing) return 'Completa este campo.';
  if (elemento.validity.typeMismatch) return 'Introduce un valor válido.';
  if (elemento.validity.tooShort) return `Introduce al menos ${(elemento as HTMLInputElement | HTMLTextAreaElement).minLength} caracteres.`;
  if (elemento.validity.tooLong) return `Introduce como máximo ${(elemento as HTMLInputElement | HTMLTextAreaElement).maxLength} caracteres.`;
  if (elemento.validity.rangeUnderflow) return `El valor debe ser igual o mayor que ${(elemento as HTMLInputElement).min}.`;
  if (elemento.validity.rangeOverflow) return `El valor debe ser igual o menor que ${(elemento as HTMLInputElement).max}.`;
  if (elemento.validity.patternMismatch) return 'Introduce el formato solicitado.';
  return 'Revisa este campo.';
}

document.addEventListener('invalid', (event) => {
  const elemento = event.target;
  if (!(elemento instanceof HTMLInputElement || elemento instanceof HTMLSelectElement || elemento instanceof HTMLTextAreaElement)) return;
  elemento.setCustomValidity(mensajeValidacion(elemento));
}, true);

document.addEventListener('input', (event) => {
  const elemento = event.target;
  if (elemento instanceof HTMLInputElement || elemento instanceof HTMLSelectElement || elemento instanceof HTMLTextAreaElement) {
    elemento.setCustomValidity('');
  }
}, true);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProveedoresAplicacion>
      <BrowserRouter>
        <Aplicacion />
      </BrowserRouter>
    </ProveedoresAplicacion>
  </StrictMode>
);
