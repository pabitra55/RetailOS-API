import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        businessId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Business",
            required: true
        },

        roleId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Role",
            required: true
        },

        firstName: {
            type: String,
            required: true,
            trim: true
        },

        lastName: {
            type: String,
            trim: true
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            unique: true
        },

        password: {
            type: String,
            required: true,
            select: false
        },

        phoneNumber: {
            type: String
        },

        profileImage: {
            type: String,
            default: null
        },

        status: {
            type: String,
            enum: [
                "ACTIVE",
                "INACTIVE",
                "LOCKED"
            ],
            default: "ACTIVE"
        },

        emailVerified: {
            type: Boolean,
            default: false
        },

        failedLoginAttempts: {
            type: Number,
            default: 0
        },

        lastLogin: {
            type: Date
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

// Virtual field — not stored in DB, used only for validation
userSchema.virtual("confirmPassword")
    .get(function () {
        return this._confirmPassword;
    })
    .set(function (value) {
        this._confirmPassword = value;
    });

// Pre-validate hook: runs before Mongoose required/type checks
userSchema.pre("validate", function (next) {
    if (this._confirmPassword !== undefined && this.password !== this._confirmPassword) {
        this.invalidate("password", "Password and confirm password do not match.");
    }
    next();
});

export default mongoose.model("User", userSchema);
