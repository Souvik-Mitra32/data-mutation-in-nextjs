import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Server actions Not in Forms",
  description: "Testing to check how server actions works without Forms",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
