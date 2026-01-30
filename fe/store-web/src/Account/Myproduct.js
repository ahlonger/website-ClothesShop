import { useState, useEffect } from "react";
import Api from "../member/Api";
import { useNavigate } from "react-router-dom";

function Myproduct() {
    const [products, setProducts] = useState({});
    const [userid, setuserid] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        let userData = localStorage.getItem("save");
        if (userData) {
            userData = JSON.parse(userData);
            setuserid(userData.Auth.id)
            console.log(userData)
            const accessToken = userData.token
            const config = {
                headers: {
                    'Authorization': 'Bearer ' + accessToken,
                    'Accept': 'application/json'
                    }               
            }
            Api.get("user/my-product",config)
            .then((res)=>{
                console.log(res)
                setProducts(Object.values(res.data.data));
            })
            .catch((err) => {
            console.error("Lỗi khi lấy danh sách sản phẩm:", err);
            });

        }
    }, []);

   function Deleted(id){
    // console.log(id);
    const userData =  JSON.parse(localStorage.getItem("save"));
    const accessToken = userData.token
    const config = {
        headers: {
            'Authorization': 'Bearer ' + accessToken,
            'Accept': 'application/json'
            }               
    }
    Api.get("user/product/delete/"+id,config)
    .then((res)=>{
        const update = products.filter(sp => sp.id != id)
        setProducts(update);
    })
    .catch((err) => {
    console.error("không thấy:", err);
    });
   }

   function edit(product){
        localStorage.setItem("product", JSON.stringify(product));
        // truyền sản phẩm qua edit
        navigate('/account/edit')
   }

    return (
        <div className="col-sm-9">
            <div className="table-responsive cart_info">
                <table className="table table-condensed">
                    <thead>
                        <tr className="cart_menu">
                            <td className="description">Name</td>
                            <td className="image">Image</td>                            
                            <td className="price">Price</td>
                            <td className="total">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length > 0 ? (
                            products.map((product, index) => {
                                let images = [];                              
                                    images = JSON.parse(product.image);                               
                                // console.log(images[0])
                                return (
                                    <tr key={index}>
                                        <td className="cart_description">
                                            <h4>{product.name}</h4>
                                        </td>
                                        <td className="cart_product">
                                            <a href="#">
                                            <img src={`http://localhost/laravel8/laravel8/public/upload/product/${userid}/` + images[0] } 
                                            style={{ width: "80px" }}
                                            />
                                            </a>
                                        </td>
                                        <td className="cart_price">
                                            <p>${product.price}</p>
                                        </td>
                                        <td className="cart_total">
                                            <a href="#" onClick={()=> edit(product)}>Edit</a> | <a href="#" onClick={() => Deleted(product.id)}>Delete</a>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan="4">Không có sản phẩm nào.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Myproduct;