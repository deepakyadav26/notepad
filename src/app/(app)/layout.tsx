
import { Navbar } from "@/components/ui/navbar";

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col bg-muted/20">
            <Navbar />
            <main className="flex-1 container mx-auto py-8 px-4 max-w-6xl">
                {children}
            </main>
        </div>
    );
}
