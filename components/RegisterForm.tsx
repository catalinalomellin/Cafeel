'use client'
import React, { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../lib/firebaseClient';
import SocialButtons from './SocialButtons';
import Link from 'next/link';

export default function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log("Datos enviados a Firebase:", { name, email, password }); 
      const user = await createUserWithEmailAndPassword(auth, email, password);
      if (user && user.user) {
        await updateProfile(user.user, { displayName: name });
      }
      alert('Registro exitoso');
    } catch (err) {
      console.error(err);
      alert('Error al registrar');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white p-6 rounded-2xl">
      <h1 className="text-2xl font-bold mb-4">Registrarse</h1>
      <SocialButtons />
      <form onSubmit={handleRegister} className="mt-4 flex flex-col gap-3">
        <input required value={name} onChange={(e)=>setName(e.target.value)} placeholder="Pedro Perez" className="input-card" />
        <input required value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="nombre@dominio.com" className="input-card" />
        <input required value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Elije una contraseña segura" type="password" className="input-card" />
        <button className="btn-primary py-3 rounded-full mt-2">Registrarse</button>
      </form>
      <div className="mt-4 text-center">
        <Link href="/login" className="text-sm text-gray-600">¿Ya tienes una cuenta? Acceder</Link>
      </div>
    </div>
  );
}
