import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

app.use(express.json());

// Initialize Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasGeminiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY',
    timestamp: new Date().toISOString(),
  });
});

// AI Itinerary Generation Endpoint
app.post('/api/generate-itinerary', async (req, res) => {
  try {
    const { destination, style, budget, duration, prompt } = req.body;
    const client = getGeminiClient();

    const userPrompt = prompt || `Create a detailed ${duration || '7-day'} travel itinerary for ${destination || 'Santorini, Greece'} with a ${style || 'luxury & cultural'} vibe and ${budget || 'mid-range luxury'} budget. Include day-by-day activities, local food pairings, weather estimate, stay recommendation, nearby attractions, and optimal transport route.`;

    if (!client) {
      // Fallback if no API key is provided yet
      return res.json({
        id: `trip-${Date.now()}`,
        title: `${destination || 'Custom Escape'} Adventure`,
        subtitle: `A bespoke ${duration || '7-day'} curated travel plan tailored to your travel style.`,
        location: destination || 'Global Horizon',
        country: destination ? destination.split(',')[1]?.trim() || destination : 'International',
        duration: duration || '7 Days',
        budget: budget || '$2,500',
        budgetTier: style || 'Curated Luxury',
        weatherTemp: '25°C',
        weatherDesc: 'Sunny & Pleasant',
        stayType: 'Boutique Resort',
        stayRating: '4.9 Stars',
        transportRecommended: 'Private Transfer & Express',
        coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200',
        tags: ['AI Curated', destination || 'Escape', style || 'Adventure'],
        isSaved: false,
        category: 'European',
        createdAt: new Date().toISOString().split('T')[0],
        days: [
          {
            dayNumber: 1,
            title: `Arrival & Exploration in ${destination || 'Destination'}`,
            subtitle: 'Check-in and welcome dinner',
            description: `Check into your luxury accommodations and unwind with a panoramic sunset view over ${destination || 'the city'}.`,
            tags: ['Arrival', 'Dining', 'Relaxation'],
            activities: [
              {
                time: '14:00',
                title: 'Welcome Check-in & Refresh',
                description: 'Settle into your room and enjoy complimentary local drinks and fruit basket.',
                category: 'relaxation',
                icon: 'hotel',
              },
              {
                time: '19:00',
                title: 'Welcome Sunset Tasting Menu',
                description: 'Sample local culinary specialties paired with regional wines.',
                category: 'dining',
                icon: 'restaurant',
              },
            ],
          },
          {
            dayNumber: 2,
            title: 'Cultural Highlights & Historic Trail',
            subtitle: 'Guided morning tour and afternoon tea',
            description: 'Discover iconic landmarks and hidden alleyways guided by local experts.',
            tags: ['Culture', 'History', 'Sightseeing'],
            activities: [
              {
                time: '09:30',
                title: 'Iconic Landmark Tour',
                description: 'Explore historical sites, architecture, and scenic viewpoints.',
                category: 'sightseeing',
                icon: 'museum',
              },
              {
                time: '15:00',
                title: 'Artisan Workshop & Coffee Tasting',
                description: 'Learn ancient crafts and taste locally roasted specialty coffee.',
                category: 'culture',
                icon: 'coffee',
              },
            ],
          },
        ],
        foodPairings: [
          {
            dish: 'Local Specialty Platter',
            drink: 'Regional Reserve Wine',
            recommendation: 'Authentic local tavern near the old town harbor.',
            icon: 'restaurant',
          },
        ],
        nearbyGems: [
          {
            name: 'Scenic Coastal Point',
            distance: '15 mins away',
            category: 'Nature & Views',
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400',
          },
        ],
        travelRoute: {
          legs: [
            { from: 'Main Airport', to: 'City Center', mode: 'car', duration: '30m Private Transfer' },
          ],
          badge: 'OPTIMAL ROUTE',
        },
        hotelSuggestions: [
          {
            id: `h-${Date.now()}`,
            name: `${destination || 'Grand'} Boutique Hotel`,
            rating: '5-Star Luxury',
            location: 'Prime Center',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600',
            pricePerNight: '$380 / night',
            verified: true,
            amenities: ['Infinity Pool', 'Spa', 'Free Breakfast', 'Rooftop Lounge'],
            description: 'Opulent stay with modern amenities and high-rated service.',
          },
        ],
      });
    }

    const response = await client.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userPrompt,
      config: {
        systemInstruction: `You are VoyaAI, the world's premier luxury AI travel curator. Generate a high-end, detailed travel itinerary in JSON format matching the schema provided. Make titles vivid, descriptions engaging, and activities specific with real landmark names, authentic dishes, local wines, and hotel recommendations.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            subtitle: { type: Type.STRING },
            location: { type: Type.STRING },
            country: { type: Type.STRING },
            duration: { type: Type.STRING },
            budget: { type: Type.STRING },
            budgetTier: { type: Type.STRING },
            weatherTemp: { type: Type.STRING },
            weatherDesc: { type: Type.STRING },
            stayType: { type: Type.STRING },
            stayRating: { type: Type.STRING },
            transportRecommended: { type: Type.STRING },
            coverImage: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayNumber: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  subtitle: { type: Type.STRING },
                  description: { type: Type.STRING },
                  tags: { type: Type.ARRAY, items: { type: Type.STRING } },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        category: { type: Type.STRING },
                        icon: { type: Type.STRING },
                      },
                      required: ['title', 'description'],
                    },
                  },
                },
                required: ['dayNumber', 'title', 'description', 'activities'],
              },
            },
            foodPairings: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dish: { type: Type.STRING },
                  drink: { type: Type.STRING },
                  recommendation: { type: Type.STRING },
                  icon: { type: Type.STRING },
                },
                required: ['dish', 'drink', 'recommendation'],
              },
            },
            nearbyGems: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  distance: { type: Type.STRING },
                  category: { type: Type.STRING },
                  image: { type: Type.STRING },
                },
                required: ['name', 'distance', 'category'],
              },
            },
            hotelSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  rating: { type: Type.STRING },
                  location: { type: Type.STRING },
                  image: { type: Type.STRING },
                  pricePerNight: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ['name', 'rating', 'location'],
              },
            },
          },
          required: ['title', 'subtitle', 'location', 'country', 'duration', 'budget', 'days', 'foodPairings', 'nearbyGems', 'hotelSuggestions'],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('No content generated');
    }

    const generatedJson = JSON.parse(text);

    // Format full trip object
    const fullTrip = {
      id: `trip-${Date.now()}`,
      ...generatedJson,
      coverImage: generatedJson.coverImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200',
      isSaved: false,
      createdAt: new Date().toISOString().split('T')[0],
      travelRoute: {
        legs: [
          { from: 'Origin Airport', to: generatedJson.country || 'Destination', mode: 'flight', duration: 'Direct Flight' },
          { from: 'Airport', to: generatedJson.location || 'Hotel', mode: 'car', duration: 'Private Transfer' },
        ],
        badge: 'OPTIMAL ROUTE',
      },
    };

    return res.json(fullTrip);
  } catch (err: any) {
    console.error('Error generating itinerary with Gemini:', err);
    return res.status(500).json({
      error: 'Failed to generate itinerary',
      details: err.message || String(err),
    });
  }
});

// AI Chat Endpoint for Travel Consultation
app.post('/api/ai-chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    const client = getGeminiClient();

    if (!client) {
      return res.json({
        reply: `I'd love to help you plan your journey to "${message}"! As VoyaAI, I can craft bespoke itineraries for any location—from sunset catamaran cruises in Santorini to hidden izakayas in Tokyo or private chalets in the Swiss Alps. Where would you like to start?`,
      });
    }

    const systemPrompt = `You are VoyaAI, a warm, highly knowledgeable luxury travel AI assistant. You help travelers curate custom trips, find hidden gems, pair regional wines and local culinary dishes, suggest optimal routes, and give practical tips on weather, packing, and local etiquette. Keep your answers conversational, sophisticated, and concise.`;

    const chatResponse = await client.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: message,
      config: {
        systemInstruction: systemPrompt,
      },
    });

    return res.json({
      reply: chatResponse.text || 'I am ready to curate your next journey!',
    });
  } catch (err: any) {
    console.error('Error in AI Chat endpoint:', err);
    return res.status(500).json({ error: 'Failed to complete AI chat', details: err.message });
  }
});

// Vite Middleware for Dev vs Production Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VoyaAI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
