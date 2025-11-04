import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    email: string;
    password: string;
}

const UserSchema = new Schema<IUser>({
    email: {
        type: String,
        required: [true, 'Please provide an email for this user.'],
        unique: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'],
    },
    password: {
        type: String,
        required: [true, 'Please provide your authentication token'],
    }
})

const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export default User;
