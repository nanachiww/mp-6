import React from "react";
import type {Metadata} from "next";
import GlobalStyle from "@/components/GlobalStyle";
import { StyledMain } from "@/components/styled-components/styledComponents";

export const metadata: Metadata = {
    title: "MP-6 · GitHub OAuth",
    description: "Sign in with GitHub and see your profile",
};

export default function RootLayout(
    {children,}: Readonly<{ children: React.ReactNode; }>
) {
    return (
        <html lang="en">
            <body>
                <GlobalStyle />
                <StyledMain>
                    {children}
                </StyledMain>
            </body>
        </html>
    );
}
