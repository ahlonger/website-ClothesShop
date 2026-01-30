const {PrismaClient} = require('../generated/client')
const prisma = new PrismaClient()

//hiển thị tất cả bài viết
const getBlog = async(data) => {
    return prisma.blog.findMany()
}

//hiển thị chi tiết 1 bài viết
const getBlogDetail = async(id,data) => {
    return prisma.blog.findFirst({
        where: {id},
        data
    })
}

//bình luận bài viết blog 
const createComment = async(data) => {
    return prisma.comment.create({data})
}

module.exports = {
    getBlog,
    getBlogDetail,
    createComment
}