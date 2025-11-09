// Cloudflare Workers AI API utilities

export interface CloudflareGenerateRequest {
  prompt: string;
  num_steps?: number;
  width?: number;
  height?: number;
  guidance?: number;
  seed?: number;
}

export async function generateImage(
  modelId: string,
  request: CloudflareGenerateRequest
): Promise<{
  imageData: string;
  generationTime: number;
  contentType: string;
  isBase64: boolean;
}> {
  // Handle Cloudflare models
  const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
  const CLOUDFLARE_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;

  if (!CLOUDFLARE_ACCOUNT_ID || !CLOUDFLARE_API_TOKEN) {
    throw new Error(
      'Missing Cloudflare credentials. Please set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN environment variables.'
    );
  }

  const startTime = Date.now();

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/ai/run/${modelId}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${CLOUDFLARE_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    }
  );

  console.log('Response status:', response.status);
  console.log('Response content-type:', response.headers.get('content-type'));

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `Cloudflare API error: ${response.status} ${response.statusText}. ${
        errorData.errors?.[0]?.message || 'Unknown error'
      }`
    );
  }

  const contentType = response.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    // JSON response format (used by some models like FLUX)
    const jsonData = await response.json();
    console.log('JSON response structure:', Object.keys(jsonData));
    console.log(
      'JSON result keys:',
      jsonData.result ? Object.keys(jsonData.result) : 'no result'
    );
    console.log(
      'Full JSON response:',
      JSON.stringify(jsonData).substring(0, 200)
    );

    if (jsonData.result && jsonData.result.image) {
      // Return base64 string directly from JSON
      const base64Data = jsonData.result.image;
      const generationTime = Date.now() - startTime;

      console.log('JSON image data length:', base64Data.length);
      console.log('JSON image data starts with:', base64Data.substring(0, 50));

      return {
        imageData: base64Data,
        generationTime,
        contentType: 'image/png',
        isBase64: true,
      };
    } else {
      throw new Error('Invalid JSON response format');
    }
  } else {
    // Binary image response (used by other models)
    const imageBlob = await response.blob();
    const generationTime = Date.now() - startTime;
    const finalContentType = contentType || imageBlob.type || 'image/png';

    console.log('Final blob size:', imageBlob.size, 'type:', imageBlob.type);
    console.log('Response content-type:', finalContentType);

    // Convert blob to base64 for consistency
    const base64Data = await blobToBase64(imageBlob);

    return {
      imageData: base64Data,
      generationTime,
      contentType: finalContentType,
      isBase64: true,
    };
  }
}

export async function blobToBase64(blob: Blob): Promise<string> {
  const arrayBuffer = await blob.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return buffer.toString('base64');
}

export function calculateCost(modelId: string): string {
  if (modelId.includes('flux-1-schnell')) {
    return '50-100 neurons';
  }
  return 'FREE';
}
