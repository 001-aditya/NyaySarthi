import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, FileText, Landmark, MapPin, MessageCircle, Scale, ShoppingBag, House, CircleHelp, Mic, Paperclip, ShieldCheck } from "lucide-react";
import PageHeader from "../components/common/PageHeader";

const types = [
  { id: "legal", label: "Legal / Rights", icon: Scale },
  { id: "rti", label: "RTI", icon: FileText },
  { id: "scheme", label: "Government Scheme", icon: Landmark },
  { id: "consumer", label: "Consumer Complaint", icon: ShoppingBag },
  { id: "tenant", label: "Tenant Issue", icon: House },
  { id: "other", label: "Other Civic Issue", icon: CircleHelp }
];

const steps = [
  "Understand your problem",
  "Ask missing questions",
  "Find the relevant authority",
  "Explain the rule simply",
  "Create your action plan"
];

export default function NewCase() {
  const [text, setText] = useState("");
  const [type, setType] = useState("legal");
  const navigate = useNavigate();

  const start = () => {
    if (!text.trim()) return;
    navigate("/chat", { state: { initialMessage: text } });
  };

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow="New case"
        title="Tell us what happened"
        description="Use normal language. NyaySarthi will identify the problem, ask only for the information it needs and suggest the next civic route."
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        {/* Main form */}
        <div className="card p-5 md:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-navy-100 text-navy-700">
              <MessageCircle size={19} />
            </div>
            <div>
              <h2 className="font-extrabold text-slate-800">Describe your problem</h2>
              <p className="text-xs text-slate-400">Hindi, English or Hinglish</p>
            </div>
          </div>

          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            className="input min-h-[180px] resize-none"
            placeholder="Example: My landlord is not returning my ₹20,000 security deposit even though I left the house two months ago..."
            aria-label="Describe your civic problem"
          />

          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-slate-400">Do not share passwords, OTPs or highly sensitive information.</span>
            <div className="flex gap-1.5">
              <button className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-400 transition hover:bg-slate-50" aria-label="Attach file">
                <Paperclip size={15} />
              </button>
              <button className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-400 transition hover:bg-slate-50" aria-label="Voice input">
                <Mic size={15} />
              </button>
            </div>
          </div>

          {/* Category selection */}
          <div className="mt-6">
            <p className="mb-3 text-sm font-extrabold text-slate-800">
              What is this about? <span className="font-normal text-slate-400">(optional)</span>
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {types.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setType(id)}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                    type === id
                      ? "border-navy-600 bg-navy-50 text-navy-700"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-xs font-bold">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={start}
              disabled={!text.trim()}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Start guided analysis <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="card p-5">
            <p className="eyebrow mb-4">What happens next</p>
            <div className="space-y-3">
              {steps.map((step, i) => (
                <div key={step} className="flex gap-3">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy-100 text-[10px] font-extrabold text-navy-700">
                    {i + 1}
                  </div>
                  <div className="pt-1 text-xs font-semibold text-slate-600">{step}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-teal-100 bg-teal-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-extrabold text-teal-800">
              <MapPin size={15} /> Location matters
            </div>
            <p className="text-xs leading-5 text-teal-700">
              Many civic procedures depend on your state, city or department. NyaySarthi will ask when it matters.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-600">
              <ShieldCheck size={14} className="text-teal-600" /> Privacy
            </div>
            <p className="text-xs leading-5 text-slate-500">
              Your information is used only to generate guidance. For the hackathon prototype, data is not stored.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}