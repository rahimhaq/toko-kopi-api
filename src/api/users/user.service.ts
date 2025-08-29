import { prisma } from '../../config/db';
import { type Prisma } from '@prisma/client';
type PrismaTransactionClient = Prisma.TransactionClient;
export const transferPoints = async (senderId: string, recipientEmail: string, amount: number) => {
  return prisma.$transaction(async (tx: PrismaTransactionClient) => {
    const sender = await tx.user.findUnique({ where: { id: senderId } });
    if (!sender) throw new Error('Sender not found.');
    if (sender.points < amount) throw new Error('Insufficient points');
    const recipient = await tx.user.findUnique({ where: { email: recipientEmail } });
    if (!recipient) throw new Error('Recipient not found.');
    if (sender.id === recipient.id) throw new Error('Cannot transfer points to yourself.');
    await tx.user.update({ where: { id: senderId }, data: { points: { decrement: amount } } });
    const updatedRecipient = await tx.user.update({ where: { id: recipient.id }, data: { points: { increment: amount } } });
    return { message: `Transferred ${amount} points to ${recipient.name}.`, recipientNewBalance: updatedRecipient.points };
  });
};
export const updateUserProfilePicture = async (userId: string, filePath: string) => prisma.user.update({ where: { id: userId }, data: { profilePicture: filePath } });
export const getMyProfile = async (userId: string) => {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, email: true, name: true, profilePicture: true, points: true, role: true, createdAt: true } });
  if (!user) throw new Error("User profile not found");
  return user;
};