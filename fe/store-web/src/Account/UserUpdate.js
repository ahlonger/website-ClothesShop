import { useEffect, useState } from "react";
import Api from "../member/Api";

function UserUpdate(){
    const [error,setErrors] = useState({});
    const [avatar, setAvatar] = useState("");
    const [file, setFile] = useState(null);
    const [user,setUser] = useState({
      username:"",
      email:"",
      password:"",
      address:"",
      phone:"",
      avatar:"",
    })
    useEffect(()=>{
      let userData = localStorage.getItem("save");
      if (userData){
        // Chuyển đổi dữ liệu từ chuỗi JSON thành đối tượng JavaScript
        userData = JSON.parse(userData);
        console.log(userData)
        userData = userData
        setUser({
          username:userData.Auth.name,
          email:userData.Auth.email,
          address:userData.Auth.address,
          phone:userData.Auth.phone,
          avatar: userData.Auth.avatar,
        })
      }
    },[])
    // Hàm kiểm tra file ảnh hợp lệ
    const validateFile = (file) => {
      const maxSize = 1024 * 1024; // 1MB
      const allowedTypes = ["png", "jpg", "jpeg"];
  
      if (!file) return "Vui lòng chọn ảnh đại diện!";
      if (file.size > maxSize) return "Ảnh phải nhỏ hơn 1MB!";
  
      let fileExtension = file.name.split(".").pop().toLowerCase();
      if (!allowedTypes.includes(fileExtension)) return "Ảnh không đúng định dạng (chỉ hỗ trợ png, jpg, jpeg)!";
  
      return null;
      };
    function hasInput(e){
      const nameInput =  e.target.name;
      const value = e.target.value;
      setUser(state =>({...state,[nameInput]:value}))
    }
    function hasInputchange(e){
      const file = e.target.files[0];
      if (file) {
          let fileError = validateFile(file);
          if (fileError) {
            setErrors((prev) => ({ ...prev, avatar: fileError }));
              return;
          }

          let reader = new FileReader();
          reader.onload = (e) => {
              setAvatar(e.target.result); // Base64 để gửi qua api
              setFile(file); // Lưu file gốc để gửi API
          };
          reader.readAsDataURL(file);
      }
    }
    function hasFormSubmit(e){
      e.preventDefault();
      let errorsSubmit = {};
      let flag = true ;
      if(user.username == ""){
        errorsSubmit.name = "vui long nhap ten";
        flag = false;
      }
      if(user.email == ""){
        errorsSubmit.email = "vui long nhap email";
        flag = false;
      }
      if(user.address == ""){
        errorsSubmit.address = "vui long nhap dia chi";
        flag = false;
      }
      if(user.phone == ""){
        errorsSubmit.phone = "vui long nhap so dien thoai";
        flag = false;
      }
      if(!file){
        errorsSubmit.avatar = "vui long cap nhat anh";
        flag = false;
      }else{       
        let formData = new FormData();
        formData.append("name", user.username);
        formData.append("email", user.email);
        formData.append("password", user.password);
        formData.append("phone", user.phone);
        formData.append("address", user.address);
        formData.append("avatar", avatar);

       // Lấy token từ localStorage
       const Tokendata = JSON.parse(localStorage.getItem("save"));
       const accessToken = Tokendata.token;
       const userId = Tokendata.Auth.id; 
       // config để gửi token qua API
       let config ={
         headers:{
           'Authorization': 'Bearer ' + accessToken,
           'Content-Type' :'application/x-www-form-urlencoded',
           'Accept': 'application/json'
       }
       }
      
       Api.post(`user/update/${userId}`, formData, config)
        .then((response)=>{
          alert('thanh cong')
          console.log(response)
          // Khi thành công, lưu lại token và dữ liệu người dùng vào localStorage
          localStorage.setItem('save', JSON.stringify({
          Auth: response.data.Auth,
          token: response.data.token,
        }));
        })
        .catch((error) => {
          console.error("Lỗi khi gửi bình luận:", error);
        });
      }
    }
    function renderError(){
      if(Object.keys(error).length > 0){
          return Object.keys(error).map((key,index) =>{
              return(
                  <li key={index}>{error[key]}</li>
              )
          })
      }
     }
    return(
        <div>
        <div className="col-sm-9">
          <div className="blog-post-area">
            <h2 className="title text-center">Update user</h2>
            <div className="signup-form">{/*sign up form*/}
              <h2>New User Signup!</h2>
              {renderError()}
              <form action="#" onSubmit={hasFormSubmit}>
                <input type="text" placeholder="Name" onChange={hasInput} name="username" value={user.username}/>
                <input type="text" placeholder="Email " onChange={hasInput} name="email" value={user.email} readOnly/>
                <input type="text" placeholder="Diachi" onChange={hasInput} name="address" value={user.address}/>
                <input type="text" placeholder="sdt" onChange={hasInput} name="phone" value={user.phone}/>
                <input type="file" placeholder="avatar" onChange={hasInputchange}  />        
                <button type="submit" className="btn btn-default">Signup</button>
              </form>
            </div>
          </div>
        </div>
        </div>
    )
}
export default UserUpdate;