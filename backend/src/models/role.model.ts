import mongoose, { Document, Schema } from 'mongoose';

export interface IRole extends Document {
    _id: mongoose.Types.ObjectId;
    name: string;
    description: string;
    permissions: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const roleSchema = new Schema<IRole>(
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
        permissions: [
            {
                type: Schema.Types.ObjectId,
                ref: 'Permission',
            },
        ],
    },
    {
        timestamps: true,
    }
);

export const Role = mongoose.model<IRole>('Role', roleSchema);
