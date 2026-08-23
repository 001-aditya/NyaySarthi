import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ShieldCheck, AlertCircle } from "lucide-react";
import ChatMessage from "../components/chat/ChatMessage";
import ChatInput from "../components/chat/ChatInput";
import StructuredResponse from "../components/chat/StructuredResponse";
import SourceCard from "../components/common/SourceCard";
import { ChatTypingIndicator } from "../components/common/LoadingStates";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";

export default function LegalChat() {
  const { lang, t } = useLanguage();
  const location = useLocation();
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState(() => [
    { role: "assistant", text: null, openingKey: true, structured: null }
  ]);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => { scrollToBottom(); }, [messages, isTyping]);

  // Re-build opening message when language changes
  useEffect(() => {
    setMessages([{ role: "assistant", text: null, openingKey: true, structured: null }]);
  }, [lang]);

  // Handle location state initialMessage if redirected from landing / dashboard / new case
  useEffect(() => {
    if (location.state?.initialMessage) {
      const initialText = location.state.initialMessage;
      window.history.replaceState({}, document.title);
      send(initialText);
    }
  }, [location.state]);

  const suggestedQuestions = t("chat.suggestedQuestions");

  const send = async (overrideText) => {
    const text = (overrideText || input).trim();
    if (!text || isTyping) return;

    setErrorMessage(null);
    setInput("");

    // Capture existing history BEFORE adding the current user message
    const historyForBackend = messages
      .filter((m) => !m.openingKey && (m.text || m.structured))
      .map((m) => ({
        role: m.role,
        content: m.role === "user" ? (m.text || "") : (m.structured?.summary || m.text || "")
      }));

    // Add user message to UI
    setMessages((m) => [...m, { role: "user", text }]);
    setIsTyping(true);

    try {
      const data = await api.chat({
        message: text,
        language: lang,
        conversationHistory: historyForBackend
      });

      setIsTyping(false);

      if (data && typeof data === "object") {
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            structured: data
          }
        ]);
      } else {
        const fallbackErr = lang === "hi"
          ? "अभी सेवा उपलब्ध नहीं है। कृपया थोड़ी देर बाद दोबारा प्रयास करें।"
          : "The service is temporarily unavailable. Please try again.";
        setErrorMessage(fallbackErr);
      }
    } catch (err) {
      setIsTyping(false);
      const userErr = lang === "hi"
        ? "अभी सेवा उपलब्ध नहीं है। कृपया थोड़ी देर बाद दोबारा प्रयास करें।"
        : "The service is temporarily unavailable. Please try again.";
      setErrorMessage(userErr);
    }
  };

  const latestStructured = [...messages].reverse().find((m) => m.structured)?.structured;

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <div className="mb-5 flex items-center gap-3">
        <Link to="/dashboard" className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50" aria-label={t("common.back")}>
          <ArrowLeft size={16} />
        </Link>
        <div>
          <p className="eyebrow">{t("chat.eyebrow")}</p>
          <h1 className="text-xl font-extrabold text-slate-900">{t("chat.title")}</h1>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        {/* Chat panel */}
        <div className="card flex flex-col overflow-hidden" style={{ minHeight: "min(640px, 75vh)" }}>
          {/* Disclaimer */}
          <div className="flex items-center gap-2 border-b border-slate-100 bg-amber-50/60 px-4 py-2 text-[11px] font-semibold text-amber-700">
            <span className="shrink-0">ℹ️</span>
            {t("chat.disclaimer")}
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-5 overflow-y-auto p-4 md:p-6">
            {messages.map((m, i) => (
              <ChatMessage key={i} role={m.role}>
                {m.openingKey && t("chat.openingMessage")}
                {m.text && m.text}
                {m.structured && (
                  <StructuredResponse data={m.structured} />
                )}
              </ChatMessage>
            ))}

            {isTyping && <ChatTypingIndicator />}

            {errorMessage && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700 flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-slate-100 p-3 md:p-4">
            <ChatInput
              value={input}
              onChange={setInput}
              onSend={() => send()}
              disabled={isTyping}
              placeholder={t("chat.placeholder")}
            />
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="card p-5">
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck size={16} className="text-teal-600" />
              <h3 className="text-sm font-extrabold text-slate-800">{t("chat.trustTitle")}</h3>
            </div>
            <p className="mb-3 text-xs leading-5 text-slate-500">{t("chat.trustDesc")}</p>
            <SourceCard
              source={
                latestStructured?.authority?.name ||
                (lang === "hi" ? "आधिकारिक स्रोत परत" : "Official source layer")
              }
              section={
                latestStructured?.sources?.[0]?.name ||
                latestStructured?.category ||
                (lang === "hi" ? "प्रासंगिक स्रोत यहाँ दिखेगा" : "Relevant source will appear here")
              }
            />
          </div>

          <div className="card p-5">
            <p className="eyebrow mb-3">{t("chat.tryAsking")}</p>
            <div className="space-y-2">
              {Array.isArray(suggestedQuestions) && suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  disabled={isTyping}
                  className="w-full rounded-xl border border-slate-200 p-3 text-left text-xs font-semibold text-slate-600 transition hover:border-navy-100 hover:bg-slate-50 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}