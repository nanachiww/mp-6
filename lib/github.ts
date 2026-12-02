const AUTHORIZE_URL = "https://github.com/login/oauth/authorize";
const TOKEN_URL = "https://github.com/login/oauth/access_token";
const USER_URL = "https://api.github.com/user";
const SCOPE = "read:user";


export function buildAuthUrl(clientId: string, redirectUri: string, state: string) {
    const authUrl = new URL(AUTHORIZE_URL);
    authUrl.searchParams.set("client_id", clientId);
    authUrl.searchParams.set("redirect_uri", redirectUri);
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("scope", SCOPE);
    authUrl.searchParams.set("state", state);
    return authUrl;
}


export function getAccessToken(code: string, clientId: string, clientSecret: string, redirectUri: string) {
    return fetch(TOKEN_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        body: JSON.stringify({
            client_id: clientId,
            client_secret: clientSecret,
            code: code,
            redirect_uri: redirectUri,
        }),
    });
}


export function getGitHubUser(accessToken: string) {
    return fetch(USER_URL, {
        headers: {
            "Accept": "application/vnd.github+json",
            "Authorization": "Bearer " + accessToken,
            "User-Agent": "mp-6",
        },
        cache: "no-store",
    });
}
