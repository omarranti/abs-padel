"use client";
import { create } from "zustand";
import { repo } from "@/lib/data";
import type { Role, Session } from "@/lib/domain/types";

interface SessionState {
  session: Session | null;
  signInAs: (role: Role, playerId?: string) => void;
  signOut: () => void;
}

export const useSession = create<SessionState>((set) => ({
  session: repo.auth.getSession(),
  signInAs: (role, playerId) => {
    const res = repo.auth.signInAs(role, playerId);
    if (res.ok) set({ session: res.data });
  },
  signOut: () => { repo.auth.signOut(); set({ session: null }); },
}));
