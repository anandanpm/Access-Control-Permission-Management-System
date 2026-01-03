import mongoose, { Document, Schema } from 'mongoose';

export interface IUserPermission extends Document {
    _id: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    permissionId: mongoose.Types.ObjectId;
    startDate?: Date;
    expirationDate?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const userPermissionSchema = new Schema<IUserPermission>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        permissionId: {
            type: Schema.Types.ObjectId,
            ref: 'Permission',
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
userPermissionSchema.index({ userId: 1, permissionId: 1 }, { unique: true });
userPermissionSchema.index({ userId: 1 });
userPermissionSchema.index({ expirationDate: 1 });

export const UserPermission = mongoose.model<IUserPermission>(
    'UserPermission',
    userPermissionSchema
);
