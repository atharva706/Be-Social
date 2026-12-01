import mongoose from "mongoose";

interface MongooseCache {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
    listenersRegistered: boolean;
}

const globalForMongoose = globalThis as typeof globalThis & {
    __mongooseCache?: MongooseCache;
};

const cached: MongooseCache = globalForMongoose.__mongooseCache ?? {
    conn: null,
    promise: null,
    listenersRegistered: false,
};

globalForMongoose.__mongooseCache = cached;

const connectDB = async (): Promise<typeof mongoose> => {
    if (cached.conn && mongoose.connection.readyState === 1) {
        return cached.conn;
    }

    const mongoUri = process.env.MONGODB_URI?.trim();
    if (!mongoUri) {
        throw new Error("MONGODB_URI environment variable is not configured");
    }

    if (!cached.listenersRegistered) {
        mongoose.connection.on("connected", () => {
            console.log("MongoDB Database Connected");
        });
        mongoose.connection.on("error", (err) => {
            console.error("MongoDB connection error:", err);
        });
        mongoose.connection.on("disconnected", () => {
            cached.conn = null;
        });
        cached.listenersRegistered = true;
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(mongoUri, {
                serverSelectionTimeoutMS: 10000,
                socketTimeoutMS: 45000,
                maxPoolSize: 10,
            })
            .then((mongooseInstance) => {
                cached.conn = mongooseInstance;
                return mongooseInstance;
            })
            .catch((error) => {
                cached.promise = null;
                cached.conn = null;
                throw error;
            });
    }

    return cached.promise;
};

export default connectDB;