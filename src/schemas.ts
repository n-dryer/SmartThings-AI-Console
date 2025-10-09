import { z } from 'zod';

export const CommandStepSchema = z.object({
  component: z.literal('main'),
  capability: z.string().min(1),
  command: z.string().min(1),
  arguments: z.array(z.union([
    z.string(),
    z.number(),
    z.boolean(),
    // FIX: z.record requires a key type. Assuming string keys for JSON objects.
    z.record(z.string(), z.unknown())
  ]))
});

export const GeneratedToolCallSchema = z.object({
  name: z.string(),
  // FIX: z.record requires a key type. Assuming string keys for JSON objects.
  args: z.record(z.string(), z.unknown())
});

export const FunctionCallsResponseSchema = z.object({
  functionCalls: z.array(z.object({
    name: z.string(),
    // FIX: z.record requires a key type. Assuming string keys for JSON objects.
    args: z.record(z.string(), z.unknown())
  })).optional(),
});


export type CommandStep = z.infer<typeof CommandStepSchema>;
export type GeneratedToolCall = z.infer<typeof GeneratedToolCallSchema>;