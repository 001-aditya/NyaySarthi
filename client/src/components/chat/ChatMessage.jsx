import { Bot, User } from "lucide-react";

export default function ChatMessage({ role, children }) {
  const isBot = role === "assistant";
  return (
    <div className={`flex gap-2 sm:gap-3 ${isBot ? "" : "justify-end"}`}>
      {isBot && (
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy-700 text-white">
          <Bot size={15} />
        </div>
      )}
      <div
        className={`rounded-2xl px-3.5 py-3 text-sm leading-6 overflow-hidden break-words ${
          isBot
            ? "w-full max-w-[92%] sm:max-w-[85%] md:max-w-[80%] rounded-tl-md bg-slate-50 text-slate-700"
            : "max-w-[85%] sm:max-w-[78%] rounded-tr-md bg-navy-700 text-white"
        }`}
      >
        {children}
      </div>
      {!isBot && (
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-700">
          <User size={15} />
        </div>
      )}
    </div>
  );
}