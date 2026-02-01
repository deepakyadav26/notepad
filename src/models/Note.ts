
import mongoose, { Schema, Model, Document } from 'mongoose';

export interface INote extends Document {
    title: string;
    content: string;
    user: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const NoteSchema = new Schema<INote>({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: [30, 'Title cannot be more than 30 characters']
    },
    content: {
        type: String,
        default: '',
        maxlength: [250, 'Content cannot be more than 250 characters']
    },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

const Note: Model<INote> = mongoose.models.Note || mongoose.model<INote>('Note', NoteSchema);

export default Note;
