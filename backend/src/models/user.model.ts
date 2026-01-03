import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    _id: mongoose.Types.ObjectId;
    email: string;
    password: string;
    name: string;
    isAdmin: boolean;
    teamId?: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new Schema<IUser>(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        isAdmin: {
            type: Boolean,
            default: false,
        },
        teamId: {
            type: Schema.Types.ObjectId,
            ref: 'Team',
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

// Index for faster lookups
userSchema.index({ email: 1 });
userSchema.index({ teamId: 1 });

export const User = mongoose.model<IUser>('User', userSchema);
