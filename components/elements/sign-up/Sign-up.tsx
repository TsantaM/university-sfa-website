'use client'

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useForm } from "react-hook-form"
import { SignUpSchema } from "./Sign-up-Zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { authClient } from "@/src/lib/auth-client"
import z from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"

export type signUpForm_type = z.infer<typeof SignUpSchema>


export function SignUp({className} : {className?: string}) {

    const router = useRouter()
    const signUpForm = useForm<signUpForm_type>({ resolver: zodResolver(SignUpSchema), defaultValues: {
        email: '',
        name: '',
        password: ''
    }})
    const onSignUp = async (formData: signUpForm_type) => {
        const { email, name, password } = formData
        try {
            const { } = await authClient.signUp.email(
                {
                    password,
                    email: email,
                    name: name,
                    callbackURL: "/",
                },
                {
                    onRequest: () => {
                        // Afficher un indicateur de chargement
                    },
                    onSuccess: async () => {
                        router.push('/dashboard')
                        router.refresh()
                    },
                    onError: (ctx) => {
                        // Afficher le message d'erreur
                        alert(ctx.error.message);
                        console.log(ctx.error.message);
                    },
                }
            );

        } catch (err) {
            console.error("Une exception s'est produite :", err);
        }
    }

    return (
        <Card className={`w-full max-w-sm ${className}`}>
            <CardHeader>
                <CardTitle>Create an Account</CardTitle>
                <CardDescription>
                    Enter your Name, Email and Password to create your account
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...signUpForm}>
                    <form onSubmit={signUpForm.handleSubmit(onSignUp)} className="flex flex-col space-y-5">
                        <FormField
                            control={signUpForm.control}
                            name='name'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Jean Pierre" {...field} type="text" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={signUpForm.control}
                            name='email'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="mmm@gmail.com" {...field} type="email" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={signUpForm.control}
                            name='password'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input placeholder="" {...field} type="password" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit">Sign In</Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
}
