// Old clients must never forward enquiries to the retired messenger integration.
export function POST() {
  return Response.json({ error: "Reload the page to prepare your email." }, { status: 410 });
}
