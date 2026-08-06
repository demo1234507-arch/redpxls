export default async function submitLead(data: Record<string, string>) {
//   alert("submitLead called");

  console.log("submitLead called");
  console.log(import.meta.env.VITE_GOOGLE_SCRIPT_URL);

  const response = await fetch(import.meta.env.VITE_GOOGLE_SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(data),
  });

  console.log(response.status);
}