import { apiClient, ApiError } from "@/shared/api";

import { userProfileSchema, type UserProfile } from "../model/user.schema";

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    const { data } = await apiClient.get<unknown>(`users/${userId}`);

    return userProfileSchema.parse(data);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}
