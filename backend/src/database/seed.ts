import { dataSourceConfig } from '../typeorm.config';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../users/user.entity';
import { DataSource } from 'typeorm';

async function seedAdmin() {
  const dataSource = new DataSource(dataSourceConfig);
  await dataSource.initialize();

  const admin = new User();
  admin.firstName = 'sean';
  admin.lastName = 'Hirwa';
  admin.email = 'kdsean11@gmail.com';
  admin.password = await bcrypt.hash('Kdsean@12.', 10);
  admin.role = UserRole.ADMIN;
  admin.nationality = 'Rwanda';
  admin.address = 'kamonyi/Rwanda';
  admin.phoneNumber = '0795975281';
  admin.nationalId = '1234567890';
  admin.isApproved = true;

  await dataSource.getRepository(User).save(admin);
  console.log('Admin user created');

  await dataSource.destroy();
}

seedAdmin();
