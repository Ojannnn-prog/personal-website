import { useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const motion = '(prefers-reduced-motion: no-preference)'

export function useIntroMotion(intro: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia(intro)
    media.add(motion, () => {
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

    media.add(motion + ' and (hover: hover) and (pointer: fine)', () => {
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
    media.add(motion, () => {
      gsap.fromTo(showPhoto ? '.portrait-photo' : '.drawing',
        { clipPath: 'circle(0% at 42% 30%)' },
        { clipPath: 'circle(100% at 42% 30%)', duration: .52, ease: 'power3.out', clearProps: 'clipPath' })
    })
    return () => media.revert()
  }, [portrait, showPhoto])
}

export function useGalleryMotion(gallery: RefObject<HTMLDivElement>, filter: string, list: boolean) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia(gallery)
    media.add(motion, () => {
      const entries = gallery.current!.querySelectorAll<HTMLElement>('.project')
      entries.forEach((entry, index) => {
        const cover = entry.querySelector('.cover')!
        const caption = entry.querySelector('.caption')!
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: entry, start: 'top 98%', once: true },
          delay: list ? index % 5 * .035 : index % 2 * .07,
          defaults: { ease: 'power3.out', clearProps: 'transform,clipPath,opacity' },
        })
        reveal.fromTo(cover, {
          clipPath: list ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 100% 0%)',
        }, {
          clipPath: 'inset(0% 0% 0% 0%)', duration: list ? .4 : .72,
        }).from(caption, { y: list ? 0 : 10, x: list ? -12 : 0, opacity: .25, duration: .4 }, .1)
      })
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
