
'use client';

import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, Pencil, Loader2, Save, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Note {
    _id: string;
    title: string;
    content: string;
    updatedAt: string;
}

export default function DashboardPage() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);

    // Create / Edit State
    const [isEditing, setIsEditing] = useState<string | null>(null);
    const [editTitle, setEditTitle] = useState('');
    const [editContent, setEditContent] = useState('');

    const router = useRouter();

    const fetchNotes = async () => {
        try {
            const res = await fetch('/api/notes');
            if (res.status === 401) {
                router.push('/login');
                return;
            }
            const data = await res.json();
            if (data.success) {
                setNotes(data.data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    const handleCreate = async () => {
        if (!editTitle.trim()) return;
        setCreating(true);
        try {
            const res = await fetch('/api/notes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: editTitle, content: editContent }),
            });
            const data = await res.json();
            if (data.success) {
                setNotes([data.data, ...notes]);
                setEditTitle('');
                setEditContent('');
                setIsEditing(null);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setCreating(false);
        }
    };

    const handleUpdate = async (id: string) => {
        try {
            const res = await fetch(`/api/notes/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: editTitle, content: editContent }),
            });
            const data = await res.json();
            if (data.success) {
                setNotes(notes.map(n => n._id === id ? data.data : n));
                setIsEditing(null);
                setEditTitle('');
                setEditContent('');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            const res = await fetch(`/api/notes/${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                setNotes(notes.filter(n => n._id !== id));
            }
        } catch (error) {
            console.error(error);
        }
    };

    const startEdit = (note: Note) => {
        setIsEditing(note._id);
        setEditTitle(note.title);
        setEditContent(note.content);
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cancelEdit = () => {
        setIsEditing(null);
        setEditTitle('');
        setEditContent('');
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Your Notes</h1>
                {!isEditing && (
                    <Button onClick={() => { setIsEditing('new'); setEditTitle(''); setEditContent(''); }}>
                        <Plus className="mr-2 h-4 w-4" /> New Note
                    </Button>
                )}
            </div>

            {/* Editor Area (Create or Edit) */}
            {isEditing && (
                <Card className="border-primary/20 shadow-lg animate-in fade-in slide-in-from-top-4">
                    <CardHeader>
                        <CardTitle>{isEditing === 'new' ? 'New Note' : 'Edit Note'}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Input
                            placeholder="Note Title (max 30 chars)"
                            value={editTitle}
                            onChange={e => setEditTitle(e.target.value)}
                            className="text-lg font-medium"
                            maxLength={30}
                        />
                        <textarea
                            className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Write your thoughts (max 250 chars)..."
                            value={editContent}
                            onChange={e => setEditContent(e.target.value)}
                            maxLength={250}
                        />
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                        <Button variant="ghost" onClick={cancelEdit}>Cancel</Button>
                        <Button onClick={() => isEditing === 'new' ? handleCreate() : handleUpdate(isEditing)} disabled={creating}>
                            {creating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                            Save
                        </Button>
                    </CardFooter>
                </Card>
            )}

            {/* Notes Grid */}
            {loading ? (
                <div className="flex justify-center p-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
            ) : notes.length === 0 && !isEditing ? (
                <div className="text-center p-12 text-muted-foreground border-2 border-dashed rounded-lg">
                    No notes yet. Create one to get started!
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {notes.map(note => (
                        <Card key={note._id} className="hover:shadow-md transition-shadow group relative overflow-hidden glass">
                            <CardHeader className="pb-2">
                                <CardTitle className="truncate pr-8">{note.title}</CardTitle>
                                <CardDescription>{new Date(note.updatedAt).toLocaleDateString()}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="line-clamp-3 text-sm text-muted-foreground whitespace-pre-wrap">
                                    {note.content || "No content"}
                                </p>
                            </CardContent>
                            <div className="absolute top-4 right-4 flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur rounded-md p-1 shadow-sm">
                                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => startEdit(note)}>
                                    <Pencil className="h-4 w-4" />
                                </Button>
                                <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(note._id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
