import jwt from "jsonwebtoken";
import crypto from "crypto";

import { TokenPayload } from "@auth/types";
import { ENV } from "@/config/Env";

export class TokenService {

    readonly secret: string = ENV.JWT_SECRET;
    readonly expiresIn: number = ENV.ACCESS_TOKEN_EXPIRY;

    public generateAccessToken(payload: TokenPayload) {
        return jwt.sign(payload, this.secret, {
            expiresIn: this.expiresIn,
        });
    }

    public generateRefreshToken(): string {
        return crypto.randomBytes(32).toString("hex");
    }

    public hashRefreshToken(token: string): string {
        return crypto.createHash("sha256").update(token).digest("hex");
    }
};