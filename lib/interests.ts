import { createClient } from "./supabase";
import { UserInterest } from "./types";

/**
 * Get all available interests
 */
export async function getAllInterests(): Promise<UserInterest[]> {
  const supabase = createClient();
  
  try {
    const { data, error } = await supabase
      .from("interests")
      .select("*")
      .order("name");
    
    if (error) throw error;
    return data as UserInterest[] || [];
  } catch (error) {
    console.error("Error fetching interests:", error);
    return [];
  }
}

/**
 * Get interests for a specific user
 */
export async function getUserInterests(userId: string): Promise<UserInterest[]> {
  const supabase = createClient();
  
  try {
    // Get interest IDs for the user
    const { data: userInterestsData, error: userInterestsError } = await supabase
      .from("user_interests")
      .select("interest_id")
      .eq("user_id", userId);
    
    if (userInterestsError) throw userInterestsError;
    if (!userInterestsData || userInterestsData.length === 0) return [];
    
    // Get the actual interest details
    const interestIds = userInterestsData.map(item => item.interest_id);
    
    const { data, error } = await supabase
      .from("interests")
      .select("*")
      .in("id", interestIds)
      .order("name");
    
    if (error) throw error;
    return data as UserInterest[] || [];
  } catch (error) {
    console.error("Error fetching user interests:", error);
    return [];
  }
}

/**
 * Set interests for a user
 */
export async function setUserInterests(userId: string, interestIds: string[]): Promise<boolean> {
  const supabase = createClient();
  
  try {
    // Delete existing user interests
    const { error: deleteError } = await supabase
      .from("user_interests")
      .delete()
      .eq("user_id", userId);
    
    if (deleteError) throw deleteError;
    
    // If no interests provided, we're done
    if (!interestIds || interestIds.length === 0) {
      return true;
    }
    
    // Insert new interests
    const interestEntries = interestIds.map(interestId => ({
      user_id: userId,
      interest_id: interestId,
      created_at: new Date().toISOString(),
    }));
    
    const { error: insertError } = await supabase
      .from("user_interests")
      .insert(interestEntries);
    
    if (insertError) throw insertError;
    return true;
  } catch (error) {
    console.error("Error setting user interests:", error);
    return false;
  }
}

/**
 * Create a new interest
 * Note: This would typically be an admin-only function
 */
export async function createInterest(interest: Omit<UserInterest, 'id' | 'created_at'>): Promise<UserInterest | null> {
  const supabase = createClient();
  
  try {
    const { data, error } = await supabase
      .from("interests")
      .insert({
        name: interest.name,
        category: interest.category,
        description: interest.description || null,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();
    
    if (error) throw error;
    return data as UserInterest;
  } catch (error) {
    console.error("Error creating interest:", error);
    return null;
  }
}

/**
 * Find recommended interests based on user's existing interests
 */
export async function getRecommendedInterests(userId: string, limit = 5): Promise<UserInterest[]> {
  const supabase = createClient();
  
  try {
    // Get user's current interests
    const userInterests = await getUserInterests(userId);
    if (userInterests.length === 0) {
      // No interests yet, just return popular ones
      const { data, error } = await supabase
        .from("interests")
        .select("*")
        .order("name")
        .limit(limit);
      
      if (error) throw error;
      return data as UserInterest[] || [];
    }
    
    // Get user's interest categories
    const categories = Array.from(new Set(userInterests.map(i => i.category)));
    
    // Get the IDs of interests user already has
    const existingIds = userInterests.map(i => i.id);
    
    // Find interests in the same categories that user doesn't have yet
    const { data, error } = await supabase
      .from("interests")
      .select("*")
      .in("category", categories)
      .not("id", "in", `(${existingIds.join(",")})`)
      .order("name")
      .limit(limit);
    
    if (error) throw error;
    return data as UserInterest[] || [];
  } catch (error) {
    console.error("Error getting recommended interests:", error);
    return [];
  }
} 