
"use client"

import Image from "next/image"
import { useState, type PointerEvent } from "react"

export function HumanArtwork() {
    const [position, setPosition] = useState({ x: 0, y: 0 })

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse") return

        const rect = e.currentTarget.getBoundingClientRect()

        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5

        setPosition({
            x: x * 18,
            y: y * 18,
        })
    }

    const resetPosition = () => {
        setPosition({ x: 0, y: 0 })
    }

    return (
        <div
            aria-hidden="true"
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPosition}
            className="human-artwork absolute inset-0"
        >
            <div
                className="human-artwork-image absolute inset-0"
                style={{
                    transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(1.025)`,
                }}
            >
                <Image
                    src="/images/digital-human.png"
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-contain object-right opacity-80 md:object-[85%_center] md:opacity-90"
                />
            </div>

            <div className="human-glow absolute inset-0" />
        </div>
    )
}
