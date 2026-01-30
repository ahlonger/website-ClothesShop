const {PrismaClient} = require('../generated/client')
const prisma = new PrismaClient()

//mã hóa passwword và 
//so sánh password và email ở đăng ký và đăng nhập
const bcrypt = require('bcryptjs');

//check email đã tồn tại chưa
const checkEmail = async (email) => {
  // Kiểm tra xem email đã tồn tại trong cơ sở dữ liệu chưa
 const existingMember = await prisma.user.findFirst({
   where: {
     email: email,
   },
 });
 const errors = {};


 if (existingMember) {
   errors.email = 'email đã tồn tại';
 }


 return errors;
}

//đăng ký thành viên 
const createMember = async(data) => {
   // Ép kiểu countryId nếu nó là string về kiển Int
  if (data.countryId) {
    data.countryId = parseInt(data.countryId);
  }
  return prisma.user.create({data})
} 

//đăng nhập thành viên
//phần login mã hóa password và so sánh email và password
const loginMember = async (data) => {
 // Kiểm tra xem email đã tồn tại trong cơ sở dữ liệu chưa
 const existingMember = await prisma.user.findFirst({
   where: {
     AND: [
       { email: data.email },
     ]
   },


 });
  if (!existingMember) {
   return false;
 }
 // So sánh mật khẩu không hash với mật khẩu đã được hash trong cơ sở dữ liệu
 const passwordMatch = await bcrypt.compare(data.password, existingMember.password);
  if (!passwordMatch) {
   return false;
 }
  return existingMember;

}


//update thành viên
const updateMember = async(id,data) => {
  return prisma.user.update({
  where: {id},
  data  
  })
} 


module.exports = {
    createMember,
    loginMember,
    updateMember,
    checkEmail,
}