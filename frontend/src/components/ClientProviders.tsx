"use client";

// This is a Client Component wrapper that safely handles
// all ssr:false dynamic imports (not allowed in Server Components).
import dynamic from 'next/dynamic';

const ChatBot = dynamic(() => import("@/components/ChatBot"), { ssr: false });
const DevMode = dynamic(() => import("@/components/DevMode"), { ssr: false });
const AchievementToast = dynamic(() => import("@/components/AchievementToast"), { ssr: false });
const RecruiterMode = dynamic(() => import("@/components/RecruiterMode"), { ssr: false });

export default function ClientProviders() {
  return (
    <>
      <ChatBot />
      <DevMode />
      <AchievementToast />
      <RecruiterMode />
    </>
  );
}
