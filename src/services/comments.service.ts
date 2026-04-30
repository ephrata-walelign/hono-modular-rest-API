import { prisma } from '../db';

export const createComment = async (data: any) => {
  return await prisma.comment.create({ data });
};

export const getComments = async () => {
  return await prisma.comment.findMany();
};

export const getCommentsByPost = async (postId: string) => {
  return await prisma.comment.findMany({
    where: { postId },
  });
};