import { jobQueue } from "@/lib/queue";

export async function POST(req) {
  //   const body = await req.json();
  let users = Array.from({ length: 100000 }, (_, i) => i + 1);
  let time = 5000;
  const tasks = users.map((id) =>
    jobQueue.add("notifyUser", { id }, { delay: time })
  );

  await Promise.all(tasks);

  return Response.json({ ok: true, count: users.length });
}
