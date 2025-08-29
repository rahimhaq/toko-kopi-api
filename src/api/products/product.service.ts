// Logika bisnis untuk Produk.
// =================================================================
import { prisma } from '../../config/db';
import { type Prisma } from '@prisma/client';

export const createProduct = async (data: any, imageUrl?: string) => {
  const productData = {
    ...data,
    price: parseInt(data.price, 10),
    stock: parseInt(data.stock, 10),
    imageUrl,
  };
  return prisma.product.create({ data: productData });
};

export const updateProduct = async (id: string, data: any, imageUrl?: string) => {
  // Membuat objek data yang akan diupdate
  const updateData: { [key: string]: any } = { ...data };

  // Konversi price ke integer jika ada
  if (updateData.price) {
    updateData.price = parseInt(updateData.price, 10);
  }

  // Konversi stock ke integer jika ada
  if (updateData.stock) {
    updateData.stock = parseInt(updateData.stock, 10);
  }

  // Tambahkan imageUrl jika ada
  if (imageUrl) {
    updateData.imageUrl = imageUrl;
  }

  return prisma.product.update({
    where: { id },
    data: updateData,
  });
};

export const getAllProducts = async (filters: any) => {
  const page = Number(filters.page) || 1;
  const limit = Number(filters.limit) || 10;
  const sortBy = filters.sortBy || 'createdAt';
  const sortOrder = filters.sortOrder || 'desc';
  const search = filters.search;
  const showDeleted = filters.showDeleted === 'true';

  const where: Prisma.ProductWhereInput = {};
  if (!showDeleted) where.deletedAt = null;
  if (search) where.OR = [{ name: { contains: search, mode: 'insensitive' } }, { description: { contains: search, mode: 'insensitive' } }];
  
  const skip = (page - 1) * limit;
  const products = await prisma.product.findMany({ where, orderBy: { [sortBy]: sortOrder }, skip, take: limit });
  const total = await prisma.product.count({ where });
  return { products, total, page, limit };
};

export const getProductById = async (id: string) => prisma.product.findFirst({ where: { id, deletedAt: null } });
export const softDeleteProduct = async (id: string) => prisma.product.update({ where: { id }, data: { deletedAt: new Date() } });
export const restoreProduct = async (id: string) => prisma.product.update({ where: { id }, data: { deletedAt: null } });