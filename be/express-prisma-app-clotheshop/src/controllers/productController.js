const productModel = require('../models/productModel')

const multer = require('multer')
const path = require('path')

// multer cho product
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/product')
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
  }
})

// upload nhiều ảnh
const upload = multer({ storage }).array('image', 3)


// thêm sản phẩm
const createProduct = async (req, res) => {
  const data = req.body

  // lấy id từ token
  data.id_user = req.user.memberId

  // xử lý ảnh
  if (req.files && req.files.length > 0) {
    data.image = req.files.map(file => file.path)
  } else {
    data.image = []
  }

  const product = await productModel.createProduct(data)
  res.json(product)
}


//lấy danh sách product của member
const getProductUser = async (req, res) => {
  const id_user = req.user.memberId
  const product = await productModel.getProductUser(id_user)
  res.json(product)
}

// chỉnh sửa sản phẩm
const editProduct = async (req, res) => {
  const id = parseInt(req.params.id)
  const data = req.body

  const oldProduct = await productModel.getProductDetail(id)
  let images = oldProduct.image || []

  // xoá ảnh cũ
  if (data.imageDelete) {
    const imageDelete = JSON.parse(data.imageDelete)
    images = images.filter(img => !imageDelete.includes(img))
  }

  // thêm ảnh mới
  if (req.files && req.files.length > 0) {
    const newImages = req.files.map(file => file.path)
    images = [...images, ...newImages]
  }

  data.image = images

  const product = await productModel.updateProduct(id, data)
  res.json(product)
}


// xóa sản phẩm
const deleteProduct = async (req, res) => {
  const id = parseInt(req.params.id)
  const product = await productModel.deleteProduct(id)
  res.json(product)
}


// HOME - lấy 6 product mới nhất
const getHomeProducts = async (req, res) => {
  const products = await productModel.getHomeProducts()
  res.json(products)
}

// HOME - chi tiết product
const getProductDetail = async (req, res) => {
  const id = parseInt(req.params.id)
  const product = await productModel.getProductDetail(id)
  res.json(product)
}

// lấy sản phẩm trong giỏ hàng theo danh sách id gửi lên
const getProductCart = async (req, res) => {
  const productsString = req.body.products
  const products = JSON.parse(productsString)

  const productIds = Object.keys(products).map(id => parseInt(id))

  if (productIds.length === 0) {
    return res.status(400).json({ error: 'không có sản phẩm nào được chọn' })
  }

  const productData = await productModel.getProductsByIds(productIds)

  const result = productData.map(product => ({
    ...product,
    quantity: products[product.id]
  }))

  res.json(result)
}

const searchName = async (req, res) => {
  const { name } = req.query
  const products = await productModel.searchByName(name || '')
  res.json(products)
}

module.exports = {
  createProduct,
  getProductUser,
  editProduct,
  deleteProduct,
  upload,
  // home
  getHomeProducts,
  getProductDetail,
  getProductCart,
  searchName
}