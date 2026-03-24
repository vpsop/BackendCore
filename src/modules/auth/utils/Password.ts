import argon2 from "argon2";

/**
 * Hashes the password using argon2id
 * @param password 
 * @returns 
 */
export const hashPassword = async (password: string) => {
    return argon2.hash(password, {
        type: argon2.argon2id,
        memoryCost: 2 ** 16,
        timeCost: 3,
        parallelism: 2,
    });
};

/**
 * 
 * @param hash 
 * @param password 
 * @returns 
 */
export const verifyPassword = async (hash: string, password: string) => {
    return argon2.verify(hash, password);
};