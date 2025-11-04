import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
    name: string;
    owner: string; // reference to user
    scanned: boolean;
    module_count: number;
    faulty_count: number;
}

const ProjectSchema = new Schema<IProject>({
    name: {
        type: String,
        required: [true, 'Name is required.'],
        unique: [true, 'Name must be unique.']
    },
    owner: {
        type: String,
        required: [true, 'Owner is required.'],
    },
    scanned: {
        type: Boolean,
    },
    module_count: {
        type: Number,
    },
    faulty_count: {
        type: Number,
    }
})

const Project = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
export default Project;
