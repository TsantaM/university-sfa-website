'use client'

import { Highlighter } from "@/src/components/magicui/highlighter"

export default function UniversityStats() {

    const stats = [
        {
            number: '25.000',
            label: 'Students who success'
        },
        {
            number: '105',
            label: 'Covered countries by the program'
        },
        {
            number: '50',
            label: 'Years of experiences'
        },
    ]


    return (
        <section className="min-h-[25vh] flex flex-col gap-10 lg:flex-row items-center justify-around p-10">
            
            {
                stats.map((s, index) => <div key={index} className="flex flex-col justify-center items-center gap-1">
                    <p className="text-5xl font-bold text-center"><Highlighter action="underline" color="#FF9800">{s.number}</Highlighter></p>
                    <p className="text-center text-accent-foreground">{s.label}</p>
                </div>)
            }

        </section>
    )
}