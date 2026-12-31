"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const suggestions = [
  { label: "Help me choose a course", icon: "M2 7l10-4 10 4-10 4zM6 9v7q6 5 12 0V9M22 7v8" },
  { label: "Explain a study technique", icon: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4" },
  { label: "Give me a practice question", icon: "M5 4h14v16H5zM9 9h6M9 14h3" },
];

type Reply = { text: string; link?: string; label?: string };

// Local examples only. Replace this function with the chat service when available.
function previewReply(question: string): Reply {
  if (/budget|money|finance/i.test(question)) return {
    text: "Start with Financial Intelligence to practise planning your spending and setting savings goals.",
    link: "/courses/financial-intelligence", label: "Explore Financial Intelligence",
  };
  if (/course|recommend|enrol|start/i.test(question)) return {
    text: "If you want to use AI while studying, try Staying Sharp. Cynthia Bailey explores how to get feedback while doing your own reasoning.",
    link: "/courses#staying-sharp", label: "Watch Staying Sharp",
  };
  if (/quiz|question|test me/i.test(question)) return {
    text: "Which helps you practise active recall?\n\nA. Rereading a page three times\nB. Closing the book and explaining the idea from memory\n\nType A or B to check your answer.",
  };
  if (/^[ab]$/i.test(question)) return {
    text: (/^b$/i.test(question) ? "Correct! " : "The answer is B. ") + "Retrieving an idea from memory helps you spot gaps. Check your notes afterwards to see what you missed.",
  };
  if (/study|explain|revision|recall/i.test(question)) return {
    text: "Try active recall. After a lesson, close your notes and write three things you remember. Check your answers, then revisit the parts you missed tomorrow.",
  };
  return { text: "I’m in preview and can only show sample replies. Try “Help me choose a course” or “Give me a practice question”.", link: "/courses", label: "Browse courses" };
}

function Icon({ path }: { path: string }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>;
}

const stars = "M10 3Q11 11 19 12Q11 13 10 21Q9 13 1 12Q9 11 10 3ZM19 1v6m-3-3h6M20 16v5m-2.5-2.5h5";
const control = "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/15 focus-visible:outline-2";

export function ScholarsChat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<{ question: string; reply: Reply }[]>([]);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    input.current?.focus({ preventScroll: true });
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") closeChat();
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open, turns]);

  function closeChat() {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  }

  function send(value: string) {
    const question = value.trim();
    if (!question) return;
    setTurns(previous => [...previous, { question, reply: previewReply(question) }]);
    setDraft("");
  }

  if (pathname.endsWith("/assessment")) return null;

  return <div className="fixed right-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-50 text-sm text-[#18283f] sm:right-6 sm:bottom-6">
    {!open ? (
      <button ref={launcher} type="button" aria-label="Open PAP Scholars AI" aria-haspopup="dialog" onClick={() => setOpen(true)}
        className="flex h-14 cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#18283f] px-4 font-semibold text-white shadow-lg transition-colors hover:bg-primary sm:px-5">
        <span className="text-[#edc982]"><Icon path={stars} /></span>
        <span className="hidden sm:inline">Ask PAP Scholars AI</span>
      </button>
    ) : (
      <section role="dialog" aria-labelledby="scholars-chat-title" className="flex h-[min(620px,calc(100dvh-3rem))] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-2xl">
        <div className="flex items-center gap-2 bg-[#18283f] px-4 py-4 text-white">
          <span className="grid size-10 place-items-center rounded-2xl bg-white/10 text-[#edc982]"><Icon path={stars} /></span>
          <div className="mr-auto">
            <div id="scholars-chat-title" className="font-semibold">PAP Scholars AI</div>
            <span className="text-xs text-[#edc982]">Preview · Sample replies</span>
          </div>
          <button type="button" className={control} title="New chat" aria-label="New chat" onClick={() => { setTurns([]); setDraft(""); }}><Icon path="M5 12h14M12 5v14" /></button>
          <button type="button" className={control} title="Minimise chat" aria-label="Minimise chat" onClick={closeChat}><Icon path="M5 12h14" /></button>
        </div>
        <div ref={log} className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#f6f8fc] p-5">
          {!turns.length && <div className="py-3">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">Your learning companion</p>
            <p className="mt-3 text-2xl leading-tight font-semibold tracking-tight">What would you like to learn today?</p>
            <p className="mt-3 mb-6 leading-6 text-muted">Try a sample conversation while we prepare the live assistant.</p>
            {suggestions.map(({ label, icon }) => <button key={label} type="button" onClick={() => send(label)}
              className="mb-3 flex w-full cursor-pointer items-center gap-3 rounded-xl border border-border bg-white p-3.5 text-left font-medium hover:border-primary">
              <span className="text-primary"><Icon path={icon} /></span>{label}
              <span className="ml-auto text-muted"><Icon path="M9 6l6 6-6 6" /></span>
            </button>)}
          </div>}
          <div role="log" aria-label="Chat messages" className="space-y-5 leading-6 break-words">
            {turns.map(({ question, reply }, i) => <div key={i}>
              <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 whitespace-pre-wrap text-white"><span className="sr-only">You: </span>{question}</p>
              <p className="mt-4 mb-1 flex items-center gap-2 text-xs font-semibold text-primary"><Icon path={stars} />PAP Scholars AI</p>
              <div className="rounded-2xl rounded-tl-sm border border-border bg-white px-4 py-3 whitespace-pre-line">{reply.text}
                {reply.link && <Link className="mt-2 block font-semibold text-primary hover:underline" href={reply.link} onClick={closeChat}>{reply.label} →</Link>}
              </div>
            </div>)}
          </div>
        </div>
        <form className="border-t border-border p-3" onSubmit={event => { event.preventDefault(); send(draft); }}>
          <div className="flex items-end gap-2 rounded-2xl border border-border p-2 focus-within:border-primary">
            <textarea ref={input} rows={1} maxLength={1500} aria-label="Message PAP Scholars AI" placeholder="Ask a study question…" className="field-sizing-content max-h-24 min-h-10 min-w-0 flex-1 resize-none px-2 py-2 text-base outline-none"
              value={draft} onChange={event => setDraft(event.target.value)}
              onKeyDown={event => {
                if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault();
                  send(draft);
                }
              }} />
            <button type="submit" aria-label="Send message" disabled={!draft.trim()} className="grid size-10 cursor-pointer place-items-center rounded-full bg-primary text-white disabled:cursor-default disabled:opacity-40"><Icon path="M12 20V4M5 11l7-7 7 7" /></button>
          </div>
          <p className="mt-2 text-center text-xs text-muted">Preview messages stay in this tab and clear on reload.</p>
        </form>
      </section>
    )}
  </div>;
}
