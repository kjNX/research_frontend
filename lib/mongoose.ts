import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI || '';
// const clientOptions: ConnectOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

let cached = (global as never).mongoose;

if (!cached) cached = (global as never).mongoose = { conn: null, promise: null };

export async function dbConnect() {
    if (cached.conn) return cached.conn;
    if (!cached.promise) cached.promise = mongoose.connect(uri).then(mongoose => mongoose);

    try { cached.conn = await cached.promise; }
    catch (e) {
        cached.promise = null;
        throw e;
    }

    return cached.conn;
}
