import { useState } from "react";
import Api from "./Api";

function Register(props){
   const [inputs,setInput] = useState({
    name :"",
    email:"",
    password: "",
    phone:"",
    address:"",
    avatar:"",
    level:""
   });

   const [errors,seterrors] = useState({});
   const [avatar, setAvatar] = useState("");
   const [file, setFile] = useState(null);
   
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
    // xử lý thay đổi input
   const hasInput = (e) => {
        const nameInput = e.target.name;
        const value = e.target.value;
        setInput(state => ({...state,[nameInput]:value})
    )}

    // xử lý thay đổi file
    const hasInputchange = (e) => {
    const file = e.target.files[0];
        if (file) {
            let fileError = validateFile(file);
            if (fileError) {
                seterrors((prev) => ({ ...prev, avatar: fileError }));
                return;
            }

            let reader = new FileReader();
            reader.onload = (e) => {
                setAvatar(e.target.result); // Base64 để gửi qua api
                setFile(file); // Lưu file gốc để gửi API
            };
            reader.readAsDataURL(file);
        }
    };
   function hasFormSubmit(e){
    e.preventDefault();
        let errorsSubmit = {};
        let flag = true;

        if(inputs.name == ""){
            errorsSubmit.name = "vui long nhap ten";
            flag = false;
        }
        if(inputs.email == ""){
            errorsSubmit.email = "vui lòng nhập email";
            flag = false;
        } 
        if(inputs.password == ""){
            errorsSubmit.password = "vui lòng nhập password";
            flag = false;
        }
        if(inputs.phone == ""){
            errorsSubmit.phone = "vui lòng nhập phone";
            flag = false;
        }
        if(inputs.address == ""){
            errorsSubmit.address = "vui lòng nhập address";
            flag = false;
        }
        if(!file){
            errorsSubmit.avatar = "vui lòng nhập avatar";
            flag = false;
        }
        if(!flag){
            seterrors(errorsSubmit);
        }else {
            const data = {
                name:inputs.name,
                email:inputs.email,
                password:inputs.password,
                phone:inputs.phone,
                address:inputs.address,
                avatar:avatar,
                level:0
            }
            console.log(data)
            Api.post('register',data)
            .then(response=>{
                if(response.data.errors){
                    seterrors(response.data.errors);
                }else{
                    console.log(response);
                    alert("thanh cong")
                }
            })
        }
   }

   function renderError(){
    if(Object.keys(errors).length > 0){
        return Object.keys(errors).map((key,index) =>{
            return(
                <li key={index}>{errors[key]}</li>
            )
        })
    }
   }
    return(
        <div>
            <section id="form">{/*form*/}
                <div className="container">
                <div className="row">
                    {renderError()}
                    <div className="col-sm-4">
                        <div className="signup-form">{/*sign up form*/}
                        <h2>New User Signup!</h2>
                        <form action="#" onSubmit={hasFormSubmit}>
                            <input type="text" placeholder="Name" onChange={hasInput} name="name" value={inputs.name}/>
                            <input type="text" placeholder="Email Address" onChange={hasInput} name="email" value={inputs.email}/>
                            <input type="text" placeholder="Password" onChange={hasInput} name="password" value={inputs.password}/>
                            <input type="text" placeholder="Phone" onChange={hasInput} name="phone" value={inputs.phone}/>
                            <input type="text" placeholder="address" onChange={hasInput} name="address" value={inputs.address}/>
                            <input type="file" placeholder="avatar" onChange={hasInputchange} name="avatar" />
                            <input type="hidden" name="level" value="0" />
                            <button type="submit" className="btn btn-default">Signup</button>
                        </form>
                        </div>{/*/sign up form*/}
                    </div>
                </div>
                </div>
            </section>{/*/form*/}
        </div>
    )
}
export default Register;