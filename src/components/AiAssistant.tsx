import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Repeat2, X, MessageCircleQuestion } from "lucide-react";
import { toast } from "sonner";
import { Conversation, ConversationContent, ConversationEmptyState, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputBody, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";
import { cn } from "@/lib/utils";

const suggestions = ["How do Skill Credits work?", "What should I learn next?", "Help me write my bio"];

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    onError: (e) => {
      const m = e.message || "";
      toast.error(m.includes("429") ? "Too many requests — try again in a moment." : m.includes("402") ? "AI credits have run out for this workspace." : "Swappy couldn't reply. Please try again.");
    },
  });
  const busy = status === "submitted" || status === "streaming";
  const send = (t: string) => { if (!t.trim() || busy) return; sendMessage({ text: t }); setText(""); };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close assistant" : "Open AI assistant"}
        className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full border-[1.5px] border-foreground bg-gradient-brand text-primary-foreground shadow-lg transition-transform duration-300 hover:scale-110 active:scale-95"
      >
        <span className={cn("absolute inset-0 rounded-full bg-primary/30", !open && "animate-ping-slow")} />
        {open ? <X className="relative size-6" /> : <MessageCircleQuestion className="relative size-6" />}
      </button>
      {open && (
        <div className="animate-in fade-in zoom-in-95 slide-in-from-bottom-6 fixed right-5 bottom-24 z-50 flex h-[min(600px,calc(100vh-8rem))] w-[min(400px,calc(100vw-2.5rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl duration-300">
          <div className="flex items-center gap-3 border-b border-border bg-secondary/60 px-4 py-3">
            <span className="grid size-9 place-items-center rounded-xl border-[1.5px] border-foreground bg-gradient-brand"><Repeat2 className="size-4 text-primary-foreground" /></span>
            <div className="min-w-0"><div className="font-display text-sm font-semibold">Swappy</div><div className="flex items-center gap-1.5 text-xs text-muted-foreground"><span className="size-1.5 rounded-full bg-success" /> Your Skill Swap guide</div></div>
          </div>
          <Conversation className="min-h-0 flex-1">
            <ConversationContent>
              {messages.length === 0 ? (
                <ConversationEmptyState title="Hi, I'm Swappy" description="Ask me anything about swapping skills.">
                  <div className="space-y-3 text-center">
                    <p className="font-serif text-2xl">Hi, I'm <span className="text-gradient">Swappy</span></p>
                    <p className="text-sm text-muted-foreground">Ask me anything about swapping skills.</p>
                    <div className="flex flex-col gap-2 pt-2">
                      {suggestions.map((s) => <button key={s} onClick={() => send(s)} className="rounded-xl border border-border bg-background px-3 py-2 text-left text-sm transition-colors hover:border-primary/50 hover:bg-secondary">{s}</button>)}
                    </div>
                  </div>
                </ConversationEmptyState>
              ) : messages.map((m) => (
                <Message key={m.id} from={m.role}>
                  <MessageContent className="group-[.is-user]:bg-foreground group-[.is-user]:text-background">
                    {m.parts.map((p, i) => p.type === "text" ? <MessageResponse key={i}>{p.text}</MessageResponse> : null)}
                  </MessageContent>
                </Message>
              ))}
              {status === "submitted" && <div className="flex gap-1 px-1">{[0, 1, 2].map((i) => <span key={i} className="size-2 animate-bounce rounded-full bg-primary/60" style={{ animationDelay: `${i * 120}ms` }} />)}</div>}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>
          <div className="border-t border-border p-3">
            <PromptInput onSubmit={(msg) => send(msg.text ?? "")}>
              <PromptInputBody>
                <PromptInputTextarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask Swappy…" />
              </PromptInputBody>
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit status={status} onStop={stop} disabled={!busy && !text.trim()} />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>
      )}
    </>
  );
}
