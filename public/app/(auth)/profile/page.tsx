"use client"
import { useEffect, useState } from "react";
import {  getProfile } from "@/api";
import Image from "next/image";
export default function Profile() {

  const [profile, setProfile] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);

  const getUserProfile = async () => {
    setIsLoading(true)
    const p = await getProfile();
    setProfile(p);
    console.log(p)
    setIsLoading(false)
  }

useEffect(()=>{
  getUserProfile()
},[])

  return (
    <>
      <h1>
        Product Listing
      </h1>
      {
        isLoading ? <h1>Loading...</h1>
          :

          (<div>
          {
            profile?.email
          }
          </div>)
      }

    </>

  );
}
