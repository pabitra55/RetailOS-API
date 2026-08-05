import User from "../models/user.model.js";
import ApiError from "../core/utils/api-error.js";
import {
    generateAccessToken,
    generateRefreshToken
} from "../core/middleware/jwt.js";
import { generateBusinessCode } from "../core/utils/business-code.js";
import * as businessService from "./business.service.js";
import * as roleService from "./role.service.js";
import * as userService from "./user.service.js";
import * as refreshTokenService from "./refreshToken.service.js";
import RefreshToken from "../models/refreshToken.model.js";
import { comparePassword } from "../core/middleware/password.js";

export const register = async (payload) => {
    // Determine owner email & phone from payload structure
    const ownerEmail = payload.owner?.email || payload.ownerEmail;
    const ownerPhone = payload.owner?.phoneNumber || payload.mobileNumber;
    const ownerFirstName = payload.owner?.firstName || payload.firstName;
    const ownerLastName = payload.owner?.lastName || payload.lastName || "";
    const ownerPassword = payload.owner?.password || payload.password;
    const businessEmail = payload.businessEmail || ownerEmail;
    const businessPhone = payload.businessPhone || ownerPhone || "";

    if (!ownerEmail) {
        throw new ApiError(400, "Owner email is required.");
    }
    if (!ownerPassword) {
        throw new ApiError(400, "Owner password is required.");
    }

    // Check if email already exists
    const userExists = await User.findOne({
        email: ownerEmail.toLowerCase()
    });

    if (userExists) {
        throw new ApiError(409, "Email is already registered.");
    }

    // 1. Create Business
    const business = await businessService.createBusiness({
        businessCode: generateBusinessCode(),
        businessName: payload.businessName,
        businessType: payload.businessType,
        email: businessEmail,
        phoneNumber: businessPhone,
        country: payload.country,
        currency: payload.currency,
        timezone: payload.timezone || "UTC",
        taxSettings: payload.taxSettings || { gstEnabled: true, gstNumber: "" }
    });

    // 2. Create Default Roles
    const roles = await roleService.createDefaultRoles(business._id);

    // 3. Find Owner Role
    const ownerRole = roles.find(role => role.roleCode === "OWNER") || roles[0];

    // 4. Create Owner User
    const owner = await userService.createOwner({
        businessId: business._id,
        roleId: ownerRole._id,
        firstName: ownerFirstName,
        lastName: ownerLastName,
        email: ownerEmail,
        password: ownerPassword,
        phoneNumber: ownerPhone
    });

    // 5. Generate JWT Tokens
    const accessToken = generateAccessToken({
        userId: owner._id,
        businessId: business._id,
        roleId: owner.roleId
    });

    const refreshToken = generateRefreshToken({
        userId: owner._id
    });

    // 6. Save Refresh Token
    await refreshTokenService.saveRefreshToken(owner._id, refreshToken);

    return {
        business: {
            id: business._id,
            businessCode: business.businessCode,
            businessName: business.businessName,
            businessType: business.businessType,
            currency: business.currency
        },
        user: {
            id: owner._id,
            firstName: owner.firstName,
            lastName: owner.lastName,
            email: owner.email
        },
        accessToken,
        refreshToken
    };
};

export const login = async ({ email, password }) => {
    // Find user and explicitly select password (select: false in schema)
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user) {
        throw new ApiError(401, "Invalid email or password.");
    }

    if (user.status === "INACTIVE") {
        throw new ApiError(403, "Your account has been deactivated. Please contact support.");
    }

    if (user.status === "LOCKED") {
        throw new ApiError(403, "Your account is locked due to multiple failed login attempts. Please contact support.");
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid email or password.");
    }

    // Update last login timestamp
    await User.findByIdAndUpdate(user._id, { lastLogin: new Date() });

    // Revoke old refresh tokens for this user
    await RefreshToken.deleteMany({ userId: user._id });

    // Generate new tokens
    const accessToken = generateAccessToken({
        userId: user._id,
        businessId: user.businessId,
        roleId: user.roleId
    });

    const refreshToken = generateRefreshToken({
        userId: user._id
    });

    await refreshTokenService.saveRefreshToken(user._id, refreshToken);

    return {
        user: {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            businessId: user.businessId,
            roleId: user.roleId
        },
        accessToken,
        refreshToken
    };
};


export const resetPassword = async ({ email, password }) => {
    // Check if email exists
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Hash and update password
    const hashedPassword = await hashPassword(password);
    user.password = hashedPassword;
    await user.save();

    // Revoke all refresh tokens for this user
    await RefreshToken.deleteMany({ userId: user._id });

    return {
        message: "Password reset successful. Please login with your new password."
    };
} 