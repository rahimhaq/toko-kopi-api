// Logika bisnis untuk Order.
// =================================================================
import { prisma } from '../../config/db';
import { type Prisma, OrderStatus, type Product } from '@prisma/client';
const POINT_CONVERSION_RATE = 1000;
type PrismaTransactionClient = Prisma.TransactionClient;
export const createOrder = async (userId: string, items: { productId: string; quantity: number }[]) => {
  return prisma.$transaction(async (tx: PrismaTransactionClient) => {
    const productIds = items.map(item => item.productId);
    const products = await tx.product.findMany({ where: { id: { in: productIds }, deletedAt: null } });
    if (products.length !== productIds.length) throw new Error("One or more products not found.");
    let totalPrice = 0;
    for (const item of items) {
      const product = products.find((p: Product) => p.id === item.productId)!;
      if (product.stock < item.quantity) throw new Error(`Insufficient stock for ${product.name}.`);
      totalPrice += product.price * item.quantity;
      await tx.product.update({ where: { id: item.productId }, data: { stock: { decrement: item.quantity } } });
    }
    const order = await tx.order.create({ data: { userId, totalPrice, status: OrderStatus.PAID, orderItems: { create: items.map(item => ({ productId: item.productId, quantity: item.quantity, price: products.find((p: Product) => p.id === item.productId)!.price })) } }, include: { orderItems: true } });
    const pointsEarned = Math.floor(totalPrice / POINT_CONVERSION_RATE);
    if (pointsEarned > 0) await tx.user.update({ where: { id: userId }, data: { points: { increment: pointsEarned } } });
    return order;
  });
};
export const getMyOrders = async (userId: string) => prisma.order.findMany({ where: { userId }, include: { orderItems: { include: { product: { select: { name: true, imageUrl: true } } } } }, orderBy: { createdAt: 'desc' } });
export const getAllOrders = async () => prisma.order.findMany({ include: { user: { select: { id: true, name: true, email: true } }, orderItems: { include: { product: { select: { name: true } } } } }, orderBy: { createdAt: 'desc' } });

export const getOrdersGroupedByUser = async () => {
  // 1. Ambil semua order, sertakan detail user dan item
  const allOrders = await prisma.order.findMany({
    include: {
      user: { select: { id: true, name: true, email: true } },
      orderItems: { include: { product: { select: { name: true } } } },
    },
    orderBy: {
      userId: 'asc', // Urutkan berdasarkan userId agar mudah dikelompokkan
    },
  });

  if (allOrders.length === 0) {
    return [];
  }

  // 2. Gunakan Map untuk mengelompokkan order berdasarkan userId
  const groupedOrders = new Map();

  allOrders.forEach((order) => {
    const { user, ...orderDetails } = order;
    
    // Jika user belum ada di Map, buat entri baru
    if (!groupedOrders.has(user.id)) {
      groupedOrders.set(user.id, {
        user: user,
        orders: [],
        totalOrders: 0,
      });
    }

    // Tambahkan order ke dalam grup user yang sesuai
    const userGroup = groupedOrders.get(user.id);
    userGroup.orders.push(orderDetails);
    userGroup.totalOrders += 1;
  });

  // 3. Konversi Map menjadi array untuk respons JSON
  return Array.from(groupedOrders.values());
};

export const getOrdersByUserId = async (userId: string) => {
  // Cukup gunakan fungsi yang sama dengan getMyOrders, tapi dengan userId dari parameter
  return prisma.order.findMany({
    where: { userId }, // Mencari order berdasarkan userId yang diberikan
    include: {
      orderItems: {
        include: { product: { select: { name: true, imageUrl: true } } },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
};