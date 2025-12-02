import { supabase } from "./supabase-client";

export const fetchUser = async () => {
    const {data, error} = await supabase.auth.getUser();

    if (error || !data?.user?.email) {
        console.log("Error fetch user", error);
        return null;
    }

    const userEmail = data.user.email;

    const { data: userDetails, error: detailsError } = await supabase
    .from('Maid Details') 
    .select('first_name, last_name')
    .eq('email', userEmail)
    .single();

  if (detailsError || !userDetails) {
    console.error("Error fetching user details:", detailsError);
    return null;
  }

  return {
    email: userEmail,
    firstName: userDetails.first_name,
    lastName: userDetails.last_name,
  }
}