"use client"
import { useRouter } from "next/navigation"

export const Logout =()=>{
    const router = useRouter();
    const tokenString =localStorage.getItem("token");
    const token = tokenString ? JSON.parse(tokenString) : null;
    
    const handleLogout=()=>{
        localStorage.removeItem("token")
        router.push("/login")
    }
    
    if(token){
      return  <button onClick={handleLogout}>Logout</button>
    } else{
            return <></>
    }
}