import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config({ path: "./.env", quiet: true });

// ✅ DEFINE CLIENT (you missed this)
const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const summarizeText = async (text, buildPrompt) => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("Missing GROQ_API_KEY");
  }

  let attempts = 0;
  const maxRetries = 2;

  while (attempts <= maxRetries) {
    try {
      const response = await client.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "user", content: buildPrompt(text) }
        ],
        temperature: 0.2,
      });

      const content = response.choices[0]?.message?.content;

      return JSON.parse(content);

    } catch (err) {
      attempts++;

      if (attempts > maxRetries) {
        throw new Error("Failed after retries: " + err.message);
      }
    }
  }
};