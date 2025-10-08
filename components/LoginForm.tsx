'use client'
import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebaseClient';
import SocialButtons from './SocialButtons';
import Link from 'next/link';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert('Ingresaste correctamente');
    } catch (err) {
      console.error(err);
      alert('Error al iniciar sesión');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white p-6 rounded-2xl">
      <h1 className="text-2xl font-bold mb-4">Acceder</h1>
      <SocialButtons />
      <form onSubmit={handleLogin} className="mt-4 flex flex-col gap-3">
        <input required value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="nombre@dominio.com"
          className="input-card" />
        <input required value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Elije una contraseña segura"
          type="password" className="input-card" />
        <button className="btn-primary py-3 rounded-full mt-2">Acceder</button>
      </form>
      <div className="mt-4 text-center">
        <Link href="/register" className="text-sm text-gray-600">¿No tienes cuenta? Registrarse</Link>
      </div>
    </div>
  );
}
