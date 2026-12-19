export default async function submitLead(data: Record<string, string>) {
  const scriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    throw new Error("Missing NEXT_PUBLIC_GOOGLE_SCRIPT_URL environment variable");
  }

  const response = await fetch(scriptUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(data),
  });

  return response.status;
}
