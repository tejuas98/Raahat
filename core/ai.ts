import { appState } from './state';

export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: number;
    type?: 'text' | 'resource_card';
    resourceData?: any;
}

const SAFETY_KEYWORDS = ['suicide', 'kill', 'end it', 'die', 'hurt myself'];

export const AIService = {
    detectSafetyRisk: (text: string): boolean => {
        return SAFETY_KEYWORDS.some(keyword => text.toLowerCase().includes(keyword));
    },

    generateResponse: async (text: string): Promise<ChatMessage> => {
        // Simulate On-Device Latency (0.5s - 1.5s for SLMs like Phi-3)
        await new Promise(resolve => setTimeout(resolve, 800));

        // Safety Check
        if (AIService.detectSafetyRisk(text)) {
            return {
                id: Date.now().toString(),
                text: "I am really concerned about your safety. Please, I want you to speak to a human expert right now.",
                sender: 'bot',
                timestamp: Date.now(),
                type: 'resource_card', // Should trigger SOS UI
                resourceData: { type: 'CRISIS' }
            };
        }

        // Context Awareness
        const riskLevel = appState.risk.level.get();

        // Resource Bridging Logic (Simple Rules)
        if (text.toLowerCase().includes('sleep') || text.toLowerCase().includes('tired')) {
            return {
                id: Date.now().toString(),
                text: "That sounds exhausting. Maybe try this sleep soundscape?",
                sender: 'bot',
                timestamp: Date.now(),
                type: 'resource_card',
                resourceData: { title: 'Rain on Tin Roof', type: 'AUDIO', link: '/resources' }
            };
        }

        if (text.toLowerCase().includes('exam') || text.toLowerCase().includes('fail')) {
            return {
                id: Date.now().toString(),
                text: "Exams are stressful, but they don't define you. Let's break down what you can control right now.",
                sender: 'bot',
                timestamp: Date.now()
            };
        }

        // CBT Reframing Default
        return {
            id: Date.now().toString(),
            text: "I hear you. Tell me more about that.",
            sender: 'bot',
            timestamp: Date.now()
        };
    }
};
