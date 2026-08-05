import mongoose from "mongoose";

const businessSchema = new mongoose.Schema(
    {
        businessCode: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        businessName: {
            type: String,
            required: true,
            trim: true
        },
        businessType: {
            type: String,
            required: true
        },
        timezone: {
            type: String,
            default: "UTC"
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        phoneNumber: {
            type: String,
            default: ""
        },
        country: {
            type: String,
            required: true
        },
        currency: {
            type: String,
            required: true
        },
        taxSettings: {
            gstEnabled: {
                type: Boolean,
                default: true
            },
            gstNumber: {
                type: String,
                default: ""
            }
        },
        subscription: {
            plan: {
                type: String,
                default: "FREE"
            },
            status: {
                type: String,
                default: "ACTIVE"
            },
            expiresOn: Date
        },
        isEmailVerified: {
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

export default mongoose.model("Business", businessSchema);
