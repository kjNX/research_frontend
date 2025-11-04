import mongoose, { Schema, Document } from 'mongoose';

export interface IModule extends Document {
    project: string; // reference to project
    name: string;
    // wmc: number;
    // dit: number;
    // noc: number;
    // cbo: number;
    // rfc: number;
    // lcom: number;
    // ca: number;
    // ce: number;
    // npm: number;
    // lcom3: number;
    // loc: number;
    // dam: number;
    // moa: number;
    // mfa: number;
    // cam: number;
    // ic: number;
    // cbm: number;
    // amc: number;
    // max_cc: number;
    // avg_cc: number;
    bug: boolean; // amount of bugs
}

const ModuleSchema = new Schema<IModule>({
    project: {
        type: String,
        required: [true, 'Parent project is required.']
    },
    name: {
        type: String,
        required: [true, 'Module name is required'],
    },
    bug: { type: Boolean }
})

const Module = mongoose.models.Module || mongoose.model<IModule>('Module', ModuleSchema);
export default Module;