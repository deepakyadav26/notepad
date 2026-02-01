
import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Note from '@/models/Note';
import { z } from 'zod';

const noteSchema = z.object({
    title: z.string().min(1, "Title is required").max(30, "Title must be 30 characters or less"),
    content: z.string().max(250, "Content must be 250 characters or less").optional(),
});

type Props = {
    params: Promise<{ id: string }>
}

export async function GET(req: NextRequest, props: Props) {
    try {
        const params = await props.params;
        const user = getUserFromRequest(req) as { id: string } | null;
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        await dbConnect();
        const note = await Note.findOne({ _id: params.id, user: user.id });

        if (!note) return NextResponse.json({ error: "Note not found" }, { status: 404 });

        return NextResponse.json({ success: true, data: note });
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, props: Props) {
    try {
        const params = await props.params;
        const user = getUserFromRequest(req) as { id: string } | null;
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const validation = noteSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json({ error: validation.error.errors[0].message }, { status: 400 });
        }

        await dbConnect();
        const updatedNote = await Note.findOneAndUpdate(
            { _id: params.id, user: user.id },
            { title: validation.data.title, content: validation.data.content },
            { new: true }
        );

        if (!updatedNote) return NextResponse.json({ error: "Note not found" }, { status: 404 });

        return NextResponse.json({ success: true, data: updatedNote });
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, props: Props) {
    try {
        const params = await props.params;
        const user = getUserFromRequest(req) as { id: string } | null;
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        await dbConnect();
        const deletedNote = await Note.findOneAndDelete({ _id: params.id, user: user.id });

        if (!deletedNote) return NextResponse.json({ error: "Note not found" }, { status: 404 });

        return NextResponse.json({ success: true, message: "Note deleted" });
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
