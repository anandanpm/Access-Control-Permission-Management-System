import jwt from 'jsonwebtoken';

export interface TokenPayload {
    userId: string;
    email: string;
    isAdmin: boolean;
}

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-in-production';


export const generateToken = (payload: TokenPayload): string => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' } as any);
};

export const verifyToken = (token: string): TokenPayload => {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
};
