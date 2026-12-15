export default function MessageBubble({ message, mine }) {
  const style = mine ? "ml-auto bg-teal-700 text-white" : "bg-slate-100";

  return (
    <div className={"w-fit max-w-[85%] break-words rounded-2xl px-4 py-3 " + style}>
      <p className="mb-1 text-xs opacity-80">
        {message.senderId.name} · {new Date(message.createdAt).toLocaleTimeString()}
      </p>
      <p className="whitespace-pre-wrap">{message.content}</p>
    </div>
  );
}
