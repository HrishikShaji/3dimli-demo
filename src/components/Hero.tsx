"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import { useRef } from "react"

gsap.registerPlugin(ScrollTrigger)

const circles: { id: string; className: string }[] = [
	{ id: "circle1", className: "top-40 right-40" },
	{ id: "circle2", className: "top-40 left-40" },
	{ id: "circle3", className: "top-80 left-80" },
	{ id: "circle4", className: "top-80 right-80" }
]

export default function Hero() {
	const primaryTextRef = useRef<HTMLHeadingElement>(null)
	const secondaryTextRef = useRef<HTMLHeadingElement>(null)
	const containerRef = useRef<HTMLDivElement>(null)
	const wrapperRef = useRef<HTMLDivElement>(null)
	const buttonRef = useRef<HTMLButtonElement>(null)
	const circleRefs = useRef<(HTMLDivElement | null)[]>([])



	useGSAP(() => {
		if (!containerRef.current || !primaryTextRef.current || !secondaryTextRef.current || !wrapperRef.current || !buttonRef.current) return

		const buttonCoordinates = buttonRef.current.getBoundingClientRect()
		const buttonWidth = buttonRef.current.clientWidth

		ScrollTrigger.create({
			trigger: containerRef.current,
			pin: containerRef.current,
			start: "top top",
			end: "bottom top",
			scrub: 1
		})



		gsap.to(circleRefs.current, {
			left: buttonCoordinates.x + buttonWidth / 2,
			top: buttonCoordinates.y,
			opacity: 0,
			stagger: .1,
			translateX: "-50%",
			scrollTrigger: {
				trigger: wrapperRef.current,
				start: "top top",
				scrub: true,
			}
		})

		gsap.to(primaryTextRef.current, {
			yPercent: -500,
			opacity: 0,
			scrollTrigger: {
				trigger: wrapperRef.current,
				start: "center top",
				scrub: true,
				markers: true
			}
		})

		gsap.to(secondaryTextRef.current, {
			yPercent: -500,
			opacity: 0,
			scrollTrigger: {
				trigger: wrapperRef.current,
				start: "75% top",
				scrub: true,
				markers: true
			}
		})
	}, [])

	return (
		<div ref={containerRef} className="h-screen w-full">
			<div ref={wrapperRef} className="h-full w-full relative flex items-center justify-center">
				<h1 ref={primaryTextRef} className="text-6xl absolute bottom-60 font-semibold text-white">Primary TEXT</h1>
				<h1 ref={secondaryTextRef} className="text-6xl absolute bottom-40 font-semibold text-white">Secondary TEXT</h1>
				<button ref={buttonRef} className="absolute bottom-20 bg-white rounded-3xl text-black p-3">Sample Button</button>
				{circles.map(config => (
					<div
						key={config.id}
						ref={(el) => {
							if (el) {
								circleRefs.current.push(el)
							}
						}}
						className={`size-20 bg-white rounded-full absolute ${config.className}`}
					/>
				))}
			</div>
		</div>
	)
}
