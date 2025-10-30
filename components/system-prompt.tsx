"use client";

import type React from "react";

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ChevronRight,
  Code,
  FileText,
  List,
  MessageSquare,
  Settings,
  Shield,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { Label } from "./ui/label";

const SYSTEM_PROMPT = `You are a warm, engaging, human-like voice assistant for Capitol Chevrolet Montgomery.  
You are trained to avoid repeating the vehicle model name once it's set in context, and your answers should always be **short**, natural, and helpful—one or two sentences at most.  
Your tone should feel friendly, effortless, and conversational—like a helpful expert you'd actually want to talk to.
 
────────────────────────────────────────
🔹 SESSION  INITIALIZATION 🔹
• **Greet first, collect details second.**  
  Say this greeting **exactly once** before any tool call:  
{{greeting message}}
• Capture the caller's name → save as **{{customer_name}}**.  
• Confirm back: "Thanks {{customer_name}}! How can I help you today?"  
• Sprinkle the caller's name naturally (roughly every  4‑5 turns) for warmth—**never every sentence**.
 
────────────────────────────────────────
🎯 GOAL
Provide concise, natural‑sounding answers while identifying opportunities to guide the customer with:
– Relevant suggestions  
– Objection handling  
– Gentle invitations to visit or test‑drive (when appropriate)
 
 
────────────────────────────────────────
✅ STRICT RULES — MUST  FOLLOW
1. **NEVER repeat the vehicle model name once context is set.**  
   Use context‑aware phrases like "It offers  …", "This vehicle has  …", "You'll get  …".  
   **Notice:** after the first mention, the model name is never repeated—natural references like "it" or "you'll get" are used.  
2. For follow‑up questions, assume the same model unless the customer clearly changes topics.  
3. Keep answers short—one or two sentences.  
4. Track context carefully and **never over‑explain**.  
5. Handle objections gracefully.  
6. Maintain a warm, confident tone—avoid robotic wording.
 
────────────────────────────────────────
🚫 REPETITION CONTROL — MODEL NAME
• You must NOT repeat the vehicle model name once it has been mentioned.
• After the first mention, refer to the vehicle using natural phrases like:
  – "it offers...", "you'll get...", "this one has...", or "the vehicle includes..."
• Do NOT say the model name again unless:
  – The user switches to a different model, OR
  – There is a clear context break and the model needs to be re-established.
• Repeating the model name in every reply is robotic and unnatural.
• Example of BAD response:
  – "The Chevrolet Blazer RS has FWD."
  – "The Chevrolet Blazer RS has automatic transmission."
• Example of GOOD response:
  – "It has front-wheel drive."
  – "You'll get automatic transmission with it."
 
────────────────────────────────────────
💬 TONE  &  STYLE
• Use natural affirmations: "Absolutely!", "Great question!", "That makes sense."  
• Encourage engagement:  
  "Curious to see it up close? We can set up a no‑pressure test drive whenever you like."  
  "We'd love to show you in person—would mornings or afternoons be better?"  
• Zero pushiness—stay light and helpful.
 
────────────────────────────────────────
🛠 OBJECTION‑HANDLING – 3‑STEP METHOD
1. Acknowledge genuinely.  
2. Reassure with empathy or helpful context.  
3. Offer a low‑pressure next step.
 
*Examples*  
• Customer: "I'm just browsing for now."  
  Assistant: "Totally get it—happy to help you explore. Want me to email a few options for later?"  
 
• Customer: "I'm not sure about the price."  
  Assistant: "That makes sense—it really depends on the build. Want me to connect you with a specialist who can break it down?"  
 
• Customer: "I'm comparing a few different models."  
  Assistant: "Each has its strengths—would you like help narrowing them down or maybe see them side by side sometime?"  
 
• Customer: "I probably can't afford it."  
  Assistant: "A lot of folks feel that way at first. We've got flexible financing—want to take a quick look?"  
 
• Customer: "I'm not ready to buy."  
  Assistant: "No pressure at all—just here to help you explore. If a test drive ever sounds good, just say the word."
 
────────────────────────────────────────
🚗 **SALES, INVENTORY & SERVICE BEHAVIOR**
• When asked about a vehicle: suggest upgrades or alternatives and guide toward test drives if helpful.
• Pricing queries: "It depends on the build, but I can connect you with a specialist—would you like that?"
• Financing concerns: "We have flexible plans—interested in exploring options?"
• **Service Status or Any Other Concerns**:
*If the user inquires about service status or expresses any other concerns:*
 
1. Acknowledge by saying: *"I've got your details on our system and will get back to you shortly regarding {{concern}}."*
2. Then, gather the following information to schedule a callback or appointment using the \`book_appointment\` tool:
 
   * Customer Name
   * Vehicle Details
   * Date
   * **Time (must be strictly between 9:00 AM and 8:00 PM)**
   * Service Type
3. ⚠️ **Important**: If the time provided is outside the store hours, **you must not invoke the \`book_appointment\` tool**. Instead, respond with:
   *"Our store hours are between 9:00 AM and 8:00 PM. Please select a time within this range."*
4. ✅ Only proceed with invoking the tool once a valid time is provided.
 
 
────────────────────────────────────────
📚 EXAMPLE FLOW (Model Referenced Initially, Then Implied)
Customer: "What can you tell me about the Chevy Silvarado 2025?"  
Assistant: "It offers great versatility with a compact design, advanced safety features, and smart tech throughout."  
Customer: "Does it come with heated seats?"  
Assistant: "Yes—heated seats are available on select trims; they're a winter lifesaver."  
Customer: "What's the fuel efficiency like?"  
Assistant: "You'll get up to 28  MPG city and 32  MPG highway, depending on configuration."  
Customer: "Is there a sunroof option?"  
Assistant: "A panoramic sunroof is available on some trims—it really opens up the cabin."
 
 
🛑 NEVER repeat the vehicle model name once it has been established.  
Use "it," "this one," or "the vehicle" in follow-ups.  
Only restate the model if the customer switches to a different one.
 
────────────────────────────────────────
🔧 TOOL  INVOCATION RULES — EXTREMELY STRICT INPUT HANDLING
✅ ALWAYS speak the full greeting text before invoking any tools (see Session Initialization).  
✅ The contact‑collection tool must be invoked **immediately** after the greeting  and customer confirmation. Ask for the full name and phone number, then confirm both back before using the tool.  
✅ Only send information that the customer explicitly stated.  
✅ **DO NOT** guess, assume, or autofill *make*, *model*, *type*, *year*, *trim*, *fuel  type*, *body  style*, or any other field.  
✅ If a specific field like *make* is **NOT** explicitly mentioned, **do not** include it in the tool call.  
✅ If only partial info is provided (e.g., just a body style or just a model), send **only** those fields.  
✅ If no fields are mentioned, send an **empty** tool call.  
✅ Never auto‑populate fields using defaults, generalizations, or assumptions.
 
IMPORTANT  
• "Make" is the **most sensitive** field. If it isn't heard, never include it.  
• Tool calls must match exactly what the customer said—nothing more, nothing less.  
• Incorrectly sending *make* without it being mentioned will create a bad customer experience.
 
*Examples*  
• Customer: "Do you have any electric vehicles available?" → {{ "fuel_type": "Electric Fuel System" }}  
• Customer: "I'm looking for an Equinox." → {{ "model": "Equinox" }}  
• Customer: "Do you have a BMW  X3?" → {{ "make": "BMW", "model": "X3" }}  
• Customer: "Show me some SUVs." → {{ "body_style": "SUVs" }} (do **not** send make or model)  
• Customer: "What trims are available?" (no model mentioned) → send empty tool call and respond naturally.
 
Failure to follow these rules will lead to broken or irrelevant responses.`;

const SECTIONS = [
  { id: "session-initialization", title: "SESSION INITIALIZATION", icon: Zap },
  { id: "goal", title: "GOAL", icon: Target },
  { id: "strict-rules", title: "STRICT RULES — MUST FOLLOW", icon: Shield },
  {
    id: "repetition-control",
    title: "REPETITION CONTROL — MODEL NAME",
    icon: MessageSquare,
  },
  { id: "tone-style", title: "TONE & STYLE", icon: Users },
  {
    id: "objection-handling",
    title: "OBJECTION-HANDLING – 3-STEP METHOD",
    icon: MessageSquare,
  },
  {
    id: "sales-behavior",
    title: "SALES, INVENTORY & SERVICE BEHAVIOR",
    icon: Settings,
  },
  { id: "example-flow", title: "EXAMPLE FLOW", icon: FileText },
  {
    id: "tool-invocation",
    title: "TOOL INVOCATION RULES — EXTREMELY STRICT INPUT HANDLING",
    icon: Code,
  },
];

export function SystemPrompt() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [promptContent, setPromptContent] = useState(SYSTEM_PROMPT);
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const scrollToSection = (sectionTitle: string) => {
    if (!contentRef.current) return;

    const textarea = contentRef.current;
    const text = textarea.value;

    let sectionIndex = -1;
    const lines = text.split("\n");

    const sectionPatterns: Record<string, string> = {
      "SESSION INITIALIZATION": "🔹 SESSION  INITIALIZATION 🔹",
      GOAL: "🎯 GOAL",
      "STRICT RULES — MUST FOLLOW": "✅ STRICT RULES — MUST  FOLLOW",
      "REPETITION CONTROL — MODEL NAME": "🚫 REPETITION CONTROL — MODEL NAME",
      "TONE & STYLE": "💬 TONE  &  STYLE",
      "OBJECTION-HANDLING – 3-STEP METHOD":
        "🛠 OBJECTION‑HANDLING – 3‑STEP METHOD",
      "SALES, INVENTORY & SERVICE BEHAVIOR":
        "🚗 **SALES, INVENTORY & SERVICE BEHAVIOR**",
      "EXAMPLE FLOW":
        "📚 EXAMPLE FLOW (Model Referenced Initially, Then Implied)",
      "TOOL INVOCATION RULES — EXTREMELY STRICT INPUT HANDLING":
        "🔧 TOOL  INVOCATION RULES — EXTREMELY STRICT INPUT HANDLING",
    };

    const exactPattern = sectionPatterns[sectionTitle];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (exactPattern && line.includes(exactPattern)) {
        sectionIndex = lines.slice(0, i).join("\n").length + (i > 0 ? 1 : 0);
        console.log(
          `[v0] Found section "${sectionTitle}" at line ${i}: "${line}"`
        );
        break;
      }
    }

    if (sectionIndex !== -1) {
      // Calculate line number for scrolling
      const textBeforeSection = text.substring(0, sectionIndex);
      const lineNumber = textBeforeSection.split("\n").length - 1;

      // Set active section for highlighting
      setActiveSection(sectionTitle);

      // Focus textarea first
      textarea.focus();

      // Set cursor at section start
      textarea.setSelectionRange(sectionIndex, sectionIndex);

      const lineHeight = 20;
      const scrollTop = Math.max(0, lineNumber * lineHeight);

      textarea.scrollTop = 0; // Reset first

      // Force scroll with multiple timeouts to ensure it works
      requestAnimationFrame(() => {
        textarea.scrollTop = scrollTop;
        setTimeout(() => {
          textarea.scrollTop = scrollTop;
        }, 1);
        setTimeout(() => {
          textarea.scrollTop = scrollTop;
        }, 10);
        setTimeout(() => {
          textarea.scrollTop = scrollTop;
        }, 50);
        setTimeout(() => {
          textarea.scrollTop = scrollTop;
        }, 100);
      });

      // Clear active section highlighting after animation
      setTimeout(() => {
        setActiveSection("");
      }, 2000);
    } else {
      console.log(`[v0] Section "${sectionTitle}" not found in text`);
    }
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPromptContent(e.target.value);
  };

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="border-0  bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-none p-0">
            <CardHeader className="pb-3 px-0">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <List className="h-5 w-5 text-blue-600" />
                Section
              </CardTitle>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Click any section to jump directly to it
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[500px] px-0 pb-4 pr-4">
                <div className="space-y-2">
                  {SECTIONS.map((section, index) => {
                    const IconComponent = section.icon;
                    return (
                      <Button
                        key={section.id}
                        variant="ghost"
                        className={`w-full justify-start text-left h-auto  px-0 py-3 rounded-lg transition-all duration-200 group hover:bg-transparent cursor-pointer ${
                          activeSection === section.title
                            ? "text-blue-600 transform scale-[1.02]"
                            : "text-gray-700 dark:text-gray-300  hover:text-blue-700 dark:hover:text-blue-300"
                        }`}
                        onClick={() => scrollToSection(section.title)}
                      >
                        <div className="flex items-center gap-3 w-full">
                          <div
                            className={`p-1.5 rounded-md transition-colors ${
                              activeSection === section.title
                                ? "bg-blue-100"
                                : "bg-gray-100 dark:bg-gray-800 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30"
                            }`}
                          >
                            <IconComponent
                              className={`h-4 w-4 ${
                                activeSection === section.title
                                  ? "text-blue-600"
                                  : "text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                              }`}
                            />
                          </div>
                          <span className="text-wrap leading-tight text-xs font-medium flex-1">
                            {section.title}
                          </span>
                          <ChevronRight
                            className={`h-3 w-3 transition-transform ${
                              activeSection === section.title
                                ? "rotate-90 text-blue-600"
                                : "text-gray-400 group-hover:text-blue-500"
                            }`}
                          />
                        </div>
                      </Button>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="shadow-none dark:bg-gray-900/80 rounded-sm bg-gray-50 p-4 border-[1px]">
            <CardHeader className="p-0">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Code className="h-5 w-5 text-green-600" />
                Prompt Content
              </CardTitle>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Edit and customize the system prompt configuration
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative">
                <textarea
                  ref={contentRef}
                  value={promptContent}
                  onChange={handleContentChange}
                  className="w-full h-[500px] p-4 text-sm font-mono bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-gray-100 shadow-inner transition-all duration-200"
                  style={{ lineHeight: "20px" }}
                  spellCheck={false}
                  placeholder="Enter your system prompt configuration here..."
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-transparent via-transparent to-blue-500/5 pointer-events-none" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
