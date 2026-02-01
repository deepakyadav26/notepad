
import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Note from '@/models/Note';
import { z } from 'zod';
import mongoose from 'mongoose';

const noteSchema = z.object({
    title: z.string().min(1, "Title is required").max(30, "Title must be 30 characters or less"),
    content: z.string().max(250, "Content must be 250 characters or less").optional(),
});

export async function GET(req: NextRequest) {
    try {
        const user = getUserFromRequest(req) as { id: string } | null;
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        await dbConnect();
        const notes = await Note.find({ user: user.id }).sort({ createdAt: -1 });

        return NextResponse.json({ success: true, data: notes });
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const user = getUserFromRequest(req) as { id: string } | null;
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const validation = noteSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json({ error: validation.error.errors[0].message }, { status: 400 });
        }

        await dbConnect();
        const newNote = await Note.create({
            title: validation.data.title,
            content: validation.data.content || '',
            user: new mongoose.Types.ObjectId(user.id)
        });

        return NextResponse.json({ success: true, data: newNote }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
