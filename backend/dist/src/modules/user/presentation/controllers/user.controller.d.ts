import { UserService } from '../../application/services/user.service';
import { CreateUserDto } from '../../application/dto/create-user.dto';
import { UpdateUserDto } from '../../application/dto/update-user.dto';
import { SearchUserDto } from '../../application/dto/search-user.dto';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    createUser(dto: CreateUserDto): Promise<import("../../domain/entities/user.entity").User>;
    getUserById(userId: string): Promise<import("../../domain/entities/user.entity").User>;
    searchUsers(searchDto: SearchUserDto): Promise<{
        data: import("../../domain/entities/user.entity").User[];
        total: number;
    }>;
    updateUser(userId: string, dto: UpdateUserDto): Promise<import("../../domain/entities/user.entity").User>;
    deleteUser(userId: string): Promise<{
        message: string;
    }>;
}
