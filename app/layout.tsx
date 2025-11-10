import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Data Mutation",
  description: "Testing server actions with Forms",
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
