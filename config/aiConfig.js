import { config } from "dotenv";
config();
import { GoogleGenAI } from "@google/genai";

export const ai = new GoogleGenAI({
  apiKey: process.env.AI_API_KEY,
});
