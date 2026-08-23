import { ENV } from "../config/env.js";
import { logger } from "../utils/logger.js";
import { getSystemPrompt } from "../prompts/system.prompt.js";

/**
 * Strips markdown code fences from AI response (in case the model wraps JSON in ```json).
 */
function cleanJSON(raw) {
  return raw
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
}

/**
 * Parse AI response to JSON — with fallback on parse errors.
 */
function parseAIResponse(raw, fallback) {
  try {
    return JSON.parse(cleanJSON(raw));
  } catch {
    logger.warn("AI response was not valid JSON — returning fallback.");
    return fallback;
  }
}

/**
 * Core AI service — central orchestration layer (OpenRouter / OpenAI-compatible).
 *
 * @param {object} params
 * @param {string} params.prompt            - The user prompt or constructed task prompt
 * @param {string} [params.language]        - "hi" | "en"
 * @param {string} [params.systemPrompt]    - Override the default system prompt
 * @param {Array}  [params.conversationHistory] - [{role, content}] for multi-turn chat
 * @param {object} [params.fallback]        - Fallback object if AI is unavailable or fails
 * @returns {Promise<object>}
 */
export async function callAI({ prompt, language = "hi", systemPrompt, conversationHistory = [], fallback = null }) {
  if (!ENV.AI_API_KEY) {
    logger.warn("AI_API_KEY not configured — returning fallback mock response.");
    return fallback || getMockResponse(language);
  }

  try {
    const baseUrl = ENV.AI_BASE_URL.replace(/\/$/, "");
    const url = `${baseUrl}/chat/completions`;

    // Build messages array: system prompt + conversation history + current user prompt
    const historyMessages = conversationHistory
      .filter((m) => m.role && m.content)
      .map((m) => ({
        role: m.role === "model" ? "assistant" : m.role, // normalise Gemini-style "model" → "assistant"
        content: m.content,
      }));

    const messages = [
      {
        role: "system",
        content: systemPrompt || getSystemPrompt(language),
      },
      ...historyMessages,
      {
        role: "user",
        content: prompt,
      },
    ];

    const body = {
      model: ENV.AI_MODEL,
      messages,
      temperature: 0.2,
    };

    logger.debug(`OpenRouter → ${url} | model=${ENV.AI_MODEL} | messages=${messages.length}`);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${ENV.AI_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": ENV.FRONTEND_URL || "https://nyaysarthi.app",
        "X-Title": "NyaySarthi",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      logger.error(`OpenRouter HTTP ${response.status}: ${errorText}`);

      if (response.status === 401 || response.status === 403) {
        throw new Error("AI_KEY_INVALID");
      }
      if (response.status === 429) {
        throw new Error("AI_QUOTA_EXCEEDED");
      }
      throw new Error(`OpenRouter error ${response.status}: ${errorText}`);
    }

    const json = await response.json();
    const raw = json?.choices?.[0]?.message?.content ?? "";

    logger.debug(`AI raw response length: ${raw.length} chars`);
    return parseAIResponse(raw, fallback || getMockResponse(language));

  } catch (err) {
    // Re-throw typed errors so controllers can handle them specifically
    if (err.message === "AI_KEY_INVALID" || err.message === "AI_QUOTA_EXCEEDED") {
      throw err;
    }

    logger.error(`AI call failed: ${err.message}`);
    return fallback || getMockResponse(language);
  }
}

/**
 * Mock response returned when AI is unavailable — keeps the demo alive.
 */
function getMockResponse(language) {
  const isHindi = language === "hi";
  return {
    intent: "general_civic_inquiry",
    category: "general_civic",
    language,
    summary: isHindi
      ? "आपकी समस्या प्राप्त हुई। सही मार्गदर्शन के लिए AI सेवा से कनेक्ट हो रहे हैं।"
      : "Your query has been received. Connecting to AI guidance service.",
    urgency: "normal",
    authority: {
      name: isHindi ? "संबंधित विभाग" : "Relevant Government Department",
      department: isHindi ? "नागरिक सेवाएं" : "Civic Services",
      reason: isHindi ? "आपकी समस्या की प्रकृति के आधार पर" : "Based on the nature of your issue",
      whatTheyHandle: isHindi ? "नागरिक शिकायतें और जन-समस्याएं" : "Citizen grievances and civic issues",
      nextAction: isHindi ? "CPGRAMS पोर्टल पर शिकायत दर्ज करें: pgportal.gov.in" : "File a complaint on CPGRAMS portal: pgportal.gov.in",
      officialSource: "pgportal.gov.in",
    },
    questions: isHindi
      ? ["आप किस राज्य में हैं?", "समस्या कब से है?", "क्या आपने पहले कहीं शिकायत की है?"]
      : ["Which state are you in?", "How long has this issue persisted?", "Have you already filed a complaint anywhere?"],
    actionPlan: isHindi
      ? ["CPGRAMS पोर्टल (pgportal.gov.in) पर शिकायत दर्ज करें", "शिकायत संख्या नोट करें", "30 दिनों में जवाब न मिले तो अनुस्मारक भेजें"]
      : ["File complaint on CPGRAMS portal (pgportal.gov.in)", "Note your complaint reference number", "Send reminder if no response in 30 days"],
    documents: isHindi
      ? ["आधार कार्ड / पहचान प्रमाण", "समस्या से संबंधित दस्तावेज़"]
      : ["Aadhaar card / Identity proof", "Documents related to your issue"],
    sources: [{ name: "CPGRAMS", reference: "Government of India grievance portal", note: isHindi ? "केंद्र सरकार की शिकायत प्रणाली" : "Central government grievance system" }],
    disclaimer: isHindi
      ? "यह AI-आधारित मार्गदर्शन है, कानूनी सलाह नहीं।"
      : "This is AI-powered guidance, not legal advice.",
    nextStep: isHindi
      ? "pgportal.gov.in पर जाएं और अपनी शिकायत दर्ज करें।"
      : "Visit pgportal.gov.in and file your complaint.",
  };
}
