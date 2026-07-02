"use client";
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type RobotEmotion = 
  | 'idle' 
  | 'happy' 
  | 'excited' 
  | 'proud' 
  | 'thinking' 
  | 'curious' 
  | 'sleeping'
  | 'eating';

interface RobotState {
  emotion: RobotEmotion;
  message: string | null;
  messageTimeout: NodeJS.Timeout | null;
  
  // Easter Egg States
  isCursorEaten: boolean;
  cursorSnacks: number;
  hasFeederAchievement: boolean;

  // Achievement System
  achievements: string[];
  addAchievement: (name: string) => void;

  // UI Panel States
  isDevModeOpen: boolean;
  toggleDevMode: () => void;
  isRecruiterMode: boolean;
  toggleRecruiterMode: () => void;
  isChatOpen: boolean;
  toggleChat: () => void;

  // Voice
  isVoiceEnabled: boolean;
  toggleVoice: () => void;

  setEmotion: (emotion: RobotEmotion) => void;
  showMessage: (message: string, duration?: number) => void;
  clearMessage: () => void;
  eatCursor: () => void;
}

export const useRobotStore = create<RobotState>()(
  persist(
    (set, get) => ({
      emotion: 'idle',
      message: null,
      messageTimeout: null,
      
      isCursorEaten: false,
      cursorSnacks: 0,
      hasFeederAchievement: false,

      achievements: [],
      
      isDevModeOpen: false,
      isRecruiterMode: false,
      isChatOpen: false,
      isVoiceEnabled: false,
      
      setEmotion: (emotion) => set({ emotion }),
      
      showMessage: (message, duration = 4000) => {
        const { messageTimeout } = get();
        if (messageTimeout) clearTimeout(messageTimeout);
        
        const timeout = setTimeout(() => {
          set({ message: null, messageTimeout: null });
        }, duration);
        
        set({ message, messageTimeout: timeout });
      },
      
      clearMessage: () => {
        const { messageTimeout } = get();
        if (messageTimeout) clearTimeout(messageTimeout);
        set({ message: null, messageTimeout: null });
      },

      addAchievement: (name: string) => {
        const { achievements } = get();
        if (!achievements.includes(name)) {
          set({ achievements: [...achievements, name] });
        }
      },

      toggleDevMode: () => set((s) => ({ isDevModeOpen: !s.isDevModeOpen })),
      toggleRecruiterMode: () => set((s) => ({ isRecruiterMode: !s.isRecruiterMode })),
      toggleChat: () => set((s) => ({ isChatOpen: !s.isChatOpen })),
      toggleVoice: () => set((s) => ({ isVoiceEnabled: !s.isVoiceEnabled })),

      eatCursor: () => {
        const state = get();
        if (state.isCursorEaten) return;
        
        const newSnacks = state.cursorSnacks + 1;
        const newAchievement = state.hasFeederAchievement || newSnacks >= 10;
        
        set({ 
          isCursorEaten: true, 
          emotion: 'eating',
          cursorSnacks: newSnacks,
          hasFeederAchievement: newAchievement
        });

        const messages = ['Yummy!', 'Gotcha!', 'Delicious Cursor!', 'Nom Nom 😋', 'Oops, here you go!'];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        
        setTimeout(() => {
          set({ emotion: 'happy' });
          get().showMessage(randomMessage, 2000);
        }, 1200);

        setTimeout(() => {
          set({ isCursorEaten: false, emotion: 'idle' });
        }, 2500);
      }
    }),
    {
      name: 'robot-storage',
      partialize: (state) => ({
        cursorSnacks: state.cursorSnacks,
        hasFeederAchievement: state.hasFeederAchievement,
        achievements: state.achievements,
        isVoiceEnabled: state.isVoiceEnabled,
      }),
    }
  )
);
