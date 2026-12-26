import z from "zod";

export interface ProjectType {
  name: string;
  disabled?: boolean;
  /** Lower values appear first in the Projects section. */
  order?: number;
  link?: string;
  ghLink?: string;
  problem?: string;
  contribution?: string;
  outcome?: string;
}

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().min(2).max(100).email(),
  message: z.string().min(2).max(500),
  time: z.date(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
