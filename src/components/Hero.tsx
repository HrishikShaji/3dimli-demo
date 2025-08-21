"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import { useRef } from "react"

gsap.registerPlugin(ScrollTrigger)

const circles: { id: string; className: string }[] = [
	{ id: "circle1", className: "top-[15%] left-[10%]" },
	{ id: "circle2", className: "top-[15%] right-[10%]" },
	{ id: "circle3", className: "top-[30%] left-[20%]" },
	{ id: "circle4", className: "top-[45%] right-[20%]" },
	{ id: "circle5", className: "top-[45%] left-[7%]" },
	{ id: "circle6", className: "top-[65%] right-[7%]" },
	{ id: "circle7", className: "top-[65%] left-[20%]" },
	{ id: "circle8", className: "top-[85%] right-[20%]" },
	{ id: "circle9", className: "top-[85%] left-[30%]" },
	{ id: "circle10", className: "top-[100%] right-[30%]" },
	{ id: "circle11", className: "top-[85%] left-[10%]" },
	{ id: "circle12", className: "top-[85%] left-[45%]" },
]

export default function Hero() {
	const primaryTextRef = useRef<HTMLHeadingElement>(null)
	const secondaryTextRef = useRef<HTMLHeadingElement>(null)
	const aboutText1Ref = useRef<HTMLHeadingElement>(null)
	const aboutText2Ref = useRef<HTMLHeadingElement>(null)
	const containerRef = useRef<HTMLDivElement>(null)
	const wrapperRef = useRef<HTMLDivElement>(null)
	const imageRef = useRef<HTMLDivElement>(null)
	const buttonRef = useRef<HTMLButtonElement>(null)
	const circleRefs = useRef<(HTMLDivElement | null)[]>([])




	useGSAP(() => {
		if (
			!containerRef.current ||
			!primaryTextRef.current ||
			!secondaryTextRef.current ||
			!wrapperRef.current ||
			!buttonRef.current ||
			!aboutText1Ref.current ||
			!aboutText2Ref.current ||
			!imageRef.current
		) return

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
			scale: .5,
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
			}
		})

		gsap.to(secondaryTextRef.current, {
			yPercent: -500,
			opacity: 0,
			scrollTrigger: {
				trigger: wrapperRef.current,
				start: "75% top",
				scrub: true,
			}
		})

		gsap.to(buttonRef.current, {
			yPercent: -500,
			opacity: 0,
			scrollTrigger: {
				trigger: wrapperRef.current,
				start: "90% top",
				scrub: true,
			}
		})

		gsap.fromTo([aboutText1Ref.current, aboutText2Ref.current], {
			opacity: 0,
		}, {
			opacity: 1,
			stagger: .1,
			scrollTrigger: {
				trigger: wrapperRef.current,
				start: "90% top",
				scrub: true
			}
		})

		gsap.fromTo(imageRef.current, {
			opacity: 0,
			xPercent: 10
		}, {
			opacity: 1,
			xPercent: 0,
			scrollTrigger: {
				trigger: wrapperRef.current,
				start: "90% top",
				scrub: true
			}
		})
	}, [])

	return (
		<div ref={containerRef} className="h-screen w-full">
			<div ref={wrapperRef} className="h-full w-full relative flex  justify-center">
				<div className="flex flex-col gap-20 absolute top-72 justify-center items-center">
					<h1 ref={primaryTextRef} className="text-6xl  font-semibold text-white">Primary TEXT</h1>
					<h1 ref={secondaryTextRef} className="text-6xl  font-semibold text-white">Secondary TEXT</h1>
					<button ref={buttonRef} className="  bg-white rounded-3xl text-black p-3">Sample Button</button>
				</div>
				{circles.map(config => (
					<div
						key={config.id}
						ref={(el) => {
							if (el) {
								circleRefs.current.push(el)
							}
						}}
						className={`size-16 bg-white rounded-full absolute ${config.className}`}
					/>
				))}
				<div className="absolute bottom-0 w-full flex gap-10 h-[50%] ">
					<div className="flex flex-col gap-2 w-[50%]">
						<h1 ref={aboutText1Ref} className="text-6xl text-white font-semibold">Some Random TExt</h1>
						<h1 ref={aboutText2Ref} className="text-4xl text-white font-semibold">Some Random TExt</h1>
					</div>
					<div ref={imageRef} className="w-[50%] bg-white h-full rounded-l-full"></div>
				</div>
			</div>
		</div>
	)
}
