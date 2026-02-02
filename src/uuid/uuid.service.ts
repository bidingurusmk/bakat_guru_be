import { Injectable } from '@nestjs/common';
import { v4 as uuidV4 } from 'uuid';

@Injectable()
export class UuidService {
    generateUuid(): string {
        return uuidV4()
    }
}
