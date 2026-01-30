const { PrismaClient } = require('../generated/client')
const prisma = new PrismaClient()

// thêm sản phẩm
const createProduct = async (data) => {
  return prisma.product.create({
    data
  })
}

// lấy danh sách product của member
const getProductUser = async (id_user) => {
  return prisma.product.findMany({
    where: { id_user }
  })
}

// lấy chi tiết 1 product
const getProductDetail = async (id) => {
  return prisma.product.findFirst({
    where: { id }
  })
}

// update product
const updateProduct = async (id, data) => {
  return prisma.product.update({
    where: { id },
    data
  })
}

// delete product
const deleteProduct = async (id) => {
  return prisma.product.delete({
    where: { id }
  })
}

//home- lấy 6 product mới nhất
const getHomeProducts = async () => {
  return prisma.product.findMany({
    orderBy: { id: 'desc' },
    take: 6
  })
}

// HOME - search name
const searchByName = async (name) => {
  return prisma.product.findMany({
    where: {
      name: {
        contains: name
      }
    }
  })
}

// cart
const getProductsByIds = async (ids) => {
  return prisma.product.findMany({
    where: {
      id: { in: ids }
    }
  })
}

module.exports = {
  createProduct,
  getProductUser,
  getProductDetail,
  updateProduct,
  deleteProduct,
  getHomeProducts,
  getProductsByIds,
  searchByName
}
