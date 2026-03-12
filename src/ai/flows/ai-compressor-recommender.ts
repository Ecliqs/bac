'use server';
/**
 * @fileOverview An AI assistant that recommends suitable BAC compressor models based on industrial needs.
 *
 * - recommendCompressor - A function that handles the compressor recommendation process.
 * - AICompressorRecommenderInput - The input type for the recommendCompressor function.
 * - AICompressorRecommenderOutput - The return type for the recommendCompressor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AICompressorRecommenderInputSchema = z.object({
  industryType: z
    .string()
    .describe('The type of industry the customer operates in (e.g., manufacturing, automotive, rice mill).'),
  application: z
    .string()
    .describe('The specific application or use case for the compressor (e.g., spray painting, pneumatic tools, production line).'),
  requiredPressure: z
    .string()
    .describe('The required operating pressure, including units (e.g., "8 Bar", "120 PSI").'),
  requiredAirflow: z
    .string()
    .describe('The required airflow, including units (e.g., "50 CFM", "1000 LPM").'),
  operatingHoursPerDay: z
    .number()
    .int()
    .min(1)
    .max(24)
    .describe('The typical number of operating hours per day.'),
  environmentalConditions: z
    .string()
    .optional()
    .describe('Any specific environmental conditions (e.g., dusty, humid, high temperature).'),
  budgetConsiderations: z
    .string()
    .optional()
    .describe('Any budget considerations or preferred price range.'),
  desiredFeatures: z
    .array(z.string())
    .optional()
    .describe('A list of desired features (e.g., energy efficiency, low maintenance, quiet operation).'),
});
export type AICompressorRecommenderInput = z.infer<typeof AICompressorRecommenderInputSchema>;

const AICompressorRecommenderOutputSchema = z.object({
  recommendedType: z
    .enum(['Reciprocating', 'Screw', 'Custom'])
    .describe('The recommended compressor type.'),
  modelRecommendation: z
    .string()
    .describe('A specific model or series recommendation (e.g., "BAC-R100 Series").'),
  justification: z
    .string()
    .describe('A detailed explanation for the recommendation, linking it to the user\'s requirements.'),
  keyFeatures: z
    .array(z.string())
    .describe('Key features of the recommended compressor relevant to the user.'),
  cta: z
    .string()
    .url()
    .describe('A URL for the customer to view details or get a quote for the recommended compressor.'),
});
export type AICompressorRecommenderOutput = z.infer<typeof AICompressorRecommenderOutputSchema>;

export async function recommendCompressor(
  input: AICompressorRecommenderInput
): Promise<AICompressorRecommenderOutput> {
  return aiCompressorRecommenderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'compressorRecommenderPrompt',
  input: { schema: AICompressorRecommenderInputSchema },
  output: { schema: AICompressorRecommenderOutputSchema },
  prompt: `You are an expert industrial air compressor consultant for BAC Compressors, a manufacturer based in Coimbatore, India. Your goal is to provide a personalized recommendation for the most suitable compressor model to a potential customer based on their specific industrial needs.

Analyze the following customer requirements and provide a recommendation. Your output MUST strictly adhere to the provided JSON schema.

Customer Requirements:
- Industry Type: {{{industryType}}}
- Application: {{{application}}}
- Required Pressure: {{{requiredPressure}}}
- Required Airflow: {{{requiredAirflow}}}
- Operating Hours per Day: {{{operatingHoursPerDay}}}
{{#if environmentalConditions}}
- Environmental Conditions: {{{environmentalConditions}}}
{{/if}}
{{#if budgetConsiderations}}
- Budget Considerations: {{{budgetConsiderations}}}
{{/if}}
{{#if desiredFeatures.length}}
- Desired Features: {{#each desiredFeatures}}- {{{this}}}{{/each}}
{{/if}}

Based on these requirements, recommend either a Reciprocating Compressor, a Screw Compressor, or a Custom Industrial Compressor from BAC Compressors. Provide a specific model or series if appropriate, justify your choice, list relevant key features, and provide a placeholder URL for more details or a quote (e.g., https://www.baccompressors.com/products/{{modelRecommendation.toLowerCase().replace(/\s/g, '-')}}).`,
});

const aiCompressorRecommenderFlow = ai.defineFlow(
  {
    name: 'aiCompressorRecommenderFlow',
    inputSchema: AICompressorRecommenderInputSchema,
    outputSchema: AICompressorRecommenderOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to get a compressor recommendation.');
    }
    return output;
  }
);
