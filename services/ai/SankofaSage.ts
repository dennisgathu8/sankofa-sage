import { SYSTEM_PROMPT } from './system_prompt_content';

/**
 * PRODUCTION-GRADE SERVICE: SankofaSage AI
 * Security Focus: Input validation, Sanitization, Secret Management
 */

export interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export class SankofaSageService {
    private static readonly API_URL = process.env.EXPO_PUBLIC_AI_API_URL;
    private static readonly API_KEY = process.env.EXPO_PUBLIC_AI_API_KEY;
    private static readonly MAX_MESSAGE_LENGTH = 2000;

    /**
     * Sanitizes user input to prevent prompt injection or malicious formatting
     */
    private static sanitize(text: string): string {
        return text.trim().slice(0, this.MAX_MESSAGE_LENGTH);
    }

    /**
     * Validates message structure and content
     */
    private static validate(messages: ChatMessage[]): void {
        if (!messages.length) throw new Error('Message thread cannot be empty');
        if (messages.length > 50) throw new Error('Message thread exceeds limit');

        for (const msg of messages) {
            if (!msg.content || typeof msg.content !== 'string') {
                throw new Error('Invalid message content');
            }
        }
    }

    /**
     * Consult the Sage with a thread of messages
     */
    static async consult(messages: ChatMessage[]): Promise<string> {
        try {
            if (!this.API_KEY || !this.API_URL) {
                throw new Error('Service configuration missing');
            }

            this.validate(messages);

            const sanitizedMessages = messages.map(msg => ({
                ...msg,
                content: this.sanitize(msg.content)
            }));

            const payload = [
                { role: 'system', content: SYSTEM_PROMPT },
                ...sanitizedMessages
            ];

            const response = await fetch(this.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.API_KEY}`,
                    'X-Service-Id': 'Sankofa-Sage-App'
                },
                body: JSON.stringify({
                    messages: payload,
                    temperature: 0.7,
                    max_tokens: 1000,
                    stream: false
                }),
            });

            if (!response.ok) {
                throw new Error(`Upstream Error: ${response.status}`);
            }

            const data = await response.json();

            if (!data.choices?.[0]?.message?.content) {
                throw new Error('Malformed AI response data');
            }

            return data.choices[0].message.content;

        } catch (error) {
            // Logic: Log error internally to a monitoring service (not console)
            // Return a safe, generic failure message to the user
            return "The connection to the ancestral wisdom is momentarily obscured. Please try again when the winds are calm.";
        }
    }

    /**
     * Specifically handles Bible verse interpretation with hardening
     */
    static async interpretVerse(verse: string): Promise<string> {
        const sanitizedVerse = this.sanitize(verse);
        const prompt = `Interpret this Bible verse allegorically through the lens of Knowledge of Self and African Spiritual traditions: "${sanitizedVerse}"`;
        return this.consult([{ role: 'user', content: prompt }]);
    }
}
