
import { useState } from "react";
import { nanoid } from "nanoid";
import { Repeat2, X, MessageCircleQuestion } from "lucide-react";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { cn } from "@/lib/utils";

const suggestions = [
  "How do Skill Credits work?",
  "What should I learn next?",
  "Help me write my bio",
];

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

function getSwappyReply(question: string): string {
  const q = question.toLowerCase();

  if (q.includes("credit") || q.includes("earn") || q.includes("invite")) {
    return "Skill Credits are the app's exchange currency. The current model is:\n\n- Teach a skill to earn credits.\n- Spend credits when learning from another student.\n- A learning session is planned to cost about 4 credits.\n- Inviting a friend is planned to earn 5 credits.\n\nCheck the Credits page for your balance and history.";
  }

  if (q.includes("discover") || q.includes("find") || q.includes("search") || q.includes("student")) {
    return "Head to the Discover page to explore other students. You can look for people based on the skills they teach and the skills they want to learn. Open a profile to learn more about a potential skill-swap partner.";
  }

  if (q.includes("spark") || q.includes("match")) {
    return "Sparks is where Swappy highlights potential skill-swap matches. Look for students whose teaching skills match what you want to learn, and whose learning interests match what you can teach.";
  }

  if (q.includes("profile") || q.includes("bio") || q.includes("about me")) {
    return "A good profile bio should be short and specific. Mention:\n\n1. What you're studying.\n2. What skills you can teach.\n3. What you want to learn.\n4. What kind of projects or experience interest you.\n\nExample: “I'm a college student interested in programming and AI. I can help beginners with Python fundamentals, and I'm currently learning web development.”\n\nYou can update your details from My Profile.";
  }

  if (q.includes("learn") || q.includes("next skill") || q.includes("recommend")) {
    return "A good next skill is one that connects to your interests and current abilities. For example, if you know Python basics, you could explore problem-solving, APIs, or web development. Tell me what you're interested in and what you already know, and I can suggest a learning path.";
  }

  if (q.includes("message") || q.includes("chat") || q.includes("contact")) {
    return "The Messages section is the place to manage conversations with other students. You can use Discover to find potential skill-swap partners first.";
  }

  if (q.includes("session") || q.includes("swap")) {
    return "A skill swap is an exchange where students help each other learn. Find someone whose skills match your learning goals, and make sure you both agree on what to cover before arranging a session.";
  }

  return "I'm Swappy, your built-in guide to the app! I can help with Skill Credits, profiles, Discover, Sparks, skill-swap basics, and writing your bio. Try asking about one of these topics.";
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const send = (value: string) => {
    const question = value.trim();
    if (!question) return;

    const userMessage: ChatMessage = {
      id: nanoid(),
      role: "user",
      text: question,
    };

    const assistantMessage: ChatMessage = {
      id: nanoid(),
      role: "assistant",
      text: getSwappyReply(question),
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      assistantMessage,
    ]);
    setText("");
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close assistant" : "Open AI assistant"}
        className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full border-[1.5px] border-foreground bg-gradient-brand text-primary-foreground shadow-lg transition-transform duration-300 hover:scale-110 active:scale-95"
      >
        <span
          className={cn(
            "absolute inset-0 rounded-full bg-primary/30",
            !open && "animate-ping-slow"
          )}
        />
        {open ? (
          <X className="relative size-6" />
        ) : (
          <MessageCircleQuestion className="relative size-6" />
        )}
      </button>

      {open && (
        <div className="animate-in fade-in zoom-in-95 slide-in-from-bottom-6 fixed right-5 bottom-24 z-50 flex h-[min(600px,calc(100vh-8rem))] w-[min(400px,calc(100vw-2.5rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl duration-300">
          <div className="flex items-center gap-3 border-b border-border bg-secondary/60 px-4 py-3">
            <span className="grid size-9 place-items-center rounded-xl border-[1.5px] border-foreground bg-gradient-brand">
              <Repeat2 className="size-4 text-primary-foreground" />
            </span>
            <div className="min-w-0">
              <div className="font-display text-sm font-semibold">Swappy</div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="size-1.5 rounded-full bg-success" />
                Your Skill Swap guide
              </div>
            </div>
          </div>

          <Conversation className="min-h-0 flex-1">
            <ConversationContent>
              {messages.length === 0 ? (
                <ConversationEmptyState
                  title="Hi, I'm Swappy"
                  description="Ask me anything about swapping skills."
                >
                  <div className="space-y-3 text-center">
                    <p className="font-serif text-2xl">
                      Hi, I'm <span className="text-gradient">Swappy</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Ask me anything about swapping skills.
                    </p>
                    <div className="flex flex-col gap-2 pt-2">
                      {suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => send(suggestion)}
                          className="rounded-xl border border-border bg-background px-3 py-2 text-left text-sm transition-colors hover:border-primary/50 hover:bg-secondary"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </ConversationEmptyState>
              ) : (
                messages.map((message) => (
                  <Message key={message.id} from={message.role}>
                    <MessageContent className="group-[.is-user]:bg-foreground group-[.is-user]:text-background">
                      <MessageResponse>{message.text}</MessageResponse>
                    </MessageContent>
                  </Message>
                ))
              )}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>

          <div className="border-t border-border p-3">
            <PromptInput onSubmit={(message) => send(message.text)}>
              <PromptInputBody>
                <PromptInputTextarea
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  placeholder="Ask Swappy…"
                />
              </PromptInputBody>
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit disabled={!text.trim()} />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>
      )}
    </>
  );
}
