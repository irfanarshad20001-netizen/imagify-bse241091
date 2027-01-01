const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
}

const json = (data, status = 200) => new Response(
    JSON.stringify(data),
    {
        status,
        headers: {
            ...corsHeaders,
            'Content-Type': 'application/json'
        }
    }
)

export default {
    async fetch(request, env) {
        if (request.method === 'OPTIONS') {
            return new Response(null, {
                status: 204,
                headers: corsHeaders
            })
        }

        const url = new URL(request.url)
        const auth = request.headers.get('Authorization')

        if (auth !== `Bearer ${env.API_KEY}`) {
            return json({ error: 'Unauthorized' }, 401)
        }

        if (request.method !== 'POST' || url.pathname !== '/') {
            return json({ error: 'Not allowed' }, 405)
        }

        try {
            const { prompt } = await request.json()

            if (!prompt?.trim()) {
                return json({ error: 'Prompt is required' }, 400)
            }

            const result = await env.AI.run(
                '@cf/black-forest-labs/flux-1-schnell',
                {
                    prompt: prompt.trim(),
                    steps: 4
                }
            )

            if (!result?.image) {
                return json({ error: 'Image generation failed' }, 502)
            }

            const binary = atob(result.image)
            const bytes = Uint8Array.from(
                binary,
                (character) => character.charCodeAt(0)
            )

            return new Response(bytes, {
                headers: {
                    ...corsHeaders,
                    'Content-Type': 'image/jpeg'
                }
            })
        } catch (error) {
            console.error('Cloudflare image generation error:', error)
            return json({
                error: 'Failed to generate image',
                details: error.message
            }, 500)
        }
    }
}
