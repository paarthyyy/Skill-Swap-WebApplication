
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function usePublicProfiles() {
    return useQuery({
        queryKey: ["public-profiles"],
        queryFn: async () => {
            const {
                data: { user },
                error: userError,
            } = await supabase.auth.getUser();

            if (userError || !user) {
                throw new Error("Please sign in to discover students.");
            }

            const { data, error } = await supabase
                .from("public_profiles")
                .select("id, full_name, college, course, bio, teaches, learns")
                .neq("id", user.id)
                .order("full_name", { ascending: true });

            if (error) throw error;

            return data;
        },
    });
}
