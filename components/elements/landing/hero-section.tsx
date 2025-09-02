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
        <section className="relative overflow-hidden flex items-center text-center p-10" style={{minHeight: `calc(100vh - ${headerHeight}px)`}}>
            <Spotlight />
            <div className="relative z-10 flex flex-col justify-start gap-5">
                <h1 className="flex flex-col text-left text-7xl"><span className="text-xl">{`Welcome to`}</span><AuroraText className="font-bold">University SFA</AuroraText></h1>
                <p className="text-left text-lg max-w-2xl text-muted-foreground">
                    Lorem ipsum dolor sit amet, <Highlighter action="underline" color="#FF9800"><span className="text-foreground">consectetur adipisicing elit</span></Highlighter>. Omnis ducimus praesentium voluptates laborum debitis veniam ea consectetur, quia consequuntur atque, amet sit magni recusandae totam suscipit architecto dolorem numquam hic.
                </p>
                <div className="grid grid-cols-2 gap-3 w-full">
                    <RainbowButton variant='outline' asChild><Link href='/'>Learn More</Link></RainbowButton>
                </div>
            </div>
        </section>
    )
}