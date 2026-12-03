import { redirect } from "next/navigation";
import { consumeLoginToken } from "@/lib/access";
import { setVisitorSession } from "@/lib/session";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  if (!token) redirect("/?notice=invalid");

  const subscriber = await consumeLoginToken(token);
  if (!subscriber) redirect("/?notice=invalid");

  await setVisitorSession(subscriber.id);
  redirect("/");
}
