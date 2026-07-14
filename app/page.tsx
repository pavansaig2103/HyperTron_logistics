"use client";

import { useEffect, useState } from "react";
import { Dashboard } from "@/components/dashboard";
import { LandingPage } from "@/components/landing-page";
import { LoginPage } from "@/components/login-page";
import { useUiStore } from "@/store/ui-store";

export default function Home() {
  const { authenticated, login, darkMode } = useUiStore();
  const [loginVisible, setLoginVisible] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  if (authenticated) return <Dashboard />;
  if (loginVisible) return <LoginPage onSubmit={login} onBack={() => setLoginVisible(false)} />;
  return <LandingPage onLogin={() => setLoginVisible(true)} />;
}
