'use client'
import { useEffect, useState } from 'react'

// Custom TextTransition component compatible with React 19
export default function TextTransition({ children, springConfig }) {
	const [isVisible, setIsVisible] = useState(true)

	useEffect(() => {
		// Trigger animation on text change
		setIsVisible(false)
		const timer = setTimeout(() => setIsVisible(true), 50)
		return () => clearTimeout(timer)
	}, [children])

	return (
		<span
			style={{
				display: 'inline-block',
				transition: 'all 0.5s ease-in-out',
				opacity: isVisible ? 1 : 0,
				transform: isVisible ? 'translateY(0)' : 'translateY(-10px)',
			}}
		>
			{children}
		</span>
	)
}

// Export presets for compatibility
export const presets = {
	wobbly: {},
	gentle: {},
	slow: {},
	stiff: {},
	molasses: {},
	default: {},
}

