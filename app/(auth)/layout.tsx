"use client"

import { useRouter } from "next/navigation";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter();
    const tokenString = localStorage.getItem("token");
    const token = tokenString ? JSON.parse(tokenString) : null;
    
    console.log(token)

    if (!token) {
        router.push("/login")
    }
    return (
        <main>{children}</main>
    )
}