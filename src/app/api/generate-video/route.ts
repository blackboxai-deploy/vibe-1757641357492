import { NextRequest, NextResponse } from 'next/server';
import type { VideoGenerationRequest, VideoGenerationResponse } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: VideoGenerationRequest = await request.json();
    const { prompt, duration = 5, aspectRatio = '16:9', style = 'cinematic' } = body;

    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json({ 
        success: false, 
        error: 'Prompt is required' 
      }, { status: 400 });
    }

    // Enhanced prompt for better video generation
    const enhancedPrompt = `Create a high-quality ${duration}-second video in ${aspectRatio} aspect ratio with ${style} style: ${prompt}. Ensure smooth motion, professional cinematography, and excellent visual quality.`;

    // Make request to custom AI endpoint
    const response = await fetch('https://oi-server.onrender.com/chat/completions', {
      method: 'POST',
      headers: {
        'customerId': 'cus_T1nHRJklSh8CE9',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer xxx',
      },
      body: JSON.stringify({
        model: 'replicate/google/veo-3',
        messages: [
          {
            role: 'user',
            content: enhancedPrompt
          }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI API Error:', response.status, errorText);
      return NextResponse.json({
        success: false,
        error: `Video generation failed: ${response.status} ${response.statusText}`
      }, { status: response.status });
    }

    const contentType = response.headers.get('content-type') || '';
    
    if (contentType.includes('application/json')) {
      // JSON response - likely an error or status update
      const data = await response.json();
      return NextResponse.json({
        success: false,
        error: data.error || 'Video generation failed',
        message: data.message
      }, { status: 500 });
    } else {
      // Binary response - video file
      const videoBuffer = await response.arrayBuffer();
      const videoBlob = new Blob([videoBuffer], { type: 'video/mp4' });
      
      // Convert to base64 for response
      const buffer = Buffer.from(videoBuffer);
      const base64Video = buffer.toString('base64');
      const videoDataUrl = `data:video/mp4;base64,${base64Video}`;

      return NextResponse.json({
        success: true,
        videoUrl: videoDataUrl,
        status: 'completed',
        message: 'Video generated successfully!'
      });
    }

  } catch (error) {
    console.error('Video generation error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'AI Video Generation API',
    status: 'active',
    model: 'replicate/google/veo-3',
    supportedFormats: ['mp4'],
    maxDuration: 30
  });
}