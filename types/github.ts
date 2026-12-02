export type TokenProps = {
    access_token: string;
    token_type: string;
    scope: string;
};

export type GitHubUserProps = {
    login: string;
    name: string;
    avatar_url: string;
    html_url: string;
    bio: string;
    public_repos: number;
    followers: number;
    following: number;
};
