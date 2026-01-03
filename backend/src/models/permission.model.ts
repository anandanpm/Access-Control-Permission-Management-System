import mongoose, { Document, Schema } from 'mongoose';
import { PermissionScope, PermissionAction, PermissionResource } from '../types/enums';

export interface IPermission extends Document {
    _id: mongoose.Types.ObjectId;
    name: string;
    action: PermissionAction;
    resource: PermissionResource;
    scope: PermissionScope;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

const permissionSchema = new Schema<IPermission>(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        action: {
            type: String,
            enum: Object.values(PermissionAction),
            required: true,
        },
        resource: {
            type: String,
            enum: Object.values(PermissionResource),
            required: true,
        },
        scope: {
            type: String,
            enum: Object.values(PermissionScope),
            required: true,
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

// Compound index for faster permission lookups
permissionSchema.index({ action: 1, resource: 1 });

export const Permission = mongoose.model<IPermission>('Permission', permissionSchema);
