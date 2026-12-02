import { NextResponse } from "next/server";
import { getGitHubConfig } from "@/lib/env";
import { buildAuthUrl } from "@/lib/github";

export async function GET() {
    const { clientId, redirectUri } = getGitHubConfig();

    if (!clientId || !redirectUri) {
        return NextResponse.json({ error: "GitHub sign-in is not set up" }, { status: 500 });
    }

    const state = crypto.randomUUID();

    const res = NextResponse.redirect(buildAuthUrl(clientId, redirectUri, state));

    res.cookies.set("oauth_state", state, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 10 * 60,
    });

    return res;
}
