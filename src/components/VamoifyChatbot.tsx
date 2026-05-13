import { useState, useRef, useEffect, useCallback } from "react";
import { X, Send, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import chatbotIcon from "@/assets/icon-chatbot.png";

type Message = { role: "user" | "assistant"; content: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/vamoify-chat`;

// Create notification sound programmatically
const playNotificationSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  } catch (e) {
    console.log("Audio not supported");
  }
};

const VamoifyChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello.\nI'm Vamo ify, the assistant of Art Department.\nHow can I help you?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevMessageCountRef = useRef(messages.length);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Play sound when new assistant message arrives
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (
      messages.length > prevMessageCountRef.current &&
      lastMessage?.role === "assistant" &&
      prevMessageCountRef.current > 0
    ) {
      playNotificationSound();
      if (isMinimized) {
        setHasNewMessage(true);
      }
    }
    prevMessageCountRef.current = messages.length;
  }, [messages, isMinimized]);

  const streamChat = async (userMessages: Message[]) => {
    const resp = await fetch(CHAT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      },
      body: JSON.stringify({ messages: userMessages }),
    });

    if (resp.status === 429) {
      toast({ variant: "destructive", title: "Rate limit exceeded", description: "Please try again later." });
      throw new Error("Rate limit exceeded");
    }

    if (resp.status === 402) {
      toast({ variant: "destructive", title: "Service unavailable", description: "Please try again later." });
      throw new Error("Service unavailable");
    }

    if (!resp.ok || !resp.body) {
      throw new Error("Failed to start stream");
    }

    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let textBuffer = "";
    let assistantContent = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      textBuffer += decoder.decode(value, { stream: true });

      let newlineIndex: number;
      while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
        let line = textBuffer.slice(0, newlineIndex);
        textBuffer = textBuffer.slice(newlineIndex + 1);

        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (line.startsWith(":") || line.trim() === "") continue;
        if (!line.startsWith("data: ")) continue;

        const jsonStr = line.slice(6).trim();
        if (jsonStr === "[DONE]") break;

        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content as string | undefined;
          if (content) {
            assistantContent += content;
            setMessages(prev => {
              const last = prev[prev.length - 1];
              if (last?.role === "assistant" && prev.length > 1) {
                return prev.map((m, i) => 
                  i === prev.length - 1 ? { ...m, content: assistantContent } : m
                );
              }
              return [...prev, { role: "assistant", content: assistantContent }];
            });
          }
        } catch {
          textBuffer = line + "\n" + textBuffer;
          break;
        }
      }
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      await streamChat(newMessages.slice(1)); // Skip initial greeting
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleToggle = useCallback(() => {
    if (!isOpen) {
      setIsOpen(true);
      setIsMinimized(false);
    } else {
      setIsOpen(false);
      setIsMinimized(false);
    }
    setHasNewMessage(false);
  }, [isOpen]);

  const handleMinimize = useCallback(() => {
    setIsMinimized(true);
    setHasNewMessage(false);
  }, []);

  const handleExpand = useCallback(() => {
    setIsMinimized(false);
    setHasNewMessage(false);
  }, []);

  const lastMessage = messages[messages.length - 1];
  const previewText = lastMessage?.content.slice(0, 50) + (lastMessage?.content.length > 50 ? "..." : "");

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={handleToggle}
        data-vamoify-trigger
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-signal flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-200 overflow-hidden"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen && !isMinimized ? (
          <X size={24} className="text-background" />
        ) : (
          <img src={chatbotIcon} alt="Chat" width={56} height={56} loading="lazy" className="w-full h-full object-cover" />
        )}
      </button>

      {/* Minimized State */}
      {isOpen && isMinimized && (
        <div 
          onClick={handleExpand}
          className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-background border border-border rounded-lg shadow-2xl cursor-pointer hover:border-signal/50 transition-colors animate-fade-in"
        >
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className={`w-2 h-2 rounded-full ${hasNewMessage ? 'bg-signal animate-pulse' : 'bg-muted-foreground/50'}`} />
              <p className="text-sm text-muted-foreground truncate">
                {previewText}
              </p>
            </div>
            <ChevronUp size={18} className="text-muted-foreground flex-shrink-0 ml-2" />
          </div>
        </div>
      )}

      {/* Full Chat Window */}
      {isOpen && !isMinimized && (
        <div className="fixed bottom-24 right-6 z-50 w-80 md:w-96 h-[500px] bg-background border border-border rounded-lg shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="px-4 py-3 border-b border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-signal animate-pulse" />
                <span className="text-sm font-mono tracking-wide text-foreground">VAMOIFY</span>
              </div>
              <button
                onClick={handleMinimize}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Minimize chat"
              >
                <ChevronUp size={18} className="rotate-180" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Art Department Assistant</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3 py-2 rounded-lg text-sm whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-signal text-background"
                      : "bg-muted/50 text-foreground border border-border/50"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex justify-start">
                <div className="max-w-[85%] px-3 py-2 rounded-lg text-sm bg-muted/50 text-muted-foreground border border-border/50 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-signal/70 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-signal/70 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-signal/70 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border bg-muted/20">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="flex-1 bg-background border-border text-sm"
                disabled={isLoading}
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                size="icon"
                className="bg-signal hover:bg-signal/90 text-background"
              >
                <Send size={18} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VamoifyChatbot;
