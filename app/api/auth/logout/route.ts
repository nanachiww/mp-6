import { NextResponse } from "next/server";
import { getGitHubConfig } from "@/lib/env";

export async function GET() {
    const { redirectUri } = getGitHubConfig();

    if (!redirectUri) {
        return NextResponse.json({ error: "GitHub sign-in is not set up" }, { status: 500 });
    }

    const res = NextResponse.redirect(new URL("/", redirectUri));

    res.cookies.set("github_user", "", {
        path: "/",
        maxAge: 0,
    });

    return res;
}
