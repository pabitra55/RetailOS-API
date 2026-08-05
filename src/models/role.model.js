import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
    {
        businessId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Business',
            required: true
        },
        roleName: {
            type: String,
            required: true,
            trim: true
        },
        roleCode: {
            type: String,
            required: true,
            uppercase: true
        },
        description: {
            type: String,
            default: ""
        },
        isSystemRole: {
            type: Boolean,
            default: false
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

roleSchema.index({
    businessId: 1,
    roleCode: 1
}, {
    unique: true
});

export default mongoose.model("Role", roleSchema);
