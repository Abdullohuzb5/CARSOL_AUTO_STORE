import { withSupabase } from "npm:@supabase/server@1";

export default {
  fetch: withSupabase({ auth: "user" }, async (_request, context) => {
    const { data, error } = await context.supabase.auth.getUser();

    if (error || !data.user) {
      if (error) console.error("Could not retrieve authenticated user:", error);
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    return Response.json({
      id: data.user.id,
      email: data.user.email,
    });
  }),
};
