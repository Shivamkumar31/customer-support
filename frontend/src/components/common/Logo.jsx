import { MessagesSquare } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-3 text-xl font-bold tracking-tight">
      <span className="rounded-xl bg-teal-400 p-2 text-slate-950">
        <MessagesSquare size={22} />
      </span>
      SupportFlow
    </div>
  );
}
