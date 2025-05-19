import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
// import { Vehicle } from '../vehicles/vehicle.entity';
// import { Booking } from '../bookings/booking.entity';

export enum UserRole {
  ADMIN = 'ROLE_ADMIN',
  STANDARD = 'ROLE_STANDARD',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phoneNumber: string;

  @Column()
  nationality: string;

  @Column({ unique: true })
  nationalId: string;

  @Column()
  address: string;

  @Column({length:100})
  password: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.STANDARD })
  role: UserRole;

  @Column({ default: false })
  isApproved: boolean;

  // @OneToMany(() => Vehicle, vehicle => vehicle.user)
  // vehicles: Vehicle[];

  // @OneToMany(() => Booking, booking => booking.user)
  // bookings: Booking[];
}