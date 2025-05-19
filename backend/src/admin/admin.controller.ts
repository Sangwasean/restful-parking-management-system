import {
  Controller,
  Get,
  Patch,
  Query,
  Param,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { PaginationDto } from '../common/pagination.dto';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@ApiBearerAuth()
@ApiTags('Admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly usersService: UsersService) {}

  @Get('users/pending')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get pending user approvals' })
  async getPendingUsers(@Query() paginationDto: PaginationDto) {
    return this.usersService.findAllPending(paginationDto);
  }

  @Patch('users/:id/approve')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Approve a user registration' })
  async approveUser(@Param('id') id: number) {
    return this.usersService.approveUser(id);
  }

  // ... other admin endpoints
}
