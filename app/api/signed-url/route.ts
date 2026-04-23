import { NextResponse } from "next/server";

export async function GET() {
  const agentId = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;
  const apiKey = process.env.ELEVENLABS_API_KEY;

  if (!agentId) {
    return NextResponse.json(
      { error: "NEXT_PUBLIC_ELEVENLABS_AGENT_ID not set" },
      { status: 500 }
    );
  }

  // Public agents don't need a signed URL — the client can connect with just the agentId.
  if (!apiKey) {
    return NextResponse.json({ signedUrl: null, agentId });
  }

  try {
    const res = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${agentId}`,
      { headers: { "xi-api-key": apiKey }, cache: "no-store" }
    );
    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: `ElevenLabs signed URL error: ${res.status} ${text}` },
        { status: 500 }
      );
    }
    const data = (await res.json()) as { signed_url?: string };
    return NextResponse.json({ signedUrl: data.signed_url ?? null, agentId });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "unknown error" },
      { status: 500 }
    );
  }
}
