// Logika bisnis untuk registrasi dan login.
// =================================================================
import { prisma } from '../../config/db';
import { type User, Role } from '@prisma/client';
import bcrypt from 'bcrypt';
import { generateToken } from '../../utils/jwt';

export const registerUser = async (data: any): Promise<Omit<User, 'password'>> => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  const user = await prisma.user.create({ data: { ...data, password: hashedPassword, role: data.role || Role.USER } });
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

export const loginUser = async (data: any): Promise<{ user: Omit<User, 'password'>, token: string } | null> => {
  const user = await prisma.user.findUnique({ where: { email: data.email } });
  if (!user || !(await bcrypt.compare(data.password, user.password))) return null;
  const token = generateToken({ id: user.id, role: user.role });
  const { password, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, token };
};