import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../Cart/CartContext";
import { useDispatch, useSelector } from "react-redux";
import { addNewHobby } from "../actions/NewHobby";


function Home(){
  const [products,setproducts]= useState("");
  //  Gọi context ra
  const { getQty, tongQty } = useContext(CartContext);

  // console.log(hobbyList)
  // const [userid,setuserid] = useState(null)
  // const {cart,setcart} = useContext(CartContext);
  // Lấy giá trị từ CartContext
  // console.log(cart);
  
  const dispatch = useDispatch();
  const hobbyList = useSelector(state => state.hobby.qty)
  useEffect(() =>{
    // Lấy giỏ hàng từ localStorage và tính tổng số lượng
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    //tính tổng qty redux
    let totalredux = 0;
    const redux = Object.values(cart);
    redux.map((qty) => {
      totalredux += qty;
    });
    // Dispatch vào Redux để cập nhật tổng qty trong giỏ hàng
    dispatch(addNewHobby(totalredux));

    // let userData = localStorage.getItem("save");
    // userData = JSON.parse(userData)
    // console.log(userData)
    // setuserid(userData.Auth.id)
    axios.get("http://localhost/laravel8/laravel8/public/api/product")
    .then(res=>{
      // console.log(res)
      setproducts(res.data.data)
    })
    .catch(error=> console.log(error))
  },[])

  function handleAddToCart(productId){
    let cart = JSON.parse(localStorage.getItem("cart")) || {};
    if(cart[productId]){
      cart[productId] += 1
    }else {
      cart[productId] = 1;
    }
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("add to product on cart");

    //  Tính tổng số lượng sản phẩm trong giỏ
    let totalQty = 0;
    const qtyArr = Object.values(cart);
    qtyArr.map((qty) => {
      totalQty += qty;
    });
    console.log(totalQty)
    //Gán vào Context để hiển thị trên Header ngay lập tức
    tongQty(totalQty);

    //tính tổng qty redux addtocart 
    let totalredux = 0;
    const redux = Object.values(cart);
    redux.map((qty) => {
      totalredux += qty;
    });
    console.log(totalredux);
    const action = addNewHobby(totalredux);
    dispatch (action)

  }
  function renderData(){
    if(products !=0){
      return products.map((value,key) =>{
        let images = [];
        images = JSON.parse(value.image)
        // console.log(images)
        return(
          <div className="col-sm-4" key={key}>
          <div className="product-image-wrapper">
            <div className="single-products">
              <div className="productinfo text-center" >
                <img src={`http://localhost/laravel8/laravel8/public/upload/product/${value.id_user}/` + images[0] }/>
                <h2>{value.price}</h2>
                <p>{value.name}</p>
                <a href="#" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</a>
              </div>
              <div className="product-overlay">
                <div className="overlay-content">
                  <h2>{value.price}</h2>
                  <p>{value.name}</p>
                  <a href="#" className="btn btn-default add-to-cart" onClick={()=>handleAddToCart(value.id)}><i className="fa fa-shopping-cart" />Add to cart</a>
                </div>
              </div>
            </div>
            <div className="choose">
              <ul className="nav nav-pills nav-justified">
                <li><a href="#"><i className="fa fa-plus-square" />Add to wishlist</a></li>
                <li><a href={`/product/detail/${value['id']}`}><i className="fa fa-plus-square" />More</a></li>
              </ul>
            </div>
          </div>
          
        </div> 
        
        )
      })
    }
  }

    return(
        <div>
        <section>
          <div className="container">
            <div className="row">
              <div className="col-sm-9 padding-right">
                <div className="features_items">{/*features_items*/}
                  <h2 className="title text-center">Features Items</h2>
                  {renderData()}
                  {/* <div className="col-sm-4">
                    <div className="product-image-wrapper">
                      <div className="single-products">
                        <div className="productinfo text-center">
                          <img src="images/home/product1.jpg" alt="" />
                          <h2>$56</h2>
                          <p>Easy Polo Black Edition</p>
                          <a href="#" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</a>
                        </div>
                        <div className="product-overlay">
                          <div className="overlay-content">
                            <h2>$56</h2>
                            <p>Easy Polo Black Edition</p>
                            <a href="#" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</a>
                          </div>
                        </div>
                      </div>
                      <div className="choose">
                        <ul className="nav nav-pills nav-justified">
                          <li><a href="#"><i className="fa fa-plus-square" />Add to wishlist</a></li>
                          <li><a href="#"><i className="fa fa-plus-square" />Add to compare</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>                 */}
                </div>{/*features_items*/}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
}
export default Home;
