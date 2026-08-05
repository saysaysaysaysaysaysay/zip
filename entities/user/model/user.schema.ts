import { z } from "zod";

export const userProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string().nullable(),
});

export type UserProfile = z.infer<typeof userProfileSchema>;
