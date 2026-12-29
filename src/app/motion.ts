import { useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const motion = '(prefers-reduced-motion: no-preference)'
const desktop = '(min-width: 900px) and (hover: hover) and (pointer: fine)'
const conditions = { animate: motion, desktop }

export function usePageMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add(conditions, ({ conditions }) => {
      if (!conditions?.animate) return
      const wide = conditions.desktop
      gsap.to('.scroll-progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: true },
      })
      document.querySelectorAll('.work-header h2, .bio h2, .impact h2, #skills h2, footer h2').forEach(title => {
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: title, start: 'top 96%', once: true },
          defaults: { ease: 'power3.out', clearProps: 'transform,opacity,clipPath' },
        })
        reveal.from(title, { opacity: .15, y: wide ? 26 : 10, duration: wide ? .65 : .35 })
        const accent = title.querySelector('em')
        if (wide && accent) reveal.from(accent, { clipPath: 'inset(-20% 110% -30% -20%)', duration: .6 }, .16)
      })
      document.querySelectorAll('.impact li, .jobs article, .simulator, #skills dl > div, .email').forEach(row => {
        gsap.from(row, {
          scrollTrigger: { trigger: row, start: 'top 95%', once: true },
          y: wide ? 24 : 10, opacity: .3, duration: wide ? .6 : .34,
          ease: 'power3.out', clearProps: 'opacity,transform',
        })
      })
      if (wide) {
        gsap.fromTo('.bio img', { yPercent: 7, rotation: -3 }, {
          yPercent: -5, rotation: 1.5, ease: 'none',
          scrollTrigger: { trigger: '.bio', start: 'top bottom', end: 'bottom top', scrub: .6 },
        })
      }
      // The archive, gallery filters and font loading all change the positions below Work.
      const resize = new ResizeObserver(() => ScrollTrigger.refresh())
      resize.observe(document.getElementById('main')!)
      return () => resize.disconnect()
    })
    return () => media.revert()
  }, [])
}

export function useIntroMotion(intro: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia(intro)
    media.add(conditions, ({ conditions }) => {
      if (!conditions?.animate) return
      if (!conditions.desktop) {
        gsap.from('h1, .portrait', {
          y: 10, opacity: .5, duration: .4, stagger: .08, ease: 'power2.out', clearProps: 'opacity,transform',
        })
        return
      }
      gsap.timeline({ defaults: { ease: 'power3.out', duration: .65, clearProps: 'transform,clipPath,opacity' } })
        .fromTo('h1 > span, h1 > em', { clipPath: 'inset(-5% -6% 110% -6%)', y: 18 },
          { clipPath: 'inset(-5% -6% -35% -6%)', y: 0, stagger: .11 }, 0)
        .from('.portrait', { opacity: 0, y: 24 }, .12)
        .fromTo('h1 svg', { clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: .42 }, .48)
        .from('.annotation', { opacity: 0, y: -8, duration: .32 }, .52)
        .fromTo('.annotation path', { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: .55, ease: 'power1.inOut', clearProps: 'strokeDasharray,strokeDashoffset' }, .62)
        .from('.gesture', { scale: 0, transformOrigin: '20% 90%', ease: 'back.out(2)', duration: .38 }, .76)
    })

    media.add(motion + ' and ' + desktop, () => {
      const area = intro.current!
      const note = area.querySelector('.annotation')!
      const x = gsap.quickTo(note, 'x', { duration: .45, ease: 'power3.out' })
      const y = gsap.quickTo(note, 'y', { duration: .45, ease: 'power3.out' })
      const turn = gsap.quickTo(area.querySelector('.gesture')!, 'rotation', { duration: .4 })
      function follow(event: PointerEvent) {
        const rect = area.getBoundingClientRect()
        const dx = (event.clientX - rect.left) / rect.width - .5
        const dy = (event.clientY - rect.top) / rect.height - .5
        x(dx * 14)
        y(dy * 14)
        turn(-9 + dx * 30)
      }
      function reset() { x(0); y(0); turn(-9) }
      area.addEventListener('pointermove', follow)
      area.addEventListener('pointerleave', reset)
      return () => {
        area.removeEventListener('pointermove', follow)
        area.removeEventListener('pointerleave', reset)
      }
    })
    return () => media.revert()
  }, [intro])
}

export function usePortraitMotion(portrait: RefObject<HTMLButtonElement>, showPhoto: boolean) {
  const initial = useRef(true)
  useLayoutEffect(() => {
    if (initial.current) {
      initial.current = false
      return
    }
    const media = gsap.matchMedia(portrait)
    media.add(motion + ' and ' + desktop, () => {
      gsap.fromTo(showPhoto ? '.portrait-photo' : '.drawing',
        { clipPath: 'circle(0% at 42% 30%)' },
        { clipPath: 'circle(100% at 42% 30%)', duration: .52, ease: 'power3.out', clearProps: 'clipPath' })
    })
    return () => media.revert()
  }, [portrait, showPhoto])
}

function animateCover(entry: HTMLElement, index: number, signal: AbortSignal) {
  const button = entry.querySelector('button')!
  const cover = button.querySelector('.cover')!
  const image = button.querySelector('img')!
  const overlay = button.querySelector('.project-overlay')!
  const direction = index % 2 ? 1 : -1
  gsap.fromTo(image, { yPercent: direction * 6 }, {
    yPercent: -direction * 6, ease: 'none',
    scrollTrigger: { trigger: entry, start: 'top bottom', end: 'bottom top', scrub: .45 },
  })
  gsap.timeline({
    scrollTrigger: { trigger: entry, start: 'top 98%', once: true },
    delay: index % 2 * .08, defaults: { ease: 'power3.out', clearProps: 'transform,clipPath,opacity' },
  })
    .fromTo(cover, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .72 })
    .from(button.querySelector('.caption'), { y: 14, opacity: .2, duration: .5 }, .12)
  const hover = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
    .to(image, { scale: 1.09, duration: .55 }, 0)
    .to(overlay, { opacity: 1, duration: .32 }, 0)
    .from(overlay.children, { opacity: 0, y: 20, stagger: .055, duration: .38 }, .06)
  const show = () => hover.timeScale(1).play()
  const hide = () => hover.timeScale(1.8).reverse()
  button.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') show() }, { signal })
  button.addEventListener('pointerleave', hide, { signal })
  button.addEventListener('focus', () => { if (button.matches(':focus-visible')) show() }, { signal })
  button.addEventListener('blur', hide, { signal })
  button.addEventListener('click', hide, { signal })
}

function followRow(gallery: HTMLElement, signal: AbortSignal) {
  const preview = gallery.querySelector<HTMLElement>('.list-preview')!
  const image = preview.querySelector('img')!
  const caption = preview.querySelector('span')!
  const x = gsap.quickTo(preview, 'x', { duration: .32, ease: 'power3.out' })
  const y = gsap.quickTo(preview, 'y', { duration: .32, ease: 'power3.out' })
  const reveal = gsap.fromTo(preview, { autoAlpha: 0, scale: .84, rotation: -5 },
    { autoAlpha: 1, scale: 1, rotation: 2, duration: .26, paused: true, ease: 'power2.out' })
  let active: Element | null = null
  function hide() {
    if (!active) return
    active = null
    reveal.timeScale(1.6).reverse()
  }
  gallery.addEventListener('pointermove', event => {
    const row = (event.target as Element).closest('.project-open')
    if (!row || event.pointerType === 'touch') return hide()
    const left = event.clientX + preview.offsetWidth + 60 > innerWidth
      ? event.clientX - preview.offsetWidth - 36 : event.clientX + 36
    const top = gsap.utils.clamp(16, innerHeight - preview.offsetHeight - 16, event.clientY - preview.offsetHeight / 2)
    x(left, active ? undefined : left)
    y(top, active ? undefined : top)
    if (active === row) return
    active = row
    image.src = row.querySelector('img')!.src
    caption.textContent = row.querySelector('small')!.textContent
    reveal.timeScale(1).play()
  }, { signal })
  gallery.addEventListener('pointerleave', hide, { signal })
  gallery.addEventListener('click', hide, { signal })
  window.addEventListener('scroll', hide, { signal, passive: true })
}

export function useGalleryMotion(gallery: RefObject<HTMLDivElement>, filter: string, list: boolean) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia(gallery)
    media.add(conditions, ({ conditions }) => {
      if (!conditions?.animate) return
      const controller = new AbortController()
      const entries = gallery.current!.querySelectorAll<HTMLElement>('.project')
      entries.forEach((entry, index) => {
        if (conditions.desktop && !list) return animateCover(entry, index, controller.signal)
        gsap.from(entry, {
          scrollTrigger: { trigger: entry, start: 'top 98%', once: true },
          x: list ? -12 : 0, y: list ? 0 : 12, opacity: .4,
          delay: list ? index % 4 * .035 : 0,
          duration: .38, ease: 'power3.out', clearProps: 'transform,opacity',
        })
      })
      if (conditions.desktop && list) followRow(gallery.current!, controller.signal)
      return () => controller.abort()
    })
    return () => media.revert()
  }, [gallery, filter, list])
}

export function useDialogMotion(dialog: RefObject<HTMLDialogElement>) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add(motion, () => {
      gsap.from(dialog.current, { y: 16, opacity: 0, duration: .28, ease: 'power3.out', clearProps: 'transform,opacity' })
    })
    return () => media.revert()
  }, [dialog])
}
