'use client'

import { useLayoutEffect, useSyncExternalStore, type ReactNode } from 'react'
import { motion } from 'framer-motion'

/**
 * Adaptación a Next 16 (una sola ruta «/», vistas por hash): en lugar de react-router, la vista activa
 * llega como `vista` desde el AppShell (el mismo valor que ya calcula a partir de `#/…`).
 */

/**
 * C1 · Al cambiar de vista la página vuelve arriba y el foco pasa al título principal (h1) de la
 * vista nueva. Los contenedores con scroll propio se marcan con `data-ux-scroll` y también vuelven a 0.
 */
export function ScrollArriba({ vista }: { vista: string }) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    document.querySelectorAll<HTMLElement>('[data-ux-scroll]').forEach((el) => (el.scrollTop = 0))
    const anterior = document.querySelector('main h1')
    let intentos = 0
    let raf = 0
    const enfocar = () => {
      const h1 = document.querySelector<HTMLElement>('main h1')
      if (h1 && (h1 !== anterior || intentos > 40)) {
        if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1')
        h1.focus({ preventScroll: true })
        window.scrollTo(0, 0)
        return
      }
      if (intentos++ < 90) raf = requestAnimationFrame(enfocar)
    }
    raf = requestAnimationFrame(enfocar)
    return () => cancelAnimationFrame(raf)
  }, [vista])
  return null
}

/** C8 · Fundido de 200 ms al cambiar de vista (instantáneo con movimiento reducido: MotionConfig del Layout). */
export function TransicionVista({ vista, children }: { vista: string; children: ReactNode }) {
  return (
    <motion.div key={vista} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

function suscribirBusqueda(cb: () => void) {
  window.addEventListener('popstate', cb)
  window.addEventListener('hashchange', cb)
  return () => {
    window.removeEventListener('popstate', cb)
    window.removeEventListener('hashchange', cb)
  }
}

/**
 * C11 · Punto de montaje reservado para la futura escena 3D (ola 3). No dibuja nada todavía.
 * Se activa con `?escena=1` en la dirección de la vista principal y usa el tema noche. Sin dependencias nuevas.
 */
export function MontajeEscena() {
  const search = useSyncExternalStore(
    suscribirBusqueda,
    () => window.location.search,
    () => '',
  )
  const activo = new URLSearchParams(search).get('escena') === '1'
  return (
    <section
      id="montaje-escena"
      data-escena="reservado"
      data-tema="noche"
      aria-label="Escena 3D (reservada)"
      hidden={!activo}
      className="rounded-xl p-6"
      style={{ background: 'var(--color-fondo)', color: 'var(--color-tinta)', minHeight: 360 }}
    >
      {activo && (
        <p className="text-texto" style={{ color: 'var(--color-tinta-suave)' }}>
          Modo escena reservado: aquí se montará la escena 3D de la ola 3.
        </p>
      )}
    </section>
  )
}
