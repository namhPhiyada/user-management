import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull, ILike } from 'typeorm';
import { User } from '../../domain/entities/user.entity';
import { IUserRepository } from '../../domain/repositories/user-repository.interface';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async create(userData: Partial<User>): Promise<User> {
    const user = this.userRepo.create(userData);
    return this.userRepo.save(user);
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepo.findOne({
      where: { id, deletedAt: IsNull() },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOne({
      where: { email, deletedAt: IsNull() },
    });
  }

  async search(
    query: string,
    start: number,
    limit: number,
  ): Promise<[User[], number]> {
    const where = query
      ? [
          { name: ILike(`%${query}%`), deletedAt: IsNull() },
          { email: ILike(`%${query}%`), deletedAt: IsNull() },
        ]
      : { deletedAt: IsNull() };

    return this.userRepo.findAndCount({
      where,
      skip: start,
      take: limit,
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: string, data: Partial<User>): Promise<User | null> {
    const user = await this.findById(id);
    if (!user) return null;

    Object.assign(user, data);
    return this.userRepo.save(user);
  }

  async softDelete(id: string): Promise<boolean> {
    const user = await this.findById(id);
    if (!user) return false;

    user.deletedAt = new Date();
    await this.userRepo.save(user);
    return true;
  }
}
