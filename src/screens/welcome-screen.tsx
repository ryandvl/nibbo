import { getVersion } from "@tauri-apps/api/app";
import { useEffect, useState } from "react";

export function WelcomeScreen({ onFinish }: { onFinish: () => void }) {
  const [version, setVersion] = useState("");

  useEffect(() => {
    getVersion().then(setVersion);
  }, []);

  useEffect(() => {
    const timer = setTimeout(onFinish, 1500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <main className="relative flex h-full flex-col justify-center items-center text-center bg-night-950">
      <h1 className="font-bold text-5xl text-heading">
        Welcome to Nibbo
      </h1>
      <span className="mt-4 text-xl text-heading/50">Loading your notes...</span>

      <span className="absolute inset-x-0 bottom-6 font-mono text-xs text-heading/50 dark:text-heading/30">
        v{version}
      </span>
    </main>
  )
}
