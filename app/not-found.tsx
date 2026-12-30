import Link from "next/link";

// The root layout renders no <html>, so this page must supply it.
export default function NotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center bg-background text-cream">
        <p>
          Page not found. <Link href="/en" className="text-accent underline">Back to Chosenfewrecords</Link>
        </p>
      </body>
    </html>
  );
}
