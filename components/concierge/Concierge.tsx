/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  CONCIERGE_GREETING,
  CONCIERGE_SUGGESTIONS,
} from "@/lib/concierge";
import styles from "./concierge.module.css";

type Role = "user" | "assistant";
interface ChatMessage {
  role: Role;
  content: string;
}

const GREETING: ChatMessage = { role: "assistant", content: CONCIERGE_GREETING };

export default function Concierge() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll to bottom as the conversation grows.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, streaming]);

  // Focus the input when the panel opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Esc closes the panel and returns focus to the launcher.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || streaming) return;

      const userMessage: ChatMessage = { role: "user", content: trimmed };
      // Snapshot the history we send to the API (excludes the greeting prefix).
      const history = [...messages, userMessage].filter(
        (m, i) => !(i === 0 && m.content === CONCIERGE_GREETING),
      );

      setMessages((prev) => [
        ...prev,
        userMessage,
        { role: "assistant", content: "" },
      ]);
      setInput("");
      setStreaming(true);

      try {
        const res = await fetch("/api/concierge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
        });

        if (!res.body) throw new Error("No response body");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";

        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { role: "assistant", content: acc };
            return next;
          });
        }
      } catch {
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = {
            role: "assistant",
            content:
              "Sorry — I couldn't reach the concierge just then. Try again, or email hello@vitzou.com.",
          };
          return next;
        });
      } finally {
        setStreaming(false);
        inputRef.current?.focus();
      }
    },
    [messages, streaming],
  );

  const onInputKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send(input);
    }
  };

  const onSuggestion = (s: string) => {
    setInput(s);
    inputRef.current?.focus();
  };

  // The assistant turn is "thinking" when it's the last message and still empty.
  const last = messages[messages.length - 1];
  const showTyping =
    streaming && last?.role === "assistant" && last.content.length === 0;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={styles.launcher}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={open ? "Close product concierge" : "Ask Vitzou — open product concierge"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.launcherIcon} aria-hidden="true">
          {open ? "✕" : "V"}
        </span>
      </button>

      {open && (
        <div
          ref={panelRef}
          className={styles.panel}
          role="dialog"
          aria-modal="false"
          aria-labelledby="concierge-title"
        >
          <header className={styles.header}>
            <div className={styles.headerText}>
              <span className={styles.eyebrow}>Ask Vitzou</span>
              <h2 id="concierge-title" className={styles.title}>
                Product Concierge
              </h2>
            </div>
            <button
              type="button"
              className={styles.close}
              aria-label="Close concierge"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
            >
              ✕
            </button>
          </header>

          <div className={styles.scroll} ref={scrollRef}>
            <ul className={styles.thread}>
              {messages.map((m, i) => {
                if (m.role === "assistant" && m.content.length === 0) return null;
                return (
                  <li
                    key={i}
                    className={
                      m.role === "user" ? styles.rowUser : styles.rowBot
                    }
                  >
                    <div
                      className={
                        m.role === "user" ? styles.bubbleUser : styles.bubbleBot
                      }
                    >
                      {m.content}
                    </div>
                  </li>
                );
              })}

              {showTyping && (
                <li className={styles.rowBot} aria-live="polite">
                  <div className={styles.typing} aria-label="Concierge is typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </li>
              )}
            </ul>

            {messages.length <= 1 && !streaming && (
              <div className={styles.suggestions}>
                {CONCIERGE_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={styles.chip}
                    onClick={() => onSuggestion(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className={styles.composer}
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <textarea
              ref={inputRef}
              className={styles.textarea}
              value={input}
              rows={1}
              placeholder="Ask about D3, K2, dosing…"
              aria-label="Message the concierge"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onInputKeyDown}
            />
            <button
              type="submit"
              className={styles.send}
              aria-label="Send message"
              disabled={streaming || input.trim().length === 0}
            >
              <span aria-hidden="true">↑</span>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
