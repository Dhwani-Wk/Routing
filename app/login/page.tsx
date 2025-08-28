'use client';

import { useRouter } from "next/navigation";

import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('https://api.escuelajs.co/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    console.log(data)
    if(data){
        localStorage.setItem("token" , JSON.stringify(data?.access_token))
        router.push("/products")
        setMessage(data.message || 'Unknown response');
    }else{
        alert("somthing went wrong")
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto' , backgroundColor:"skyblue"}} >
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{border:"1px solid black"}}
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{border:"1px solid black"}}

          />
        </div>
        <button type="submit" style={{ marginTop: 20 , border:"1px solid black" }}>
          Login
        </button>
      </form>
      {message && <p style={{ marginTop: 20 }}>{message}</p>}
    </div>
  );
}
