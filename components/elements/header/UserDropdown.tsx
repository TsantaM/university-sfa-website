'use server'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/skeleton"
import { getUser } from "@/src/actions/getUserSession"
import { auth } from "@/src/lib/auth"
import { LogOutIcon, User2 } from "lucide-react"
import { headers } from "next/headers"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Suspense } from "react"

export default async function UserDropdown() {

    const user = await getUser()

    return (
        <>

            {
                user ?
                    <Suspense fallback={<Skeleton />}>
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                <Button variant='outline' asChild className="p-0">
                                    <Avatar>
                                        {
                                            user.image != undefined && <AvatarImage src={user.image} className="size-5" alt={user.name} />
                                        }
                                        <AvatarFallback>{user.name[0].toUpperCase()}</AvatarFallback>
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
                                        <button className='w-full flex items-center gap-3' formAction={async () => {
                                            'use server'

                                            await auth.api.signOut({
                                                headers: await headers()
                                            })

                                            redirect('/auth/sign-in')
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


        </>
    )
}