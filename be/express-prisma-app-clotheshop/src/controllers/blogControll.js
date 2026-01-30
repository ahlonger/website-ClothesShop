const blogModel = require('../models/blogModel')
// //gửi kèm token
// const jwt = require('jsonwebtoken')

// // Hàm tạo JSON Web Token
// function createJWT(memberId, membername) {
//  const token = jwt.sign({  memberId, membername }, 'bao-vic', { expiresIn: '5h' });
//  return token;
// }

//lấy thông tin của tất cả blog
const getBlog = async(req,res) => {
    const data = req.body
    const user = await blogModel.getBlog(data)
    res.json(user)
}

//lấy thông tin của 1 blog 
const getBlogDetail = async(req,res) => {
    const id = parseInt(req.params.id)
    const data = req.body
    const user = await blogModel.getBlog(id,data)
    res.json(user)
}

//bình luận bài viết blog
const createComment = async(req,res) => {
    const id = parseInt(req.params.id)
    const data = req.body
    const user = await blogModel.createComment(id,data)
    res.json(user)
}


module.exports = {
    getBlog,
    getBlogDetail,
    createComment
}