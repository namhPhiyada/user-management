"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_repository_1 = require("../../modules/user/infrastructure/repositories/user.repository");
const user_entity_1 = require("../../modules/user/domain/entities/user.entity");
describe('UserRepository', () => {
    let userRepository;
    let mockTypeOrmRepo;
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
        mockTypeOrmRepo = {
            create: jest.fn(),
            save: jest.fn(),
            findOne: jest.fn(),
            findAndCount: jest.fn(),
        };
        const module = await testing_1.Test.createTestingModule({
            providers: [
                user_repository_1.UserRepository,
                {
                    provide: (0, typeorm_1.getRepositoryToken)(user_entity_1.User),
                    useValue: mockTypeOrmRepo,
                },
            ],
        }).compile();
        userRepository = module.get(user_repository_1.UserRepository);
    });
    it('should be defined', () => {
        expect(userRepository).toBeDefined();
    });
    describe('create', () => {
        it('should create and save a user', async () => {
            const userData = { name: 'John Doe', age: 25, email: 'john@example.com' };
            mockTypeOrmRepo.create.mockReturnValue(mockUser);
            mockTypeOrmRepo.save.mockResolvedValue(mockUser);
            const result = await userRepository.create(userData);
            expect(result).toEqual(mockUser);
            expect(mockTypeOrmRepo.create).toHaveBeenCalledWith(userData);
            expect(mockTypeOrmRepo.save).toHaveBeenCalledWith(mockUser);
        });
    });
    describe('findById', () => {
        it('should find user by id excluding soft-deleted', async () => {
            mockTypeOrmRepo.findOne.mockResolvedValue(mockUser);
            const result = await userRepository.findById(mockUser.id);
            expect(result).toEqual(mockUser);
            expect(mockTypeOrmRepo.findOne).toHaveBeenCalledWith({
                where: { id: mockUser.id, deletedAt: (0, typeorm_2.IsNull)() },
            });
        });
        it('should return null if user not found', async () => {
            mockTypeOrmRepo.findOne.mockResolvedValue(null);
            const result = await userRepository.findById('non-existent');
            expect(result).toBeNull();
        });
    });
    describe('findByEmail', () => {
        it('should find user by email excluding soft-deleted', async () => {
            mockTypeOrmRepo.findOne.mockResolvedValue(mockUser);
            const result = await userRepository.findByEmail('john@example.com');
            expect(result).toEqual(mockUser);
            expect(mockTypeOrmRepo.findOne).toHaveBeenCalledWith({
                where: { email: 'john@example.com', deletedAt: (0, typeorm_2.IsNull)() },
            });
        });
        it('should return null if email not found', async () => {
            mockTypeOrmRepo.findOne.mockResolvedValue(null);
            const result = await userRepository.findByEmail('notfound@example.com');
            expect(result).toBeNull();
        });
    });
    describe('search', () => {
        it('should search with keyword using ILike on name and email', async () => {
            mockTypeOrmRepo.findAndCount.mockResolvedValue([[mockUser], 1]);
            const result = await userRepository.search('john', 0, 10);
            expect(result).toEqual([[mockUser], 1]);
            expect(mockTypeOrmRepo.findAndCount).toHaveBeenCalledWith({
                where: [
                    { name: (0, typeorm_2.ILike)('%john%'), deletedAt: (0, typeorm_2.IsNull)() },
                    { email: (0, typeorm_2.ILike)('%john%'), deletedAt: (0, typeorm_2.IsNull)() },
                ],
                skip: 0,
                take: 10,
                order: { createdAt: 'DESC' },
            });
        });
        it('should search without keyword (list all non-deleted)', async () => {
            mockTypeOrmRepo.findAndCount.mockResolvedValue([[mockUser], 1]);
            const result = await userRepository.search('', 0, 10);
            expect(result).toEqual([[mockUser], 1]);
            expect(mockTypeOrmRepo.findAndCount).toHaveBeenCalledWith({
                where: { deletedAt: (0, typeorm_2.IsNull)() },
                skip: 0,
                take: 10,
                order: { createdAt: 'DESC' },
            });
        });
        it('should handle pagination correctly', async () => {
            mockTypeOrmRepo.findAndCount.mockResolvedValue([[], 0]);
            await userRepository.search('', 20, 5);
            expect(mockTypeOrmRepo.findAndCount).toHaveBeenCalledWith(expect.objectContaining({ skip: 20, take: 5 }));
        });
    });
    describe('update', () => {
        it('should update user if found', async () => {
            const updatedUser = { ...mockUser, name: 'Jane Doe' };
            mockTypeOrmRepo.findOne.mockResolvedValue(mockUser);
            mockTypeOrmRepo.save.mockResolvedValue(updatedUser);
            const result = await userRepository.update(mockUser.id, { name: 'Jane Doe' });
            expect(result).toEqual(updatedUser);
            expect(mockTypeOrmRepo.save).toHaveBeenCalled();
        });
        it('should return null if user not found', async () => {
            mockTypeOrmRepo.findOne.mockResolvedValue(null);
            const result = await userRepository.update('non-existent', { name: 'Jane' });
            expect(result).toBeNull();
            expect(mockTypeOrmRepo.save).not.toHaveBeenCalled();
        });
    });
    describe('softDelete', () => {
        it('should set deletedAt and return true', async () => {
            mockTypeOrmRepo.findOne.mockResolvedValue({ ...mockUser });
            mockTypeOrmRepo.save.mockResolvedValue({ ...mockUser, deletedAt: new Date() });
            const result = await userRepository.softDelete(mockUser.id);
            expect(result).toBe(true);
            expect(mockTypeOrmRepo.save).toHaveBeenCalledWith(expect.objectContaining({ deletedAt: expect.any(Date) }));
        });
        it('should return false if user not found', async () => {
            mockTypeOrmRepo.findOne.mockResolvedValue(null);
            const result = await userRepository.softDelete('non-existent');
            expect(result).toBe(false);
            expect(mockTypeOrmRepo.save).not.toHaveBeenCalled();
        });
    });
});
//# sourceMappingURL=user.repository.spec.js.map