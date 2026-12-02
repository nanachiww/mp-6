import { Button, Card } from "@/components/styled-components/styledComponents";

export default function Home() {
    return (
        <Card>
            <h1>MP-6 · GitHub OAuth</h1>
            <p>Sign in to see your GitHub profile. This app only asks for read-only access.</p>
            <Button href="/api/auth/login">Sign in with GitHub</Button>
        </Card>
    );
}
