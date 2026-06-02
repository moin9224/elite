import { PageHeader } from "@/components/page-header";
import { createClient } from "@/lib/supabase/server";
import { MessagesUI } from "./messages-ui";

type ThreadRow = {
  client_id: string;
  client: { company: string } | null;
  body: string;
  created_at: string;
  author: { name: string } | null;
};

export default async function MessagesPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("messages")
    .select(`
      client_id, body, created_at,
      client:clients ( company ),
      author:profiles!messages_author_id_fkey ( name )
    `)
    .order("created_at", { ascending: false })
    .limit(200);

  const rows = (error ? [] : (data as unknown as ThreadRow[])) ?? [];

  const byClient = new Map<
    string,
    { client_id: string; client: string; last: string; last_author: string; last_at: string }
  >();
  for (const r of rows) {
    if (byClient.has(r.client_id)) continue;
    byClient.set(r.client_id, {
      client_id: r.client_id,
      client: r.client?.company ?? "—",
      last: r.body,
      last_author: r.author?.name ?? "Unknown",
      last_at: r.created_at,
    });
  }
  const threads = Array.from(byClient.values());

  return (
    <div>
      <PageHeader
        eyebrow="Team"
        title="Messages"
        subtitle="Internal comments on every client. Tag teammates, share context, keep selling."
      />
      <MessagesUI threads={threads} />
    </div>
  );
}
