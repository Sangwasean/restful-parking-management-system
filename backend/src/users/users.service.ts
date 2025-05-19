import {
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';
import { PaginationDto } from '../common/pagination.dto';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { UserRole } from './user.entity';
import { UpdateUserDto } from 'src/auth/dto/update-user.dto';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(registerDto: RegisterDto): Promise<User> {
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = this.usersRepository.create({
      ...registerDto,
      password: hashedPassword,
      role: UserRole.STANDARD,
      isApproved: false,
    });

    this.logger.log(`New user registration pending approval: ${user.email}`);
    return this.usersRepository.save(user);
  }

  async findAllPending(paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const [results, total] = await this.usersRepository.findAndCount({
      where: { isApproved: false },
      skip: (page - 1) * limit,
      take: limit,
    });

    return { results, total };
  }

  async approveUser(id: number): Promise<User> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) throw new NotFoundException('User not found');

    user.isApproved = true;
    this.logger.log(`User approved: ${user.email}`);
    return this.usersRepository.save(user);
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<{ results: User[]; total: number }> {
    const { page = 1, limit = 10 } = paginationDto;
    const [results, total] = await this.usersRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
    });
    return { results, total };
  }

  async searchUsers(
    filters: { name?: string; email?: string; phoneNumber?: string },
    paginationDto: PaginationDto,
  ): Promise<{ results: User[]; total: number }> {
    const { page = 1, limit = 10 } = paginationDto;
    const where: any = {};

    if (filters.name) {
      where.firstName = Like(`%${filters.name}%`);
      where.lastName = Like(`%${filters.name}%`);
    }
    if (filters.email) where.email = Like(`%${filters.email}%`);
    if (filters.phoneNumber)
      where.phoneNumber = Like(`%${filters.phoneNumber}%`);

    const [results, total] = await this.usersRepository.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
    });

    return { results, total };
  }

  async findByEmail(email: string): Promise<User | undefined> {
    const user = await this.usersRepository.findOne({
      where: { email },
    });
    return user || undefined;
  }

  async updateUser(
    id: number,
    updateUserDto: UpdateUserDto,
    currentUser: User,
  ): Promise<User> {
    if (Number(currentUser.id) !== id) {
      throw new ForbiddenException('You can only update your own account');
    } else {
      if (updateUserDto.email) {
        const existingUser = await this.usersRepository.findOne({
          where: { email: updateUserDto.email },
        });
        if (existingUser && existingUser.id !== id) {
          throw new ConflictException('Email already in use');
        }
      }

      await this.usersRepository.update(id, updateUserDto);
      const updatedUser = await this.usersRepository.findOneBy({ id });
      if (!updatedUser) {
        throw new NotFoundException('User not found after update');
      }
      return updatedUser;
    }
  }

  async remove(id: number): Promise<{ affected?: number }> {
    const result = await this.usersRepository.delete(id);

    // Handle null/undefined as 0 using nullish coalescing
    if ((result.affected ?? 0) === 0) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Convert null to undefined for cleaner API response
    return { affected: result.affected ?? undefined };
  }
}
