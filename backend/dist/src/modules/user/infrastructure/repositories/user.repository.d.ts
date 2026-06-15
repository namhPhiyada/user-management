import { Repository } from 'typeorm';
import { User } from '../../domain/entities/user.entity';
import { IUserRepository } from '../../domain/repositories/user-repository.interface';
export declare class UserRepository implements IUserRepository {
    private readonly userRepo;
    constructor(userRepo: Repository<User>);
    create(userData: Partial<User>): Promise<User>;
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    search(query: string, start: number, limit: number): Promise<[User[], number]>;
    update(id: string, data: Partial<User>): Promise<User | null>;
    softDelete(id: string): Promise<boolean>;
}
