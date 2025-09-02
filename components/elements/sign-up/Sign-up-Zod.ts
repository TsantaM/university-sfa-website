'use client'

import z from "zod";

export const SignUpSchema = z.object({
    name: z.string().min(1, 'Veuillez entrer votre nom'),
    email: z.email(),
    password: z.string().min(7, 'Veuillez entrer un Mot de passe plus long')
})