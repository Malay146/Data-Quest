import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const geminiApiKey = Deno.env.get('GEMINI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const isStockRelatedQuery = (message: string): boolean => {
  const stockKeywords = [
    'stock', 'stocks', 'share', 'shares', 'trading', 'trade', 'invest', 'investment',
    'market', 'markets', 'portfolio', 'dividend', 'earnings', 'profit', 'loss',
    'bull', 'bear', 'bullish', 'bearish', 'buy', 'sell', 'price', 'value',
    'nasdaq', 'nyse', 'sp500', 's&p', 'dow', 'sector', 'ipo', 'etf',
    'finance', 'financial', 'economy', 'economic', 'revenue', 'growth',
    'analysis', 'forecast', 'sentiment', 'volatility', 'risk', 'return',
    'ticker', 'symbol', 'chart', 'technical', 'fundamental'
  ];
  
  const lowerMessage = message.toLowerCase();
  return stockKeywords.some(keyword => lowerMessage.includes(keyword));
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message } = await req.json();

    // Check if the query is stock/trading related
    if (!isStockRelatedQuery(message)) {
      return new Response(JSON.stringify({ 
        response: "I'm a specialized AI assistant focused on trading and stock market queries. Please ask me about stocks, trading, investments, market analysis, or financial topics." 
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log('Processing stock-related query:', message);

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `You are a knowledgeable AI trading and stock market assistant. You help users with stock information, trading strategies, market analysis, and investment advice. Always provide helpful, accurate information while reminding users to do their own research and consider consulting financial advisors for personalized advice.

User question: ${message}

Please provide a helpful response focused on trading and stock market topics.`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        }
      }),
    });

    if (!response.ok) {
      console.error('Gemini API error:', response.status, response.statusText);
      
      // Handle rate limiting gracefully
      if (response.status === 429) {
        return new Response(JSON.stringify({ 
          response: "I'm currently experiencing high demand and have hit my rate limits. This is likely due to the free tier restrictions of the Gemini API. Please try again in a few moments, or consider upgrading your Gemini API key to a paid tier for better availability." 
        }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('Gemini API response:', data);

    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text || 
      "I'm having trouble processing your request right now. Please try again.";

    return new Response(JSON.stringify({ response: generatedText }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in gemini-chat function:', error);
    return new Response(JSON.stringify({ 
      error: 'Failed to process your request. Please try again.' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});