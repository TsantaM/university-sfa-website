'use client'

import Link from "next/link";
import { Button } from "../../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import { LogOutIcon, MenuIcon, User2 } from "lucide-react";
import { AnimatedThemeToggler } from "@/src/components/magicui/animated-theme-toggler";
import { authClient } from "@/src/lib/auth-client";
import { Suspense, useEffect, useRef } from "react";
import { useHeaderHeigth } from "@/src/store/useHeaderHeight";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";

export default function Header() {

    const router = useRouter()
    const { headerHeight, setHeaderHeight } = useHeaderHeigth();
    const headerRef = useRef<HTMLDivElement>(null);
    const session = authClient.useSession()

    useEffect(() => {
        console.log(headerRef.current?.clientHeight);
        setHeaderHeight(headerRef.current?.clientHeight || 0)
    }, [setHeaderHeight, headerHeight, session])


    const LinksList = [
        {
            name: 'Home',
            href: '/'
        },
        {
            name: 'About',
            href: '/'
        }
    ]


    return (
        <header className="w-screen flex justify-between items-center px-5 md:px-10 py-3 fixed z-20 top-0 left-0 bg-background">
            <div className="flex items-center gap-10">
                <h1 className="font-bold">USFA</h1>

                <nav className='hidden md:block'>
                    <ul className="flex items-center gap-3">
                        {
                            LinksList.map((l, index) => <li key={index}><Button asChild variant='link'><Link href={l.href}>{l.name}</Link></Button></li>)
                        }
                    </ul>
                </nav>
            </div>

            <div className="flex items-center gap-3">
                <AnimatedThemeToggler />
                            {
                                session.data && session.data.user ?
                                    <Suspense fallback={<Skeleton />}>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger>
                                                <Button variant='outline' asChild className="p-0">
                                                    <Avatar>
                                                        {
                                                            session.data.user.image != undefined && <AvatarImage src={session.data.user.image} className="size-5" alt={session.data.user.name} />
                                                        }
                                                        <AvatarFallback>{session.data.user.name[0].toUpperCase()}</AvatarFallback>
                                                    </Avatar>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem asChild>
                                                    <Link className="flex items-center gap-3" href='/dashboard'>
                                                        <User2 />
                                                        Account
                                                    </Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <form className='w-full'>
                                                        <button className='w-full flex items-center gap-3' formAction={() => {
                
                                                            authClient.signOut()
                
                                                            router.push('/auth/sign-in')
                                                        }}>
                                                            <LogOutIcon /> Log out
                                                        </button>
                                                    </form>
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </Suspense>
                
                                    : <>
                                        <Button asChild variant='outline'>
                                            <Link href='/auth/sign-in'>Log In</Link>
                                        </Button>
                                        <Button asChild>
                                            <Link href='/auth/sign-up'>Register</Link>
                                        </Button>
                                    </>
                            }
                <DropdownMenu>
                    <DropdownMenuTrigger className="md:hidden" asChild>
                        <Button variant='outline'>
                            <MenuIcon />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {
                            LinksList.map((l, index) => <DropdownMenuItem key={index} asChild>
                                <Link href={l.href}>{l.name}</Link>
                            </DropdownMenuItem>)
                        }
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}