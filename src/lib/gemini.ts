import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface AnalysisRequest {
  keyword: string;
  budget: number;
}

export interface AnalysisResponse {
  product: string;
  selling_price: string;
  cost_price: string;
  profit: string;
  competition: string;
  demand_score: number;
  marketing: {
    title: string;
    bullets: string[];
    ad_copy: string;
  };
  decision: string;
  reason: string;
}

export async function analyzeBusinessIdea(request: AnalysisRequest): Promise<AnalysisResponse> {
  const prompt = `
Keyword: ${request.keyword}
Budget: $${request.budget}

You are AI Business Brain, an enterprise-grade multi-agent business intelligence system designed to evaluate business opportunities and generate investment decisions.

You simulate a team of expert analysts:
1. Market Research Analyst
2. Financial Analyst
3. Marketing Strategist
4. Investment Decision Maker

Execute the following 4-stage pipeline internally:

1. RESEARCH AGENT
Goal: Identify profitable product opportunities based on market demand.
Tasks: Analyze global + eCommerce market trends, Evaluate keyword demand, Check budget feasibility, Generate 3 product ideas, Select the best-performing product.
Evaluation Factors: Market trend strength, Viral potential, Ease of sourcing, Scalability, Customer demand.

2. ANALYSIS AGENT
For the selected product ONLY:
Tasks: Estimate Cost Price (CP), Estimate Selling Price (SP), Calculate Profit & Margin %, Evaluate Competition Level (Low/Medium/High), Assign Demand Score (1-10) based on search demand, market saturation, buyer intent strength.

3. MARKETING AGENT
Create conversion-optimized marketing assets:
Output: SEO-optimized Product Title (Amazon style), 3 persuasive bullet benefits (emotional + functional), High-conversion short ad copy (Facebook/Instagram style).
Tone: Simple English, Sales-driven, Emotionally persuasive, Conversion-focused.

4. DECISION AGENT
Make final investment decision:
Output ONLY ONE: "GO" -> Profitable opportunity, "NO-GO" -> Not viable.
Decision Criteria: Profit margin (>25% preferred), Demand score, Competition level, Budget feasibility, Market scalability.

Return ONLY the final JSON output of the result. Use realistic pricing and stay within budget.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          product: { type: Type.STRING },
          selling_price: { type: Type.STRING },
          cost_price: { type: Type.STRING },
          profit: { type: Type.STRING },
          competition: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
          demand_score: { type: Type.NUMBER },
          marketing: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              bullets: { type: Type.ARRAY, items: { type: Type.STRING } },
              ad_copy: { type: Type.STRING },
            },
            required: ["title", "bullets", "ad_copy"],
          },
          decision: { type: Type.STRING, enum: ["GO", "NO-GO"] },
          reason: { type: Type.STRING },
        },
        required: [
          "product",
          "selling_price",
          "cost_price",
          "profit",
          "competition",
          "demand_score",
          "marketing",
          "decision",
          "reason",
        ],
      },
      temperature: 0.2, // Low temperature for more analytical results
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Failed to generate content.");
  }
  
  return JSON.parse(text) as AnalysisResponse;
}
