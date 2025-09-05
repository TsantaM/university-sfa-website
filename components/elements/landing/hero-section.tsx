'use client'

import { AuroraText } from "@/src/components/magicui/aurora-text"
import { Highlighter } from "@/src/components/magicui/highlighter"
import { RainbowButton } from "@/src/components/magicui/rainbow-button"
import { Spotlight } from "@/src/components/ui/spotlight-new"
import { useHeaderHeigth } from "@/src/store/useHeaderHeight"
import Link from "next/link"


export default function HeroSection() {

    const { headerHeight } = useHeaderHeigth()

    return (
        <section className="relative overflow-hidden flex items-center justify-center text-center p-10" style={{ minHeight: `calc(100vh - ${headerHeight}px)` }}>
            <Spotlight />
            <div className="relative z-10 flex flex-col justify-center items-center gap-5">
                <h1 className="flex flex-col text-center text-8xl lg:text-9xl"><span className="text-2xl">{`Welcome to`}</span><AuroraText className="font-bold">University SFA</AuroraText></h1>
                <p className="text-center text-lg max-w-2xl text-muted-foreground">
                    At <Highlighter action="underline" color="#FF9800"><span className="text-foreground">Saint François d’Assise University</span></Highlighter>, we are committed to fostering intellectual growth, ethical leadership, and a lifelong passion for learning. Our diverse programs span the Social Sciences, Humanities, and Ecclesiastical Studies, offering students the opportunity to explore a wide range of academic disciplines.
                </p>
                <div className="grid grid-cols-2 gap-3 w-[75%] lg:w-[50%]">
                    <RainbowButton variant='outline' asChild><Link href='/'>Learn More</Link></RainbowButton>
                    <RainbowButton variant='default' asChild><Link href='/'>Candidate</Link></RainbowButton>
                </div>
            </div>
        </section>
    )
}