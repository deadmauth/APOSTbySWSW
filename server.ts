import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API endpoint for generating captions
app.post("/api/generate", async (req, res) => {
  const { 
    title, 
    category, 
    details, 
    tone, 
    persona, 
    gender, 
    style, 
    length,
    antiAi
  } = req.body;

  if (!title || !details) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const prompt = `
      คุณคือผู้เชี่ยวชาญด้านการตลาดและคอนเทนต์ครีเอเตอร์มืออาชีพจาก SwSw Visuals Co
      บทบาท: สร้าง Caption ที่เป็นธรรมชาติ ${antiAi ? 'เหมือนคนเขียน 100% (Humanized AI)' : 'เน้นจุดขายที่ชัดเจน'}

      ข้อมูลอินพุต:
      - หัวข้อ/ชื่อ: ${title}
      - หมวดหมู่: ${category}
      - รายละเอียด: ${details}
      - มุมมอง (POV): ${persona === 'first' ? 'บุคคลที่ 1 (เราเล่าเอง)' : 'บุคคลที่ 3 (คนอื่นเล่า/แนะนำ)'}
      - เพศ/สรรพนาม: ${gender === 'male' ? 'ชาย (ครับ/ผม)' : gender === 'female' ? 'หญิง (ค่ะ/คะ/ฉัน)' : 'กลาง (พวกเรา/ไม่มีหางเสียง)'}
      - โทนเสียง: ${tone}
      - รูปแบบการนำเสนอ: ${style === 'structured' ? 'สรุปเป็นหัวข้อ (Structured)' : 'เล่าเรื่อง (Storytelling)'}
      - ระดับความยาว: ${length}

      ${antiAi ? `ข้อกำหนดสำคัญ (Anti-AI Tone):
      1. ห้ามใช้คำประดิษฐ์ที่ดูเป็น AI เกินไป เช่น "ดื่มด่ำ", "รังสรรค์", "ตอบโจทย์", "ท่ามกลาง", "มาพร้อมกับ", "สัมผัสประสบการณ์", "พบกับการผสมผสาน", "โดดเด่นด้วย"
      2. ใช้ภาษาที่เป็นกันเอง ทันสมัย และลื่นไหลเหมือนคุยกับเพื่อน
      3. หากเลือกโทน "ศัพท์ GenZ อัปเดต 2026" ให้ใช้คำเช่น โฮ่ง, ฉ่ำ, จึ้ง, นอยด์ อ่อม อย่างเป็นธรรมชาติ
      4. หากเลือก "ภาษาลู" ให้มีการแทรกคำภาษาลูในจุดที่เหมาะสมสำหรับสายไวรัล
      5. สรรพนามและหางเสียงต้องตรงตามที่กำหนดอย่างเคร่งครัด` : `แนวทางในการเขียน:
      1. เน้นการใช้คำที่น่าสนใจและดึงดูดกลุ่มเป้าหมาย
      2. เน้นจุดเด่นที่เป็นประโยชน์ต่อลูกค้าโดยตรง
      3. สรรพนามและหางเสียงต้องตรงตามที่กำหนดอย่างเคร่งครัด`}

      ให้สร้าง Caption แยกตามแพลตฟอร์มดังนี้:
      1. Facebook: เน้นเล่าเรื่องครบถ้วน เหมือนสเตตัสเพื่อน มีการเว้นวรรคให้อ่านง่าย
      2. Instagram: เน้นความสวยงาม จัดวาง Score board หรือจุดเด่นด้วยอีโมจิ มี Hashtag ที่เกี่ยวข้อง
      3. TikTok: เน้นหัวข้อหยุดนิ้ว (Hook) สั้น กระชับ ทะเล้น และมี Hashtag ท็อปฮิต
      4. YouTube: เขียนเป็น Description สำหรับวิดีโอ มีโครงสร้างเนื้อหาและ Hashtag สำหรับ SEO

      กรุณาส่งกลับมาในรูปแบบ JSON ดังนี้:
      {
        "facebook": "...",
        "instagram": "...",
        "tiktok": "...",
        "youtube": "..."
      }
      หมายเหตุ: Caption ทั้งหมดต้องเป็นภาษาไทย
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate captions" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
