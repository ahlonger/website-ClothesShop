const userModel = require('../models/userModel')
//gửi kèm token
const jwt = require('jsonwebtoken')

//kiểm tra dữ liệu nhập vào user khi tạo 
// không được để trống phần nào
const validateMember = require('../validation/validation')

//mã hóa passwword và 
//so sánh password và email ở đăng ký và đăng nhập
const bcrypt = require('bcryptjs');

//xử lý file(kiểm tra khi người dùng vào gửi ảnh)
const multer = require('multer');
const path = require('path');

// Thiết lập Multer để xử lý tệp hình ảnh(bài 5:multer/path)
const storage = multer.diskStorage({
 destination: (req, file, cb) => {
   cb(null, 'public/uploads/member'); // Thư mục lưu trữ tệp hình ảnh (phải tạo sẵn)
 },
 filename: (req, file, cb) => {
   const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
   cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
 },
});

// Hàm tạo JSON Web Token
function createJWT(memberId, membername) {
 const token = jwt.sign({  memberId, membername }, 'bao-vic', { expiresIn: '5h' });
 return token;
}

const upload = multer({ storage }).single('avatar');


//đăng ký thành viên
const createMember = async(req,res) => {
    const data = req.body

    //kiểm tra dữ liệu nhập vào user khi tạo nếu không 
    // nhập phần nào sẽ báo lỗi có cả phần kiểm tra file
    //1 ảnh
    const avatarFile = req.file;
    const errors = validateMember(data, avatarFile);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json(errors);
    }

    //hàm kiểm tra email(kết nối hàm checkemail bên userModels)
    const errorsEmail = await userModel.checkEmail(data.email)
    if (Object.keys(errorsEmail).length > 0) {
     return res.status(400).json(errorsEmail);
    }

    //kiểm tra file và đường dẫn
    data.avatar = avatarFile ? avatarFile.path : ''; // Đường dẫn tới tệp hình ảnh (nếu có)
    
    //Mã hoá password
    data.password = await bcrypt.hash(data.password, 10);

    const user = await userModel.createMember(data)
    res.json(user)
}

//phần login mã hóa password và so sánh email và password
//đăng nhập user(login)
const loginMember = async (req, res) => {
 const data = req.body;
  const checkLogin = await userModel.loginMember(data);
  if(!checkLogin){
   return res.status(400).json({ message: 'email hoac pass sai'});
 } 
 // tạo token để client dùng cập nhật
  const token = createJWT(checkLogin.id, checkLogin.username);
  res.json({ message: 'Đăng nhập thành công',token: token, user: checkLogin })
};

//cập nhật thành viên
const updateMember = async(req,res) => {
  //lấy id của thành viên từ token dã tạo ở trên là memberId tránh nhầm lẫn(req.params.id)
  //cái user trong (req.user.memberId)là dữ liệu từ payload token mà bạn đã gán vào req.user 
  // trong middleware requireAuth.
    const id = parseInt(req.user.memberId)
    const data = req.body
    const user = await userModel.updateMember(id,data)
    const token = createJWT(user.id,user.username)
    res.json({token:token,user})
}

module.exports = {
    createMember,
    loginMember,
    updateMember,
    upload,
    loginMember
}