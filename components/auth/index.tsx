"use client";

import { useAuth } from "@/lib/contexts/AuthContext";
import EmailAuthForm from "./EmailAuthForm";
import UsernameForm from "./UsernameForm";
import ProfilePictureForm from "./ProfilePictureForm";
import ProfileComplete from "./ProfileComplete";
import { useCallback } from "react";

export default function AuthForm() {
  const { 
    authStep, 
    signIn, 
    signInWithGoogle, 
    setUsername, 
    setProfilePicture,
    completeProfile 
  } = useAuth();

  const getAuthTitle = useCallback(() => {
    switch (authStep) {
      case 'email':
        return 'Sign in to your account';
      case 'username':
        return 'Choose a username';
      case 'profile-picture':
        return 'Add a profile picture';
      case 'complete':
        return 'Your profile setup is complete!';
      default:
        return 'Welcome to Dotin';
    }
  }, [authStep]);

  const setUsernameAuth = useCallback(async (username: string) => {
    return await setUsername(username);
  }, [setUsername]);

  const setProfilePictureAuth = useCallback(async (pictureUrl: string | null) => {
    return await setProfilePicture(pictureUrl);
  }, [setProfilePicture]);

  const skipProfilePicture = useCallback(() => {
    setProfilePictureAuth(null);
  }, [setProfilePictureAuth]);

  return (
    <div className="max-w-md w-full">
      <h1 className="text-3xl font-semibold text-text-primary mb-6">
        {getAuthTitle()}
      </h1>

      {authStep === 'email' && <EmailAuthForm onSubmit={signIn} onGoogleSignIn={signInWithGoogle} />}

      {authStep === 'username' && <UsernameForm onSubmit={setUsernameAuth} />}

      {authStep === 'profile-picture' && (
        <ProfilePictureForm 
          onSubmit={setProfilePictureAuth}
          onSkip={skipProfilePicture}
        />
      )}

      {authStep === 'complete' && <ProfileComplete onComplete={completeProfile} />}
    </div>
  );
} 