'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShineBorder } from "@/src/components/magicui/shine-border";
import { SparklesText } from "@/src/components/magicui/sparkles-text"
import Image from "next/image";

export default function AboutUsSection() {

    const cards = [
        {
            title: "Our History",
            description:
                "Saint François d’Assise University was founded to provide a holistic education combining social sciences, humanities, and ecclesiastical studies. Over the years, we have grown into a vibrant community of learners and scholars.",
            image: '/university.jpg',
            alt: 'University'
        },
        {
            title: "Our Mission",
            description:
                "Our mission is to nurture critical thinkers, ethical leaders, and informed citizens. We empower students to achieve their fullest potential through rigorous academics, research, and community engagement.",
            image: '/university.jpg',
            alt: 'University'
        },
        {
            title: "Our Vision",
            description:
                "We envision a university where knowledge, faith, and social responsibility intersect—preparing students to make meaningful contributions to society and lead with integrity in a complex world.",
            image: '/university.jpg',
            alt: 'University'
        },
    ];


    return (
        <section className="min-h-screen flex flex-col items-center justify-center gap-10 p-10">
            <h2 className="text-center"><SparklesText className="text-3xl">{`Important About SFA University`}</SparklesText></h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full">
                {
                    cards.map((c, index) => <Card className="relative" key={index}>
                        <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />
                        <CardHeader>
                            <CardTitle>{c.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            <div className="relative w-full aspect-[5/3]">
                                <Image src={c.image} alt={c.alt} fill />
                            </div>
                            <CardDescription>{c.description}</CardDescription>
                        </CardContent>
                    </Card>)
                }

            </div>

        </section>
    )
}