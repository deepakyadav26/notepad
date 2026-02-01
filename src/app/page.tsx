
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-background via-muted to-background text-foreground">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm flex flex-col gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 pb-4">
            MyEditor
          </h1>
          <p className="text-xl text-muted-foreground">
            A simple, premium notepad for your thoughts.
          </p>
        </div>

        <div className="flex gap-4">
          <Link href="/login">
            <Button size="lg" className="w-[140px] text-lg">Login</Button>
          </Link>
          <Link href="/signup">
            <Button size="lg" variant="outline" className="w-[140px] text-lg">Sign Up</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
