import mongoose, { Document, Schema } from 'mongoose';

export interface IUserRole extends Document {
    _id: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    roleId: mongoose.Types.ObjectId;
    startDate?: Date;
    expirationDate?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const userRoleSchema = new Schema<IUserRole>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        roleId: {
            type: Schema.Types.ObjectId,
            ref: 'Role',
            required: true,
        },
        startDate: {
            type: Date,
            default: null,
        },
        expirationDate: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

// Compound index for efficient queries
userRoleSchema.index({ userId: 1, roleId: 1 }, { unique: true });
userRoleSchema.index({ userId: 1 });
userRoleSchema.index({ expirationDate: 1 });

export const UserRole = mongoose.model<IUserRole>('UserRole', userRoleSchema);
