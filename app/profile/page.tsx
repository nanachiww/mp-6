import { cookies } from "next/headers";
import { GitHubUserProps } from "@/types/github";
import ProfileCard from "@/components/ProfileCard";
import { Button, Card } from "@/components/styled-components/styledComponents";

export const dynamic = "force-dynamic";

export default async function Profile() {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("github_user")?.value;

    if (!userCookie) {
        return (
            <Card>
                <h1>You are not signed in</h1>
                <Button href="/api/auth/login">Sign in with GitHub</Button>
            </Card>
        );
    }

    const user: GitHubUserProps = JSON.parse(userCookie);

    return (
        <ProfileCard user={user} />
    );
}
