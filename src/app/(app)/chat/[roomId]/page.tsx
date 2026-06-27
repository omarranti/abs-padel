"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { repo } from "@/lib/data";
import type { ChatMessage } from "@/lib/domain/types";
import { Avatar } from "@/components/ui/Misc";
import { formatGulfTime } from "@/lib/format";
import { useT } from "@/stores/locale";
import { YOU_ID, playerById } from "@/lib/data/seed/players";
import { cn } from "@/lib/cn";

export default function ChatRoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const router = useRouter();
  const { locale } = useT();
  const room = repo.chat.rooms(YOU_ID).find((r) => r.id === roomId) ?? { name: "Chat", id: roomId };
  const [messages, setMessages] = useState<ChatMessage[]>(() => repo.chat.messages(roomId));
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = repo.chat.subscribe(roomId, (m) => setMessages((prev) => [...prev, m]));
    return unsub;
  }, [roomId]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function send() {
    const body = text.trim();
    if (!body) return;
    setText("");
    const optimistic: ChatMessage = { id: "tmp" + Date.now(), roomId, senderId: YOU_ID, body, createdAt: new Date().toISOString() };
    setMessages((p) => [...p, optimistic]);
    const res = await repo.chat.send(roomId, YOU_ID, body);
    if (res.ok) setMessages((p) => p.map((m) => (m.id === optimistic.id ? res.data : m)));
  }

  return (
    <div className="mx-auto flex h-[calc(100dvh-9rem)] max-w-2xl flex-col md:h-[calc(100dvh-6rem)]">
      <div className="mb-3 flex items-center gap-3 border-b border-line/60 pb-3">
        <button onClick={() => router.back()} className="text-muted hover:text-text">←</button>
        <h1 className="font-[family-name:var(--font-display)] font-semibold">{room.name}</h1>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pe-1">
        <AnimatePresence initial={false}>
          {messages.map((m) => {
            const mine = m.senderId === YOU_ID;
            const sender = playerById(m.senderId);
            return (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn("flex items-end gap-2", mine && "flex-row-reverse")}
              >
                {!mine && sender && <Avatar src={sender.avatarUrl} alt={sender.name} size={28} />}
                <div className={cn("max-w-[75%] rounded-2xl px-3.5 py-2 text-sm", mine ? "bg-teal text-[#04201c] rounded-ee-sm" : "card-surface rounded-es-sm")}>
                  {!mine && sender && <p className="mb-0.5 text-[11px] font-medium opacity-70">{sender.name.split(" ")[0]}</p>}
                  {m.body}
                  <span className={cn("ms-2 align-bottom text-[10px]", mine ? "text-[#04201c]/60" : "text-faint")}>{formatGulfTime(m.createdAt, locale)}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={endRef} />
      </div>

      <div className="mt-3 flex items-center gap-2 border-t border-line/60 pt-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Message"
          className="h-11 flex-1 rounded-full bg-white/5 px-4 text-sm outline-none ring-1 ring-line focus:ring-teal/50"
        />
        <button onClick={send} className="grid h-11 w-11 place-items-center rounded-full bg-teal text-[#04201c] active:scale-95">↑</button>
      </div>
    </div>
  );
}
