import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getGitHubConfig } from "@/lib/env";
import { getAccessToken, getGitHubUser } from "@/lib/github";
import { GitHubUserProps, TokenProps } from "@/types/github";

export async function GET(req: NextRequest) {
    const { clientId, clientSecret, redirectUri } = getGitHubConfig();

    if (!clientId || !clientSecret || !redirectUri) {
        return NextResponse.json({ error: "GitHub sign-in is not set up" }, { status: 500 });
    }

    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const returnedState = url.searchParams.get("state");

    const cookieStore = await cookies();
    const storedState = cookieStore.get("oauth_state")?.value;

    if (!code || !returnedState || returnedState !== storedState) {
        return NextResponse.redirect(new URL("/", redirectUri));
    }

    const tokenRes = await getAccessToken(code, clientId, clientSecret, redirectUri);

    if (tokenRes.status >= 299) {
        return NextResponse.redirect(new URL("/", redirectUri));
    }

    const token: TokenProps = await tokenRes.json();

    if (!token.access_token) {
        return NextResponse.redirect(new URL("/", redirectUri));
    }

    const userRes = await getGitHubUser(token.access_token);

    if (userRes.status >= 299) {
        return NextResponse.redirect(new URL("/", redirectUri));
    }

    const data: GitHubUserProps = await userRes.json();

    const user: GitHubUserProps = {
        login: data.login,
        name: data.name,
        avatar_url: data.avatar_url,
        html_url: data.html_url,
        bio: data.bio,
        public_repos: data.public_repos,
        followers: data.followers,
        following: data.following,
    };

    const res = NextResponse.redirect(new URL("/profile", redirectUri));

    res.cookies.set("github_user", JSON.stringify(user), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 10 * 60,
    });

    res.cookies.set("oauth_state", "", {
        path: "/",
        maxAge: 0,
    });

    return res;
}
