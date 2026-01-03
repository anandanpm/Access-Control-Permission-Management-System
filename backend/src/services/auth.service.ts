import { UserRepository } from '../repositories/user.repository';
import { hashPassword, comparePassword } from '../utils/password.util';
import { generateToken } from '../utils/jwt.util';
import { AuditLogRepository } from '../repositories/audit-log.repository';

export class AuthService {
    private userRepository: UserRepository;
    private auditLogRepository: AuditLogRepository;

    constructor() {
        this.userRepository = new UserRepository();
        this.auditLogRepository = new AuditLogRepository();
    }

    async register(email: string, password: string, name: string): Promise<{ user: any; token: string }> {
        const existingUser = await this.userRepository.findByEmail(email);
        if (existingUser) {
            throw new Error('User already exists with this email');
        }

        const hashedPassword = await hashPassword(password);
        const user = await this.userRepository.create({
            email,
            password: hashedPassword,
            name,
            isAdmin: false,
        });

        // Create audit log
        await this.auditLogRepository.create({
            userId: user._id,
            action: 'REGISTER',
            resource: 'USER',
            resourceId: user._id.toString(),
            changes: { email, name },
        });

        const token = generateToken({
            userId: user._id.toString(),
            email: user.email,
            isAdmin: user.isAdmin,
        });

        const userResponse = user.toObject();
        delete (userResponse as any).password;

        return { user: userResponse, token };
    }

    async login(email: string, password: string): Promise<{ user: any; token: string }> {
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isPasswordValid = await comparePassword(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }

        // Create audit log
        await this.auditLogRepository.create({
            userId: user._id,
            action: 'LOGIN',
            resource: 'USER',
            resourceId: user._id.toString(),
            changes: {},
        });

        const token = generateToken({
            userId: user._id.toString(),
            email: user.email,
            isAdmin: user.isAdmin,
        });

        const userResponse = user.toObject();
        delete (userResponse as any).password;

        return { user: userResponse, token };
    }
}
