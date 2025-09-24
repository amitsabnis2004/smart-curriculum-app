import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    let service: 'huggingface' | 'openai' | 'template' = 'template';
    
    if (process.env.HUGGINGFACE_API_KEY) {
      service = 'huggingface';
    } else if (process.env.OPENAI_API_KEY) {
      service = 'openai';
    }

    return Response.json({ 
      service,
      available: {
        huggingface: !!process.env.HUGGINGFACE_API_KEY,
        openai: !!process.env.OPENAI_API_KEY,
        template: true
      }
    });
  } catch (error) {
    console.error('Error checking AI service status:', error);
    return Response.json({ 
      service: 'template',
      available: {
        huggingface: false,
        openai: false,
        template: true
      }
    });
  }
}