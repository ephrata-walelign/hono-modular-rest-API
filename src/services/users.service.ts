import { prisma } from '../db';

export const createUser = async (data: any) => {
  return await prisma.user.create({ data });
};

export const getUsers = async () => {
  return await prisma.user.findMany();
};