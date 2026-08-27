import { useState } from "react";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");

  async function handleAskAI() {
    if (!question.trim()) {
      setResponse("Please enter your question.");
      return;
    }

    try {
      setResponse("Thinking...");

      const result = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `You are SafeYatra's travel safety assistant.

Give helpful, clear and practical travel-safety advice.
If the user asks about an emergency, tell them to contact
local emergency services when appropriate.

User question:
${question}`,
      });

      setResponse(result.text);
    } catch (error) {
      console.error("Gemini Error:", error);
      setResponse(
        error?.message || "Unable to get AI response. Please try again."
      );
    }
  }

  return (
    <div className="ai-page">
      <div className="ai-vehicle">🚌</div>
<div className="ai-car">🚕</div>

      <h1>AI Travel Safety Assistant</h1>

      <div className="ai-box">

        <p>Ask your travel safety question.</p>

        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAskAI();
            }
          }}
          placeholder="Ask something about travel safety..."
        />

        <button onClick={handleAskAI}>
          Ask AI
        </button>

        <div className="ai-response">
          {response || "Your AI response will appear here."}
        </div>

      </div>

    </div>
  );
}

export default AIAssistant;