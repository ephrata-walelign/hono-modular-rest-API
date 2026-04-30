import { prisma } from '../db';

export const createPost = async (data: any) => {
  return await prisma.post.create({ data });
};

export const getPosts = async () => {
  return await prisma.post.findMany();
};

export const getPostsByUser = async (userId: string) => {
  return await prisma.post.findMany({
    where: { userId },
  });
};
