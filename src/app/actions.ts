'use server';

import { getUvIndexAdvisory, UvIndexAdvisoryInput, UvIndexAdvisoryOutput } from '@/ai/flows/uv-index-advisory';

export async function getUvIndexAdvisoryAction(input: UvIndexAdvisoryInput): Promise<UvIndexAdvisoryOutput> {
  try {
    const result = await getUvIndexAdvisory(input);
    return result;
  } catch (error) {
    console.error("Error in getUvIndexAdvisoryAction:", error);
    // Return a default error message or re-throw
    return { advisory: "Sorry, we could not fetch the UV advisory at this moment." };
  }
}
