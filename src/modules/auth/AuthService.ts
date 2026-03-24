import { prisma } from "@/database/Client";
import { hashPassword } from "@auth/utils/Password";
import { TokenService } from "@auth/TokenService";
import { EasyAuthError } from "@/utils/EasyAuthError";

export class AuthService {

    tokenService: TokenService;

    public constructor(ts: TokenService) {
        this.tokenService = ts;
    }

    async signup(input: { email: string; password: string; projectId: string; }) {

        const email = input.email.trim().toLowerCase();

        return prisma.$transaction(async (txn) => {

            const existingUser = await txn.user.findUnique({
                where: {
                    projectId_email: {
                        projectId: input.projectId,
                        email,
                    },
                },
            });

            if (existingUser) {
                throw new EasyAuthError("User already exists", 409);
            }

            const passwordHash = await hashPassword(input.password);

            const user = await txn.user.create({
                data: {
                    email,
                    projectId: input.projectId,
                },
            });

            await txn.credential.create({
                data: {
                    userId: user.id,
                    type: "PASSWORD",
                    identifier: email,
                    passwordHash,
                },
            });

            const refreshToken = this.tokenService.generateRefreshToken();
            const refreshTokenHash = this.tokenService.hashRefreshToken(refreshToken);

            const session = await txn.session.create({
                data: {
                    userId: user.id,
                    refreshTokenHash,
                    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                },
            });

            const accessToken = this.tokenService.generateAccessToken({
                sub: user.id,
                projectId: input.projectId,
                groups: [],
            });

            return {
                user,
                accessToken,
                refreshToken,
            };
        });
    }
}