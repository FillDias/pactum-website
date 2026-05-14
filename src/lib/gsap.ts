import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/* Registra apenas no browser — nunca no servidor */
gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }
