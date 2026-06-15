import { IUserRepository } from '../../domain/repositories/user-repository.interface';
import { User } from '../../domain/entities/user.entity';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
export declare class UserService {
    private readonly userRepository;
    constructor(userRepository: IUserRepository);
    createUser(dto: CreateUserDto): Promise<User>;
    getUserById(id: string): Promise<User>;
    searchUsers(query?: string, start?: number, limit?: number): Promise<{
        data: User[];
        total: number;
    }>;
    updateUser(id: string, dto: UpdateUserDto): Promise<User>;
    deleteUser(id: string): Promise<{
        message: string;
    }>;
}
