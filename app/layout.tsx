import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChannelTV — Turn Any Platform into Linear TV",
  description: "Channel-style browsing for YouTube, Twitch, and TikTok. Linear TV experience for streaming platforms."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="060589a2-4380-48e5-a0a9-784a10375b3a"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
