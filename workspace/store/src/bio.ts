import type { BioFixture } from "#store/types";

export const bio = {
    version: "1.0.0",
    data: {
        summary:
            "Software architect with 20+ years of shipping production backends for fintech, banking, and e-commerce.",
        tagline: "Same person whether you're an engineer, a founder, or a recruiter.",
        note: "I was born in Venezuela, I am a Singaporean citizen, and I have been based in Singapore since 2017. I have spent two decades in software, half of it as an engineer and half as the engineer who builds the team around me.",
        paragraphs: [
            "<em>I write software that handles real money and real customers.</em> That has meant banks, online stores, and more recently AI assistants that do work instead of only chatting. What they have in common is that when the system fails, somebody loses money or trust. That's the part I take seriously.",
            'I started in my early twenties in Valencia, Venezuela, building CMSes and city-hall systems in PHP. Eighteen years later I\'m still doing the same thing at a different scale. Today the "websites" handle millions of transactions and the "small business" is sometimes a regional bank.',
            "Along the way I've been a senior engineer, a tech lead, an engineering manager, and now a founder. <em>I prefer staying close to the code.</em> The titles change, but the work does not. It stays careful, audited, and end-to-end.",
            "Away from the screen, I am a husband, a runner, and a slow but stubborn believer that good software is mostly about taking other people seriously.",
        ],
        quick_facts: [
            { key: "Based in", value: "Singapore" },
            { key: "Originally from", value: "Venezuela · Singaporean citizen" },
            { key: "Years shipping", value: "20+" },
            { key: "Languages", value: "English · Spanish" },
            { key: "Open to", value: "Fractional CTO · Architecture reviews · Select full-time" },
            { key: "Not open to", value: "Agency cycles · Crypto · Surveillance work" },
        ],
    },
} as const satisfies BioFixture;
