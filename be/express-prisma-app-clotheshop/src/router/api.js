const express = require('express')
const router = express.Router()
const userController = require('../controllers/userController')
const blogController = require('../controllers/blogControll')
const productController = require('../controllers/productController')
//token
const jwt = require('jsonwebtoken');

function requireAuth(req, res, next) {
   const token = req.headers.authorization.split(' ')[1];


   if (!token) {
     return res.status(401).json({ error: 'Unauthorized1' });
   }
   try {
     
     const decoded = jwt.verify(token, 'bao-vic');
     req.user = decoded;
     next();
   } catch (error) {
       console.error('Error during token verification:', error);
     return res.status(401).json({ error: 'Unauthorized2' });
   }
}


//Member
//đăng ký thành viên
router.post('/member/register',userController.upload,userController.createMember)
//đăng nhập thành viên
router.post('/member/login',userController.loginMember)
//cập nhật thành viên
//không có id trong api tức lấy id trong token(req.user.memberId) chứ không lấy id trong url(req.params.id)
router.put('/member/update',requireAuth,userController.updateMember)

//Blog
//lấy/hiển thị tất cả bài viết
router.get('/blog/list',blogController.getBlog)
//hiển thị bài viết theo id
router.get('/blog/detail/:id',blogController.getBlogDetail)
//bình luận vào bài viết

//Account/product
//them sản phẩm
router.post('/account/product/add',requireAuth,productController.upload,productController.createProduct)
//lấy danh sách sản phẩm của member
router.get('/account/product/list',requireAuth,productController.getProductUser)
//chỉnh sửa sản phẩm
router.put('/account/product/edit/:id',requireAuth,productController.upload,productController.editProduct)
//xóa sản phẩm
router.delete('/account/product/delete/:id',requireAuth,productController.deleteProduct)  

//home - lấy 6 sản phẩm mới nhất
router.get('/products/list',productController.getHomeProducts)
//home - chi tiết sản phẩm
router.get('/product/detail/:id',productController.getProductDetail)
//lấy sản phẩm trong giỏ hàng theo danh sách id gửi lên
router.post('/products/cart',productController.getProductCart)
router.get('/product/search-name', productController.searchName)
module.exports = router