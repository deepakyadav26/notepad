
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, User as UserIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
    const [user, setUser] = useState<{ name: string, email: string } | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetch('/api/auth/me')
            .then(res => {
                if (res.status === 401) { router.push('/login'); throw new Error("Unauthorized"); }
                return res.json();
            })
            .then(data => {
                if (data.data) setUser(data.data);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex justify-center p-12"><Loader2 className="h-8 w-8 animate-spin" /></div>;

    return (
        <div className="flex justify-center items-start min-h-[50vh]">
            <Card className="w-full max-w-lg glass">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <UserIcon className="h-6 w-6" />
                        Profile
                    </CardTitle>
                    <CardDescription>Manage your account settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Name</label>
                            <div className="p-3 bg-muted rounded-md text-sm">{user?.name}</div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
                            <div className="p-3 bg-muted rounded-md text-sm">{user?.email}</div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
