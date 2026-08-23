import { Mic, Send } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function ChatInput({ value, onChange, onSend, placeholder }) {
  const { t } = useLanguage();

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="flex items-end gap-2">
      <div className="relative flex-1">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKey}
          rows={1}
          className="input min-h-[44px] w-full resize-none pr-12 leading-6"
          placeholder={placeholder || t("chat.placeholder")}
          aria-label={t("chat.placeholder")}
          style={{ maxHeight: "160px", overflowY: "auto" }}
        />
        <button
          aria-label={t("chat.micLabel")}
          className="absolute right-3 bottom-2.5 text-slate-400 transition hover:text-navy-700"
        >
          <Mic size={18} />
        </button>
      </div>
      <button
        onClick={onSend}
        disabled={!value.trim()}
        aria-label={t("chat.send")}
        className="btn-primary h-11 shrink-0 px-4 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Send size={16} />
      </button>
    </div>
  );
}