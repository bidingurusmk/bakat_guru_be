import { Injectable } from '@nestjs/common';
import { compare, hash } from 'bcrypt';

@Injectable()
export class BcryptService {
    async hashPassword(plainText: string): Promise<string> {
        const saltRound = 10
        return await hash(plainText, saltRound)
    }

    async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
        return await compare(password, hashedPassword)
    }
}
