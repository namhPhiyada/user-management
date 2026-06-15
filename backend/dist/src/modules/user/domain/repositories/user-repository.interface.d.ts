import { User } from '../entities/user.entity';
export interface IUserRepository {
    create(user: Partial<User>): Promise<User>;
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    search(query: string, start: number, limit: number): Promise<[User[], number]>;
    update(id: string, data: Partial<User>): Promise<User | null>;
    softDelete(id: string): Promise<boolean>;
}
export declare const USER_REPOSITORY = "USER_REPOSITORY";
