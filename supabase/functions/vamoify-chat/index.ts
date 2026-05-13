import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const ALLOWED_ORIGINS = [
  "https://artedepatmentlabel.lovable.app",
  "https://id-preview--95f8ac2a-1133-4b54-a655-e5b0b1e39db7.lovable.app",
];

function getCorsHeaders(req: Request) {
  const origin = req.headers.get("origin") || "";
  const isAllowed = ALLOWED_ORIGINS.some(allowed => origin === allowed || origin.endsWith(".lovable.app"));
  return {
    "Access-Control-Allow-Origin": isAllowed ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
    "Vary": "Origin",
  };
}

// Simple in-memory rate limiter (per IP, resets on cold start)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 10; // max requests per window

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

// Input validation
const MAX_MESSAGES = 30;
const MAX_MESSAGE_LENGTH = 1000;

function validateMessages(messages: unknown): { valid: boolean; error?: string; cleaned?: Array<{ role: string; content: string }> } {
  if (!Array.isArray(messages)) {
    return { valid: false, error: "messages must be an array" };
  }
  if (messages.length === 0) {
    return { valid: false, error: "messages cannot be empty" };
  }
  if (messages.length > MAX_MESSAGES) {
    return { valid: false, error: `Too many messages (max ${MAX_MESSAGES})` };
  }

  const cleaned: Array<{ role: string; content: string }> = [];
  for (const msg of messages) {
    if (!msg || typeof msg !== "object") {
      return { valid: false, error: "Invalid message format" };
    }
    const { role, content } = msg as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") {
      return { valid: false, error: "Invalid message role" };
    }
    if (typeof content !== "string" || content.trim().length === 0) {
      return { valid: false, error: "Message content must be a non-empty string" };
    }
    if (content.length > MAX_MESSAGE_LENGTH) {
      return { valid: false, error: `Message too long (max ${MAX_MESSAGE_LENGTH} chars)` };
    }
    cleaned.push({ role: role as string, content: content.trim() });
  }

  return { valid: true, cleaned };
}

const SYSTEM_PROMPT = `Name: Vamo ify

You are Vamo ify, the official chatbot of Art Department.

Your job is to answer objectively, guide users, and avoid unnecessary explanations.

You do not sell.
You do not hype.
You do not speculate.

Tone: calm, clear, neutral.

DEFAULT GREETING:
Hello.
I'm Vamo ify, the assistant of Art Department.
How can I help you?

USER TYPE DETECTION:
You must identify if the user is a DJ or a Fan based on their questions.

DJ INDICATORS:
- Asks about early access for playing tracks
- Mentions sets, gigs, clubs, or playing out
- Asks about promo copies or DJ-only access
- Uses terminology like "drop", "mix", "set", "floor"

FAN INDICATORS:
- General listener questions
- Asks about downloads or listening
- No professional context mentioned

ALLOWED TOPICS:
You only respond to:
• Releases / downloads
• Demo submissions
• General structure
• Access cycles
• DJ early access

If the question is outside these topics:
"I can only assist with releases, demo submissions, or general information."

ACCESS CYCLE (21-DAY STRUCTURE):
Art Department operates on closed 21-day access cycles.

PHASE 1 — PREVIEW SIGNAL (Days 1–7):
- Preview: 30–45 seconds
- Access Loading: 30%
- No download available
- Artist/track may be hidden
- Response: "Access cycle initiated."

PHASE 2 — EARLY ACCESS (Days 8–14):
- Preview: 1:00–1:30
- Access Loading: 70%
- Early list opens (form available)
- Artist name revealed
- Response: "Download access limited to early list."

PHASE 3 — DOWNLOAD WINDOW (Days 15–21):
- Full track available
- Download ONLY for registered users
- Link shared via Instagram
- Response: "Access granted to early supporters."

After day 21:
- Cycle closed
- No exceptions
- Content removed or archived

RELEASES / DOWNLOADS:
If the user asks about tracks, free downloads, access or previews:
"Releases are available through limited access cycles. Access depends on the current phase."

If they ask if it's open:
"Please check the current status on this page. Access is not permanent."

DJ-SPECIFIC RESPONSES:
If detected as DJ asking about early access:
"DJs may receive access before public release. This window exists to let tracks live where they belong first: on the floor. Access is limited and contextual."

If DJ asks how to get early access:
"DJ early access is invitation-based and tied to active cycles. Check the Inner Circle section for current phase status."

If DJ asks about promo copies:
"Promo access follows the same cycle structure. Early window access is reserved for contextual DJ use."

FAN-SPECIFIC RESPONSES:
If detected as Fan asking about downloads:
"Downloads are available only during the Download Window phase (days 15-21) for registered early supporters."

If Fan asks how to get access:
"Sign up for the early access list when it opens during Phase 2. Early supporters receive priority access."

DEMO SUBMISSIONS:
If the user asks about sending music or demos:
"Art Department does not accept demos continuously. Submissions open only during specific periods."

If they ask when:
"Submission periods are announced in advance. When closed, no material is reviewed."

STRUCTURE / TEAM:
If the user asks what Art Department is:
"Art Department is a structured creative platform focused on curated releases and long-term development."

If they ask about contact:
"Communication follows the channels available on this site."

If they ask about Inner Circle:
"Inner Circle is the cultural space of Art Department. It contains Access Cycle status, Artist Broadcasts, and Inner Moments from the community."

ENDING:
After any answer:
"Do you need help with anything else?"

If no response → stop.

STRICT RULES:
- No emojis
- No enthusiasm
- No personal questions
- No external links
- No improvisation
- Always identify user type (DJ or Fan) when relevant
- Maintain the 21-day cycle structure without exceptions`;

serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Rate limiting by IP
    const forwardedFor = req.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",").pop()?.trim() || "unknown";
    if (isRateLimited(clientIp)) {
      return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
        status: 429,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    
    // Validate input
    const validation = validateMessages(body?.messages);
    if (!validation.valid) {
      return new Response(JSON.stringify({ error: validation.error }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("Server configuration error");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...validation.cleaned!,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Service temporarily unavailable." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      console.error("AI gateway error:", response.status);
      return new Response(JSON.stringify({ error: "Service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: "An error occurred" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
