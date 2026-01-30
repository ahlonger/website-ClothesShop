import { useState } from "react";
import Api from "../member/Api";

function Addproduct(){
    const [product,setproduct] = useState({
        name:"",
        price:"",
        category:"",
        brand:"",
        status:"",
        sale:"",
        company:"",
        picture:"",
        detail:"",
    })
    const [error,setError] = useState({})
    const [picture,setPicture] = useState([])
    const [file,setFile] = useState([])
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

    const category = [
        { id: "", name: "Vui lòng chọn" },
        { id: 1, name: "Iphone" },
        { id: 2, name: "Macbook" },
        { id: 3, name: "Category khác" }
    ];
    const brand = [
        { id: "", name: "Vui lòng chọn" },
        { id: 1, name: "The gioi di dong" },
        { id: 2, name: "Samsung" },
        { id: 3, name: "nhãn hàng khác" }
    ];
    function hasInput(e){
        const nameInput = e.target.name;
        const value = e.target.value;
        setproduct(state=>({...state,[nameInput]:value,
        //Toán tử spread '...' giúp sao chép tất cả các thuộc tính từ state cũ vào state mới, 
        //khi 'status' thay đổi và 'sale' cần được reset, ta sử dụng '...' 
        // để giữ lại các giá trị cũ và chỉ thay đổi 'sale'.
         ...(nameInput == 'status' && value == '0' ? { sale: '' } : {}),
        }))
    }
    function hasInputchange(e) {
        const fileList = e.target.files;
        let selectedFiles = [];
      
        for (let i = 0; i < fileList.length; i++) {
          selectedFiles.push(fileList[i]);
        }
      
        // Kiểm tra số lượng tối đa
        if (selectedFiles.length > 3) {
          setError({ picture: "Chỉ được chọn tối đa 3 ảnh!" });
          return;
        }
        //lỗi ảnh
        let errors = {};
        let validFiles = [];
        let base64List = [];
      
        // Kiểm tra từng ảnh
        for (let i = 0; i < selectedFiles.length; i++) {
          const fileItem = selectedFiles[i];
          const fileError = validateFile(fileItem);
      
          if (fileError) {
            errors[`picture_${i}`] = fileError;
          } else {
            validFiles.push(fileItem);
      
            const reader = new FileReader();
      
            reader.onload = function (event) {
              base64List.push(event.target.result);
      
              // Khi đã đọc đủ tất cả ảnh hợp lệ => cập nhật state
              if (base64List.length == validFiles.length) {
                setPicture(base64List); // Lưu base64
                setFile(validFiles);    // Lưu file gốc
              }
            };     
            reader.readAsDataURL(fileItem);
          }
        }
      
        // Nếu có lỗi => hiện lỗi
        if (Object.keys(errors).length > 0) {
          setError(errors);
        }
      }
      
    //status=sale
    function renderSale() {
        if (product.status == "1") {
          return (
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="text"
                placeholder="0"
                name="sale"
                value={product.sale}
                onChange={hasInput}
                style={{ width: '200px'}}  // Điều chỉnh độ rộng của input
              />
              <span>%</span>  {/* Ký hiệu % ở bên phải */}
            </div>
          );
        }
        return null;
      }
      
    function hasFormSubmit(e){
        e.preventDefault();
        let errorsSubmit = {};
        let flag = true;
        if(product.name == ""){
            errorsSubmit.name = "vui lòng nhập tên"
            flag = false
        }
        if(product.price == ""){
            errorsSubmit.price = "vui lòng nhập giá"
            flag = false
        }
        //select category
        if(product.category == ""){
            errorsSubmit.category = "vui lòng nhập category"
            flag = false
        }
        //select brand
        if(product.brand == ""){
            errorsSubmit.brand = "vui lòng nhập brand"
            flag = false
        }
        //select status
        if (product.status == "1" && product.sale == "") {
            errorsSubmit.sale = "Vui lòng nhập phần trăm sale";
            flag = false;
        }
        if(product.company == ""){
            errorsSubmit.company = "vui lòng nhập company"
            flag = false
        }
        if(product.detail == ""){
            errorsSubmit.detail = "vui lòng nhập detail"
            flag = false
        }
        if(file.length == 0){
            errorsSubmit.picture = "vui long cap nhat anh";
            flag = false
        }
        if(!flag){
            setError(errorsSubmit)
        }else {
            const formData = new FormData();
            formData.append("name", product.name);
            formData.append("price", product.price);
            formData.append("category",product.category);
            formData.append("brand", product.brand);
            formData.append("status", product.status);
            formData.append("sale", product.sale);
            formData.append("company", product.company);
            formData.append("detail", product.detail);
    
            
            // Gửi các ảnh dưới dạng base64 trong FormData
            for (let i = 0; i < file.length; i++) {
              formData.append("file[]", file[i]); 
          }
    
            // Lấy token từ localStorage
            const Tokendata = JSON.parse(localStorage.getItem("save"));
            // console.log(Tokendata)
            const accessToken = Tokendata.token;
    
            // Cấu hình header
            const config = {
                headers: {
                    "Authorization": "Bearer " + accessToken,
                    "Content-Type": "multipart/form-data", // Chắc chắn là multipart/form-data
                    "Accept": "application/json"
                }
            };
            // Gửi yêu cầu API với formData
            Api.post("user/product/add", formData, config)
                .then((response) => {
                    alert("Thêm sản phẩm thành công!");
                    console.log(response);
                })
                .catch((error) => {
                    console.error("Lỗi khi gửi dữ liệu:", error);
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
            <h2 className="title text-center">Add Product</h2>
            {renderError()}
            <div className="signup-form">{/*sign up form*/}
              {/* {renderError()} */}
              <form action="#" onSubmit={hasFormSubmit}>
              
                <input type="text" placeholder="name" onChange={hasInput} name="name" value={product.name}/>

                <input type="text" placeholder="price " onChange={hasInput} name="price" value={product.price}/>
                {/* category */}
                <select onChange={hasInput} value={product.category} name="category">
                {category.map((category) => (
                        //key={option.id}: Mỗi <option> cần có key duy nhất để React nhận diện.
                        //value={option.id}:Khi chọn option, giá trị option.id sẽ được gán vào input.sex
                        // {option.name}:Hiển thị tên giới tính (ví dụ: "Male", "Female").
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                {/* brand */}               
                {/* name:có để dùng */}
                <select onChange={hasInput} value={product.brand} name="brand">
                {brand.map((brand) => (
                        //key={option.id}: Mỗi <option> cần có key duy nhất để React nhận diện.
                        //value={option.id}:Khi chọn option, giá trị option.id sẽ được gán vào input.sex
                        // {option.name}:Hiển thị tên giới tính (ví dụ: "Male", "Female").
                        <option key={brand.id} value={brand.id}>
                            {brand.name}
                        </option>
                    ))}
                </select>
                {/* status */}
                <select onChange={hasInput} value={product.status} name="status">
                    <option value="">Status</option>                   
                    <option value="1">Sale</option>
                    <option value="0">New</option>
                </select>
                {renderSale()}
                <input type="text" placeholder="Company profile" onChange={hasInput} name="company" value={product.company}/>
                {/* mutiple:dùng để gửi nhiều ảnh cùng lúc */}
                <input type="file" placeholder="chọn tệp" onChange={hasInputchange} name="anh" multiple/>
                <textarea name="detail" id="noidung" rows="10" cols="50" placeholder="Detail" onChange={hasInput}/>
                <button type="submit" className="btn btn-default">Signup</button>
              </form>
            </div>
          </div>
        </div>
        </div>
    )
}
export default Addproduct;