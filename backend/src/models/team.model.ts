import mongoose, { Document, Schema } from 'mongoose';

export interface ITeam extends Document {
    _id: mongoose.Types.ObjectId;
    name: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

const teamSchema = new Schema<ITeam>(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        description: {
            type: String,
            default: '',
        },
    },
    {
        timestamps: true,
    }
);

export const Team = mongoose.model<ITeam>('Team', teamSchema);
