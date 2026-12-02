import styled from "styled-components";
import { GitHubUserProps } from "@/types/github";
import { Button, Card } from "@/components/styled-components/styledComponents";

const Avatar = styled.img`
    width: 100px;
    height: 100px;
    border-radius: 50%;
`;

export default function ProfileCard({ user }: { user: GitHubUserProps }) {
    return (
        <Card>
            <Avatar src={user.avatar_url} alt={user.login + "'s profile picture"} />
            <h1>{user.name || user.login}</h1>
            <p>@{user.login}</p>
            <p>{user.bio || "No bio yet."}</p>
            <p>{user.public_repos} repos · {user.followers} followers · {user.following} following</p>
            <a href={user.html_url}>View on GitHub</a>
            <Button href="/api/auth/logout">Sign out</Button>
        </Card>
    );
}
