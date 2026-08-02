"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const markdownComponents = {
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gym-red hover:text-gym-red-light underline underline-offset-2"
    >
      {children}
    </a>
  ),
  p: ({ children }) => <p className="my-2 first:mt-0 last:mb-0">{children}</p>,
  h1: ({ children }) => (
    <h1 className="my-2 text-base font-bold text-white first:mt-0 last:mb-0">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="my-2 text-sm font-bold text-white first:mt-0 last:mb-0">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="my-2 text-sm font-bold text-white first:mt-0 last:mb-0">{children}</h3>
  ),
  ul: ({ children }) => (
    <ul className="my-2 pl-4 list-disc space-y-1 first:mt-0 last:mb-0">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-2 pl-4 list-decimal space-y-1 first:mt-0 last:mb-0">{children}</ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => <strong className="font-bold text-white">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="my-2 pl-3 border-l-2 border-gym-red/50 italic text-gym-white/70 first:mt-0 last:mb-0">
      {children}
    </blockquote>
  ),
  code: ({ className, children }) => {
    const languageMatch = /language-/.test(className || "");
    const isBlock = languageMatch || String(children).includes("\n");
    if (isBlock) {
      return <code className={className}>{children}</code>;
    }
    return (
      <code className="bg-gym-black/70 border border-gym-gray-light rounded px-1.5 py-0.5 text-xs text-gym-red-light">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="my-2 bg-gym-black/70 border border-gym-gray-light rounded-lg p-3 overflow-x-auto text-xs text-gym-white/90 first:mt-0 last:mb-0">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-2 overflow-x-auto first:mt-0 last:mb-0">
      <table className="w-full text-xs text-left border-collapse">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-gym-gray-light px-2 py-1 text-gym-white font-bold">{children}</th>
  ),
  td: ({ children }) => (
    <td className="border border-gym-gray-light px-2 py-1 text-gym-white/80">{children}</td>
  ),
  hr: () => <hr className="my-2 border-gym-gray-light first:mt-0 last:mb-0" />,
};

export default function Chatbot() {
  const { messages, sendMessage, status, error } = useChat();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  const getMessageText = (message) =>
    (message.parts || [])
      .filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    sendMessage({ text: trimmed });
    setInput("");
  };

  return (
    <>
      <div
        aria-hidden={!isOpen}
        className={`fixed z-50 bottom-[88px] right-6 w-[calc(100vw-3rem)] max-w-[380px] h-[min(650px,calc(100vh-8rem))] origin-bottom-right transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full w-full bg-gym-dark border border-gym-gray-light rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
          <header className="flex items-center gap-3 px-4 py-3 bg-gym-black border-b border-gym-gray-light">
            <div className="w-9 h-9 rounded-lg bg-gym-red/10 border border-gym-red/30 flex items-center justify-center">
              <svg className="w-5 h-5" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="10" width="5" height="12" rx="1.5" fill="#DC2626" />
                <rect x="7" y="13" width="4" height="6" rx="1" fill="#DC2626" />
                <rect x="11" y="15" width="10" height="2" rx="0.5" fill="white" />
                <rect x="21" y="13" width="4" height="6" rx="1" fill="#DC2626" />
                <rect x="25" y="10" width="5" height="12" rx="1.5" fill="#DC2626" />
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-black tracking-tight text-white">
                IRONFORGE <span className="text-gym-red">AI Assistant</span>
              </h2>
              <p className="text-xs text-gym-white/50">Always here to help you train</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="ml-auto p-1.5 rounded-lg text-gym-white/50 hover:text-white hover:bg-white/5 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide bg-gym-black">
            {messages.length === 0 && (
              <div className="flex items-center justify-center h-full">
                <p className="text-sm text-gym-white/40 text-center max-w-[220px]">
                  Ask me about memberships, workouts, nutrition, or our trainers.
                </p>
              </div>
            )}

            {messages.map((message) => {
              if (message.role !== "user" && message.role !== "assistant") return null;
              const text = getMessageText(message);
              if (!text) return null;
              const isUser = message.role === "user";
              return (
                <div
                  key={message.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"} ${
                    isUser ? "" : "animate-message-in"
                  }`}
                >
                  <span
                    className={`mb-1 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      isUser ? "text-gym-white/50" : "text-gym-red/90"
                    }`}
                  >
                    {isUser ? "👤 You" : "🤖 IRONFORGE AI"}
                  </span>
                  {isUser ? (
                    <div className="max-w-[80%] px-4 py-2.5 text-sm whitespace-pre-wrap break-words leading-relaxed rounded-2xl rounded-br-sm bg-gym-red text-white">
                      {text}
                    </div>
                  ) : (
                    <div className="max-w-[80%] min-w-0 px-4 py-2.5 text-sm break-words leading-relaxed rounded-2xl rounded-bl-sm bg-gym-gray-light border border-gym-gray-light/70 text-gym-white">
                      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                        {text}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="px-4 py-3 bg-gym-gray border border-gym-gray-light rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-gym-white/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 rounded-full bg-gym-white/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 rounded-full bg-gym-white/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="flex justify-center">
                <p className="text-xs text-gym-red bg-gym-red/10 border border-gym-red/30 px-3 py-1.5 rounded-lg">
                  {error?.message || "Something went wrong. Please try again."}
                </p>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-3 py-3 bg-gym-dark border-t border-gym-gray-light"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 bg-gym-gray border border-gym-gray-light rounded-lg px-4 py-2.5 text-sm text-gym-white placeholder:text-gym-white/40 focus:outline-none focus:border-gym-red/60 focus:ring-1 focus:ring-gym-red/30 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="w-11 h-11 flex items-center justify-center bg-gym-red hover:bg-gym-red-dark text-white rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open chat"
        aria-expanded={isOpen}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gym-red hover:bg-gym-red-dark text-white flex items-center justify-center shadow-lg shadow-gym-red/25 hover:shadow-gym-red/40 hover:scale-110 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gym-red-light/60 focus:ring-offset-2 focus:ring-offset-gym-black"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </button>
    </>
  );
}
