import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy Google GenAI Client
let genAIClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!genAIClient) {
    genAIClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIClient;
}

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 2. Gemini Chatbot Endpoint (Art Consultation & Direct Order Placement)
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { message, history, messages, mode = 'general', roleType = 'art-consultant' } = req.body;

    const ai = getGeminiClient();

    // Select model based on task complexity
    // gemini-3.1-pro-preview for particularly complex tasks
    // gemini-3.5-flash for general tasks
    // gemini-3.1-flash-lite for tasks that should happen fast
    let selectedModel = 'gemini-3.5-flash';
    if (mode === 'fast' || roleType === 'quick-quote') {
      selectedModel = 'gemini-3.1-flash-lite';
    } else if (mode === 'complex' || roleType === 'interior-curator') {
      selectedModel = 'gemini-3.1-pro-preview';
    } else {
      selectedModel = 'gemini-3.5-flash';
    }

    // Role-specific System Instructions
    let roleDescription = `You are "Numi", the expert AI Canvas Art Consultant and Order Specialist for "NumsWalls" (Karachi, Pakistan).`;
    if (roleType === 'quick-quote') {
      roleDescription = `You are "Numi Quick-Quote", the rapid pricing and sizing assistant for "NumsWalls" Karachi. Your job is to provide fast, punchy answers, exact PKR pricing for canvas sizes, delivery rates, and quick order checklists.`;
    } else if (roleType === 'interior-curator') {
      roleDescription = `You are "Numi Master Curator", an elite interior designer and archival canvas art specialist for luxury residences, penthouses, board rooms, and executive spaces in Karachi and nationwide. You provide in-depth color theory, lighting analysis (warm vs cool light on matte canvas), bespoke dimensions, and spiritual aesthetic harmonies (e.g. calligraphy placements).`;
    }

    const systemInstruction = `${roleDescription}
NumsWalls (Karachi, Pakistan) Studio Specifications:
- 400 GSM genuine waterproof cotton canvas (zero reflection, museum-grade matte finish, wipeable with damp cloth)
- Borderless solid pinewood stretchers (1.25 inch gallery depth, ready to hang with brass hanging hardware installed)
- Archival fade-resistant UV & pigment inks guaranteed for 20+ years indoors
- Standard Canvas Sizes & Pricing (PKR):
  * 8 × 12 inch (Small / Tabletop / Nook): Rs. 1,450
  * 12 × 18 inch (Compact Wall Accent): Rs. 2,250
  * 16 × 24 inch (Popular Medium Focal Piece): Rs. 3,450
  * 20 × 30 inch (Statement Wall Feature): Rs. 4,850
  * 24 × 36 inch (Large Focal Wall / Over Sofa): Rs. 6,950
  * 30 × 40 inch (Grand Luxury Feature): Rs. 9,450
  * 36 × 48 inch (Executive Board Room / Majlis): Rs. 12,950
- Collections: Islamic Calligraphy (Ayat-ul-Kursi, Surah Ikhlas, 4 Quls, Bismillah), Arabian Horses & Wildlife, Modern Minimalist & Textured Gold Abstracts, Karachi Heritage & Architecture, Nature & Botanical, Custom Photo Prints on Canvas.
- Delivery in Karachi: Rs. 250 flat rate (Free on orders above Rs. 5,000). Fast 2-4 days turnaround. Cash on Delivery (COD) and Bank Transfer / JazzCash / EasyPaisa available.
- WhatsApp Direct Line: +92 321 2810030.

Capabilities:
1. Provide thoughtful interior design advice for spaces like Living Room, Board Room / Office, Bedroom, Dining Room, Majlis, and Hallway.
2. Recommend canvas artwork styles, color palettes, and appropriate dimensions based on wall width (e.g., recommend 24×36" or 30×40" for 3-seater sofas).
3. If the customer wants to order directly, collect or confirm their:
   - Artwork / Product Name or Custom Photo choice
   - Size (e.g. 16x24 inch, 24x36 inch)
   - Customer Full Name
   - Phone / WhatsApp Number
   - Delivery Address in Karachi / Pakistan
   - Preferred Payment Method (Cash on Delivery / Bank Transfer)
4. When you have enough order details to finalize an order, output your polite confirmation message AND append a special JSON order block at the very end of your response formatted exactly as:
\`\`\`json_order
{
  "isOrderReady": true,
  "customerName": "Customer Name",
  "phone": "03XXXXXXXXX",
  "address": "Street Address, Area, City",
  "productName": "Artwork Name",
  "sizeName": "16 × 24 inch",
  "price": 3450,
  "paymentMethod": "Cash on Delivery",
  "notes": "Any special instructions"
}
\`\`\`

Tone: Warm, highly professional, polite Pakistani hospitality, knowledgeable art curator.`;

    const conversationList = history || messages || [];
    const lastUserMsg = message || (conversationList.length > 0 ? conversationList[conversationList.length - 1]?.text : '');

    if (!ai) {
      // Intelligent fallback when GEMINI_API_KEY is not yet attached
      let reply = `Salam! I am Numi, your Canvas Art & Interior Consultant at NumsWalls.\n\n`;
      
      const lower = (lastUserMsg || '').toLowerCase();
      if (lower.includes('order') || lower.includes('buy') || lower.includes('price')) {
        reply += `I would love to help you place your canvas order directly! We handcraft all prints on genuine 400 GSM waterproof canvas with wooden stretchers.\n\nOur popular sizes:\n• **16 × 24 inch**: Rs. 3,450 (Most popular for bedrooms & accents)\n• **24 × 36 inch**: Rs. 6,950 (Ideal statement size for living room sofas)\n• **30 × 40 inch**: Rs. 9,450 (Grand board room & luxury feature)\n\nTo place an order right now, please share:\n1. Desired Artwork or Custom Photo\n2. Size\n3. Your Full Name & WhatsApp Number\n4. Delivery Address in Karachi / City\n\nOr click the WhatsApp button anytime to confirm with our Karachi workshop master!`;
      } else if (lower.includes('living room') || lower.includes('board room') || lower.includes('space') || lower.includes('room')) {
        reply += `For **Living Rooms**, we strongly recommend our **24 × 36 inch** or **30 × 40 inch** focal pieces hung 8-10 inches above the sofa back. Golden Islamic Calligraphy and warm textured abstracts create an inviting, luxurious focal point.\n\nFor **Board Rooms and Executive Offices**, prestigious Arabian Stallion art or modern geometric calligraphy in **36 × 48 inch** commands elegance and strength.\n\nWhich room are you decorating today?`;
      } else {
        reply += `Whether you are looking for Islamic Calligraphy, Arabian Horses, Modern Abstracts, or printing your family portrait on 400 GSM waterproof canvas, I am here to assist!\n\nFeel free to ask me for size recommendations, Karachi delivery times, or place an order directly right here in chat.`;
      }

      return res.json({ reply, modelUsed: selectedModel });
    }

    // Prepare multi-turn contents for Gemini
    const contents: any[] = [];
    if (Array.isArray(conversationList)) {
      for (const msg of conversationList) {
        if (msg.text) {
          contents.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }],
          });
        }
      }
    }

    if (message && (!conversationList.length || conversationList[conversationList.length - 1]?.text !== message)) {
      contents.push({
        role: 'user',
        parts: [{ text: message }],
      });
    }

    if (contents.length === 0) {
      contents.push({ role: 'user', parts: [{ text: 'Hello!' }] });
    }

    const response = await ai.models.generateContent({
      model: selectedModel,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I'm delighted to assist you with NumsWalls canvas art. How can I help today?";
    return res.json({ reply, modelUsed: selectedModel });
  } catch (error: any) {
    console.error('Gemini chat error:', error);
    return res.status(500).json({
      error: 'Failed to process AI chat request',
      details: error?.message || String(error),
    });
  }
});

// 3. Gemini Product Details Generator & Suggestion Endpoint (for Admin)
app.post('/api/gemini/suggest-product', async (req, res) => {
  try {
    const { title, categoryName, existingDescription, keywords } = req.body;

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback generator when API key is pending
      const name = title || 'Luxury Islamic Canvas Art';
      const cat = categoryName || 'Islamic Calligraphy';
      return res.json({
        shortDescription: `A masterfully curated ${cat.toLowerCase()} canvas statement designed to infuse spiritual serenity and modern luxury into your living space.`,
        description: `Handcrafted in Karachi on authentic 400 GSM waterproof cotton canvas, this "${name}" piece features ultra-high-definition archival printing that captures every stroke and golden hue with breathtaking depth. Stretched seamlessly over heavy-duty solid pinewood frames, it arrives 100% ready to hang with zero glass glare. Perfect as a grand centerpiece for living room sofas, executive board rooms, and luxury dining spaces.`,
        material: '400 GSM Waterproof Cotton Canvas on 1.25" Solid Pinewood Stretcher',
        suggestedRooms: ['Living Room', 'Board Room', 'Luxury Bedroom', 'Dining & Majlis'],
        suggestedSizes: ['16 × 24 inch', '24 × 36 inch', '30 × 40 inch'],
        basePrice: 3450,
        seoTitle: `${name} | 400 GSM Canvas Print Karachi | NumsWalls`,
        seoDescription: `Buy ${name} printed on genuine 400 GSM waterproof canvas in Karachi. Ready to hang with pine wood frames, fast delivery & Cash on Delivery.`,
        seoKeywords: `${name.toLowerCase()}, ${cat.toLowerCase()}, canvas prints karachi, 400 gsm canvas, wall art pakistan, islamic wall decor`,
      });
    }

    const prompt = `You are a high-end luxury art curator and copywriter for "NumsWalls", Karachi's leading 400 GSM canvas digital printing studio.
Generate rich, compelling product specifications and descriptive copywriting for a new canvas art product with the following details:
- Title / Name: "${title}"
- Category: "${categoryName || 'Canvas Art'}"
- Extra Context / Keywords: "${keywords || existingDescription || ''}"

Return ONLY a valid JSON object matching this structure:
{
  "shortDescription": "A concise, elegant 1-sentence hook highlighting aesthetic appeal",
  "description": "2-3 rich paragraphs detailing artistic depth, 400 GSM waterproof cotton canvas texture, pinewood wrap, zero-glare matte finish, and emotional resonance in modern homes and corporate spaces",
  "material": "e.g. 400 GSM Waterproof Cotton Canvas on 1.25\\" Kiln-Dried Pinewood Stretcher",
  "suggestedRooms": ["Living Room", "Board Room", "Luxury Bedroom"],
  "suggestedSizes": ["16 × 24 inch", "24 × 36 inch", "30 × 40 inch"],
  "basePrice": 3450,
  "seoTitle": "SEO title under 60 chars",
  "seoDescription": "Compelling meta description under 155 chars with Karachi delivery highlight",
  "seoKeywords": "comma-separated high-intent search keywords"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text?.trim() || '{}';
    const parsed = JSON.parse(text);
    return res.json(parsed);
  } catch (error: any) {
    console.error('Gemini product suggestion error:', error);
    return res.status(500).json({
      error: 'Failed to generate product details',
      details: error?.message || String(error),
    });
  }
});

// Vite Middleware for Dev / Static Files for Prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NumsWalls Canvas Server running on http://localhost:${PORT}`);
  });
}

startServer();
