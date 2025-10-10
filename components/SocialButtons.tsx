'use client'
import React from 'react';
import { GoogleAuthProvider, FacebookAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../lib/firebaseClient';

export default function SocialButtons() {
  const handleGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      alert('Signed in with Google');
    } catch (e) {
      console.error(e);
      alert('Error with Google sign-in');
    }
  };

  const handleFacebook = async () => {
    const provider = new FacebookAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      alert('Signed in with Facebook');
    } catch (e) {
      console.error(e);
      alert('Error with Facebook sign-in');
    }
  };

  return (
    <div className="flex gap-4">
      <button onClick={handleGoogle} className="input-card flex-1 flex items-center justify-center gap-2">
        <img src="/google.svg" alt="google" className="w-6 h-6" />
        Google
      </button>
      <button onClick={handleFacebook} className="input-card flex-1 flex items-center justify-center gap-2">
        <img src="/facebook.svg" alt="fb" className="w-6 h-6" />
        Facebook
      </button>
      

    </div>
  )
}
