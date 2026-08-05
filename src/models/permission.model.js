import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema(
    {
        permissionCode: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true
        },
        permissionName: {
            type: String,
            required: true,
            trim: true
        },
        module: {
            type: String,
            required: true
        },
        description: {
            type: String,
            default: ""
        },
        isSystemPermission: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export default mongoose.model("Permission", permissionSchema);
