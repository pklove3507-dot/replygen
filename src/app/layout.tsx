import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "ReplyGen Auto",
    description: "ReplyGen Auto",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ko">
            <head>
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
                />
                {/* Google Fonts: Inter for that clean tech look */}
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
                <style>{`body { font-family: 'Inter', sans-serif; }`}</style>
            </head>
            <body>{children}</body>
        </html>
    );
}
