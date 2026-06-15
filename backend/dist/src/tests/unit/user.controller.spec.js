"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const user_controller_1 = require("../../modules/user/presentation/controllers/user.controller");
const user_service_1 = require("../../modules/user/application/services/user.service");
describe('UserController', () => {
    let controller;
    let mockUserService;
    const mockUser = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'John Doe',
        age: 25,
        email: 'john@example.com',
        avatarUrl: null,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
        deletedAt: null,
    };
    beforeEach(async () => {
        mockUserService = {
            createUser: jest.fn(),
            getUserById: jest.fn(),
            searchUsers: jest.fn(),
            updateUser: jest.fn(),
            deleteUser: jest.fn(),
        };
        const module = await testing_1.Test.createTestingModule({
            controllers: [user_controller_1.UserController],
            providers: [
                {
                    provide: user_service_1.UserService,
                    useValue: mockUserService,
                },
            ],
        }).compile();
        controller = module.get(user_controller_1.UserController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    describe('createUser', () => {
        it('should create and return a new user', async () => {
            const dto = {
                name: 'John Doe',
                age: 25,
                email: 'john@example.com',
            };
            mockUserService.createUser.mockResolvedValue(mockUser);
            const result = await controller.createUser(dto);
            expect(result).toEqual(mockUser);
            expect(mockUserService.createUser).toHaveBeenCalledWith(dto);
        });
        it('should pass avatarUrl when provided', async () => {
            const dto = {
                name: 'John Doe',
                age: 25,
                email: 'john@example.com',
                avatarUrl: 'https://example.com/avatar.jpg',
            };
            const userWithAvatar = { ...mockUser, avatarUrl: dto.avatarUrl };
            mockUserService.createUser.mockResolvedValue(userWithAvatar);
            const result = await controller.createUser(dto);
            expect(result.avatarUrl).toBe('https://example.com/avatar.jpg');
        });
    });
    describe('getUserById', () => {
        it('should return user by id', async () => {
            mockUserService.getUserById.mockResolvedValue(mockUser);
            const result = await controller.getUserById(mockUser.id);
            expect(result).toEqual(mockUser);
            expect(mockUserService.getUserById).toHaveBeenCalledWith(mockUser.id);
        });
    });
    describe('searchUsers', () => {
        it('should search users with default pagination', async () => {
            const searchResult = { data: [mockUser], total: 1 };
            mockUserService.searchUsers.mockResolvedValue(searchResult);
            const result = await controller.searchUsers({});
            expect(result).toEqual(searchResult);
            expect(mockUserService.searchUsers).toHaveBeenCalledWith('', 0, 10);
        });
        it('should search users with custom query and pagination', async () => {
            const searchResult = { data: [mockUser], total: 1 };
            mockUserService.searchUsers.mockResolvedValue(searchResult);
            const result = await controller.searchUsers({
                q: 'john',
                start: '5',
                limit: '20',
            });
            expect(result).toEqual(searchResult);
            expect(mockUserService.searchUsers).toHaveBeenCalledWith('john', 5, 20);
        });
        it('should return empty data when no results', async () => {
            const searchResult = { data: [], total: 0 };
            mockUserService.searchUsers.mockResolvedValue(searchResult);
            const result = await controller.searchUsers({ q: 'nonexistent' });
            expect(result.data).toHaveLength(0);
            expect(result.total).toBe(0);
        });
    });
    describe('updateUser', () => {
        it('should update and return the user', async () => {
            const dto = { name: 'Jane Doe' };
            const updatedUser = { ...mockUser, name: 'Jane Doe' };
            mockUserService.updateUser.mockResolvedValue(updatedUser);
            const result = await controller.updateUser(mockUser.id, dto);
            expect(result.name).toBe('Jane Doe');
            expect(mockUserService.updateUser).toHaveBeenCalledWith(mockUser.id, dto);
        });
        it('should allow partial updates', async () => {
            const dto = { age: 30 };
            const updatedUser = { ...mockUser, age: 30 };
            mockUserService.updateUser.mockResolvedValue(updatedUser);
            const result = await controller.updateUser(mockUser.id, dto);
            expect(result.age).toBe(30);
            expect(result.name).toBe('John Doe');
        });
    });
    describe('deleteUser', () => {
        it('should soft delete and return success message', async () => {
            const deleteResult = { message: 'User deleted successfully' };
            mockUserService.deleteUser.mockResolvedValue(deleteResult);
            const result = await controller.deleteUser(mockUser.id);
            expect(result).toEqual(deleteResult);
            expect(mockUserService.deleteUser).toHaveBeenCalledWith(mockUser.id);
        });
    });
});
//# sourceMappingURL=user.controller.spec.js.map