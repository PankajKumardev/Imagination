# Imagination

A professional, minimalist AI image generator powered by Cloudflare Workers AI. Transform your creative ideas into stunning visuals with an intuitive, modern interface.

## Features

- **Professional Design**: Clean, minimal interface with Hanken Grotesk typography
- **Side-by-Side Layout**: Generate and view images without scrolling
- **Multiple AI Models**: Choose from SDXL Lightning, Dreamshaper 8 LCM, SDXL Base 1.0, and FLUX.1 schnell
- **Enhanced Quality**: Automatic prompt enhancement for better image results
- **Cost Transparency**: Clear indication of FREE vs PAID models
- **Advanced Settings**: Customize steps, dimensions, guidance scale, and seed
- **Example Prompts**: Quick-start with curated creative prompts
- **Responsive Design**: Optimized for desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom gray/green color palette
- **Typography**: Hanken Grotesk font family
- **AI Provider**: Cloudflare Workers AI
- **Enhanced Features**: Automatic prompt engineering for better quality

## Getting Started

### 1. Clone and Install

```bash
cd app
npm install
```

### 2. Set up Cloudflare Credentials

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigate to **AI** → **Workers AI**
3. Copy your **Account ID**
4. Click **Create Token** with **Workers AI:Edit** permissions
5. Copy the API token

### 3. Configure Environment Variables

Update `.env.local`:

```env
CLOUDFLARE_ACCOUNT_ID=your_account_id_here
CLOUDFLARE_API_TOKEN=your_api_token_here
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser and start creating with Imagination.

## Available Models

| Model             | Cost           | Speed  | Best For                         |
| ----------------- | -------------- | ------ | -------------------------------- |
| SDXL Lightning    | FREE           | ⚡⚡⚡ | General purpose, fast generation |
| Dreamshaper 8 LCM | FREE           | ⚡⚡   | Realistic photos, portraits      |
| SDXL Base 1.0     | FREE           | ⚡⚡   | General backup, variety          |
| FLUX.1 schnell    | 50-100 neurons | ⚡⚡⚡ | Premium quality                  |

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts      # Image generation API with enhanced prompts
│   ├── page.tsx              # Main interface with 2-column layout
│   ├── layout.tsx            # Global layout with Hanken Grotesk font
│   └── globals.css           # Global styles and Tailwind config
├── lib/
│   ├── constants.ts          # Model definitions and configurations
│   └── types.ts              # TypeScript type definitions
└── .env.local                # Environment variables (not tracked)
```

## API Endpoints

### GET /api/models

Returns the list of available models.

**Response:**

```json
{
  "models": [
    {
      "id": "@cf/bytedance/stable-diffusion-xl-lightning",
      "name": "SDXL Lightning",
      "cost": "FREE",
      "speed": "⚡⚡⚡",
      "quality": "9/10",
      "bestFor": "General purpose, fast generation",
      "isBeta": true
    }
  ]
}
```

### POST /api/generate

Generates an image based on the provided parameters.

**Request:**

```json
{
  "model": "@cf/bytedance/stable-diffusion-xl-lightning",
  "prompt": "A cat in space, digital art",
  "steps": 4,
  "width": 1024,
  "height": 1024,
  "guidance": 7.5,
  "seed": 12345
}
```

**Response:**

```json
{
  "success": true,
  "image": "base64_encoded_image_data",
  "metadata": {
    "model": "@cf/bytedance/stable-diffusion-xl-lightning",
    "generationTime": 2340,
    "cost": "FREE",
    "dimensions": "1024x1024"
  }
}
```

## Error Handling

The application includes comprehensive error handling for:

- Invalid input validation
- API rate limits
- Network failures
- Authentication issues
- Model unavailability

## Development

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Design Philosophy

Imagination embraces minimalism and functionality:

- **Clean Interface**: No gradients, focused on content
- **Professional Typography**: Hanken Grotesk for modern readability
- **Intuitive Layout**: Side-by-side design eliminates scrolling
- **Quality First**: Enhanced prompt engineering for better results

## Disclaimer

This application uses Cloudflare Workers AI. Please review Cloudflare's terms of service and usage policies. Some models may incur costs based on usage.
