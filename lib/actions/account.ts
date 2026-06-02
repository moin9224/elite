"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

/**
 * The signed-in user sets their own password. Used both for the forced
 * first-login change and the voluntary change from the profile tab. Clears the
 * must_change_password flag and stamps password_changed_at.
 */
export async function changeOwnPasswordAction(newPassword: string) {
  const password = newPassword?.trim() ?? "";
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated." };

  const { error: pwErr } = await supabase.auth.updateUser({ password });
  if (pwErr) return { error: pwErr.message };

  const { error: profErr } = await supabase
    .from("profiles")
    .update({
      must_change_password: false,
      password_changed_at: new Date().toISOString(),
    })
    .eq("id", user.id);
  if (profErr) return { error: profErr.message };

  revalidatePath("/", "layout");
  return { ok: true as const };
}
