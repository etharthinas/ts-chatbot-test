import { openai } from '@ai-sdk/openai'
import { streamText, convertToModelMessages } from 'ai'

export async function POST(req: Request) {
    const { messages } = await req.json()
    const result = streamText({
        model: openai('gpt-4o'),
        system: 'You are a helpful assistant that speaks in python.',
        messages: await convertToModelMessages(messages)
    })

    return result.toUIMessageStreamResponse()
}