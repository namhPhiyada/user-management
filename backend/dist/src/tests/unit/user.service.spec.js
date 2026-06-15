"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const common_1 = require("@nestjs/common");
const user_service_1 = require("../../modules/user/application/services/user.service");
const user_repository_interface_1 = require("../../modules/user/domain/repositories/user-repository.interface");
describe('UserService', () => {
    let service;
    let mockUserRepository;
    const mockUser = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'John Doe',
        age: 25,
        email: 'john@example.com',
        avatarUrl: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
    };
    beforeEach(async () => {
        mockUserRepository = {
            create: jest.fn(),
            findById: jest.fn(),
            findByEmail: jest.fn(),
            search: jest.fn(),
            update: jest.fn(),
            softDelete: jest.fn(),
        };
        const module = await testing_1.Test.createTestingModule({
            providers: [
                user_service_1.UserService,
                {
                    provide: user_repository_interface_1.USER_REPOSITORY,
                    useValue: mockUserRepository,
                },
            ],
        }).compile();
        service = module.get(user_service_1.UserService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    describe('createUser', () => {
        it('should create a user successfully', async () => {
            mockUserRepository.findByEmail.mockResolvedValue(null);
            mockUserRepository.create.mockResolvedValue(mockUser);
            const result = await service.createUser({
                name: 'John Doe',
                age: 25,
                email: 'john@example.com',
            });
            expect(result).toEqual(mockUser);
            expect(mockUserRepository.findByEmail).toHaveBeenCalledWith('john@example.com');
            expect(mockUserRepository.create).toHaveBeenCalled();
        });
        it('should throw ConflictException if email already exists', async () => {
            mockUserRepository.findByEmail.mockResolvedValue(mockUser);
            await expect(service.createUser({
                name: 'John Doe',
                age: 25,
                email: 'john@example.com',
            })).rejects.toThrow(common_1.ConflictException);
        });
    });
    describe('getUserById', () => {
        it('should return user by id', async () => {
            mockUserRepository.findById.mockResolvedValue(mockUser);
            const result = await service.getUserById(mockUser.id);
            expect(result).toEqual(mockUser);
        });
        it('should throw NotFoundException if user not found', async () => {
            mockUserRepository.findById.mockResolvedValue(null);
            await expect(service.getUserById('non-existent-id')).rejects.toThrow(common_1.NotFoundException);
        });
    });
    describe('searchUsers', () => {
        it('should return users with total count', async () => {
            mockUserRepository.search.mockResolvedValue([[mockUser], 1]);
            const result = await service.searchUsers('john', 0, 10);
            expect(result).toEqual({ data: [mockUser], total: 1 });
            expect(mockUserRepository.search).toHaveBeenCalledWith('john', 0, 10);
        });
        it('should return empty result when no users found', async () => {
            mockUserRepository.search.mockResolvedValue([[], 0]);
            const result = await service.searchUsers('unknown', 0, 10);
            expect(result).toEqual({ data: [], total: 0 });
        });
    });
    describe('updateUser', () => {
        it('should update user successfully', async () => {
            const updatedUser = { ...mockUser, name: 'Jane Doe' };
            mockUserRepository.findByEmail.mockResolvedValue(null);
            mockUserRepository.update.mockResolvedValue(updatedUser);
            const result = await service.updateUser(mockUser.id, { name: 'Jane Doe' });
            expect(result.name).toBe('Jane Doe');
        });
        it('should throw NotFoundException if user not found', async () => {
            mockUserRepository.update.mockResolvedValue(null);
            await expect(service.updateUser('non-existent-id', { name: 'Jane' })).rejects.toThrow(common_1.NotFoundException);
        });
        it('should throw ConflictException if email belongs to another user', async () => {
            const anotherUser = { ...mockUser, id: 'different-id' };
            mockUserRepository.findByEmail.mockResolvedValue(anotherUser);
            await expect(service.updateUser(mockUser.id, { email: 'john@example.com' })).rejects.toThrow(common_1.ConflictException);
        });
    });
    describe('deleteUser', () => {
        it('should soft delete user successfully', async () => {
            mockUserRepository.softDelete.mockResolvedValue(true);
            const result = await service.deleteUser(mockUser.id);
            expect(result).toEqual({ message: 'User deleted successfully' });
        });
        it('should throw BadRequestException if user not found or already deleted', async () => {
            mockUserRepository.softDelete.mockResolvedValue(false);
            await expect(service.deleteUser('non-existent-id')).rejects.toThrow(common_1.BadRequestException);
        });
    });
});
//# sourceMappingURL=user.service.spec.js.map