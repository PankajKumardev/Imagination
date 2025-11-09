import { NextRequest, NextResponse } from 'next/server';
import { generateImage, blobToBase64, calculateCost } from '@/lib/cloudflare';
import type { GenerateRequest, GenerateResponse } from '@/types';

export async function POST(
  request: NextRequest
): Promise<NextResponse<GenerateResponse>> {
  try {
    const body: GenerateRequest = await request.json();

    // Validate input
    if (!body.model || !body.prompt) {
      return NextResponse.json(
        {
          success: false,
          error: 'Model and prompt are required',
        },
        { status: 400 }
      );
    }

    if (body.prompt.length > 400) {
      return NextResponse.json(
        {
          success: false,
          error: 'Prompt must be 400 characters or less',
        },
        { status: 400 }
      );
    }

    // Enhance prompt for better quality
    const enhancedPrompt = `${body.prompt}, highly detailed, high resolution, professional quality, sharp focus, intricate details, photorealistic, masterpiece`;

    // Set defaults
    const steps = body.steps || 4;
    const width = body.width || 1024;
    const height = body.height || 1024;
    const guidance = body.guidance || 7.5;

    // Generate image
    const { imageData, generationTime, contentType, isBase64 } =
      await generateImage(body.model, {
        prompt: enhancedPrompt,
        num_steps: steps,
        width,
        height,
        guidance,
        seed: body.seed,
      });

    console.log('Image data length:', imageData.length);
    console.log('Content type from response:', contentType);
    console.log('Is base64:', isBase64);
    console.log('Image data starts with:', imageData.substring(0, 50));

    // Image data is already base64
    const base64Image = imageData;

    const cost = calculateCost(body.model);
    const dimensions = `${width}x${height}`;

    return NextResponse.json({
      success: true,
      image: base64Image,
      contentType,
      metadata: {
        model: body.model,
        generationTime,
        cost,
        dimensions,
      },
    });
  } catch (error) {
    console.error('Generation error:', error);

    const errorMessage =
      error instanceof Error ? error.message : 'An unexpected error occurred';

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}
