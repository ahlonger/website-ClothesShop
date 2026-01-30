import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "./CartContext";
import { useDispatch, useSelector } from "react-redux";
import { updateCartQty } from "../actions/NewHobby";

function CartProduct(){
  const [ProductCart,setProductCart] = useState([]) 
  const [totalPrice, setTotalPrice] = useState(0);
  const { getQty, tongQty } = useContext(CartContext);
  
  const dispatch = useDispatch();
  const cartQty = useSelector((state) => state.hobby.qty); // Lấy số lượng giỏ hàng từ Redux
  useEffect (()=>{
    
    // Lấy giỏ hàng từ localStorage và tính tổng số lượng
    const cartproduct = JSON.parse(localStorage.getItem("cart")) || {};
    //tính tổng qty redux
    let totalredux = 0;
    const redux = Object.values(cartproduct);
    redux.map((qty) => {
      totalredux += qty;
    });
    // Dispatch vào Redux để cập nhật tổng qty trong giỏ hàng
    dispatch(updateCartQty(totalredux));

    const cart = JSON.parse(localStorage.getItem("cart"))
    console.log(cart)
    axios.post("http://localhost/laravel8/laravel8/public/api/product/cart",cart)
    .then((response)=>{
      console.log(response)
      setProductCart(response.data.data)
    })
    .catch((err)=> console.log(err));
    // Lấy tổng tiền từ localStorage khi trang tải lại
    const savedTotalPrice = localStorage.getItem("totalPrice");
    if (savedTotalPrice) {
      setTotalPrice(parseFloat(savedTotalPrice));
    }
  },[])
  // Hàm cập nhật tổng số lượng
  function updateCartQtyInContext() {
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    let totalQty = 0;
    const qtyArr = Object.values(cart);
    qtyArr.map((qty) => {
      totalQty += qty;
    });
    tongQty(totalQty); // Cập nhật lên context  
    //action dispatch của redux
    const action = updateCartQty(totalQty);
    dispatch (action)
  }
  // thêm sản phẩm(+)
  function hasPlus(ProductCartID,e) {
    e.preventDefault();  
    //  Cập nhật localStorage
    let cartLocal = JSON.parse(localStorage.getItem("cart")) || {};
    // console.log(cartLocal)
    if(cartLocal[ProductCartID]){
      cartLocal[ProductCartID] += 1;
    }else {
      cartLocal[ProductCartID] = 1;
    }
    console.log(cartLocal)
    localStorage.setItem("cart", JSON.stringify(cartLocal)); // Cập nhật lại local
  
    // Cập nhật lại state ProductCart để hiện trên màn hình
    const updatedProductCart = ProductCart.map(product => {
      if (product.id == ProductCartID) {
        return { ...product, qty: product.qty + 1 };
      }
      return product;
    });
    setProductCart(updatedProductCart);
    //hiển thị lên giỏ hàng khi click (context và redux)
    updateCartQtyInContext();
  }
  
  //giảm sản phẩm(-)
  function hasMinus(ProductCartID,e) {
    e.preventDefault();
    let cartLocal = JSON.parse(localStorage.getItem("cart")) || {};
    if(cartLocal[ProductCartID]){
    if (cartLocal[ProductCartID] > 1) {
      // Giảm qty
      cartLocal[ProductCartID] -= 1;
    } else {
      // Nếu qty = 1, xóa luôn sản phẩm
      delete cartLocal[ProductCartID];
    }
    localStorage.setItem("cart", JSON.stringify(cartLocal));

    // Cập nhật lên màn hình
    const updatedProductCart = ProductCart.map(product => {
        if (product.id == ProductCartID) {
          return { ...product, qty: product.qty - 1 };
        }
        return product;
      })
      // Nếu qty = 0 thì loại bỏ luôn khỏi màn hình
      .filter(product => product.qty > 0); 

    setProductCart(updatedProductCart);
    }
    //hiển thị lên giỏ hàng khi click 
    updateCartQtyInContext();
  }

  //xóa sản phẩm
  function hasDelete(ProductCartID){
    
    let cartLocal = JSON.parse(localStorage.getItem("cart")) || {};

    if (cartLocal[ProductCartID]) {
      // Giảm qty
      delete cartLocal[ProductCartID];
    } 
    localStorage.setItem("cart", JSON.stringify(cartLocal));
    // Cập nhật lên màn hình
    const updatedProductCart = ProductCart.filter(product => product.id != ProductCartID); 
    setProductCart(updatedProductCart);
    //hiển thị lên giỏ hàng khi click 
    updateCartQtyInContext();
  }

  //updata total
  function hasUpdate(e){
    e.preventDefault();
    let total = 0;
    ProductCart.map((product)=>{
      total += product.price *product.qty
    })
    //lưu vào local
    localStorage.setItem("totalPrice", total);
    setTotalPrice(total);
  }
    return(
        <div>
        <section id="cart_items">
          <div className="container">
            <div className="breadcrumbs">
              <ol className="breadcrumb">
                <li><a href="#">Home</a></li>
                <li className="active">Shopping Cart</li>
              </ol>
            </div>
            <div className="table-responsive cart_info">
              <table className="table table-condensed">
                <thead>
                  <tr className="cart_menu">
                    <td className="image">Item</td>
                    <td className="description" />
                    <td className="price">Price</td>
                    <td className="quantity">Quantity</td>
                    <td className="total">Total</td>
                    <td />
                  </tr>
                </thead>
                <tbody>
                {ProductCart.map((cart) => {
                   const images = JSON.parse(cart.image);
                   return(
                  <tr key={cart.id}>
                    <td className="cart_product">
                      <a href="#">
                        <img
                          src={`http://localhost/laravel8/laravel8/public/upload/product/${cart.id_user}/` + images[0] }
                          alt=""
                          width="100"
                        />
                      </a>
                    </td>
                    <td className="cart_description">
                      <h4><a href="#">{cart.name}</a></h4>
                      <p>Web ID: {cart.id}</p>
                    </td>
                    <td className="cart_price">
                      <p>${cart.price}</p>
                    </td>
                    <td className="cart_quantity">
                      <div className="cart_quantity_button">
                        <a className="cart_quantity_up" href="#" onClick={(e)=> hasPlus(cart.id,e)}> + </a>
                        <input
                          className="cart_quantity_input"
                          type="text"
                          name="quantity"
                          value={cart.qty}
                          readOnly
                          autoComplete="off"
                          size={2}
                        />
                        <a className="cart_quantity_down" href="#" onClick={(e)=> hasMinus(cart.id,e)}> - </a>
                      </div>
                    </td>
                    <td className="cart_total">
                      <p className="cart_total_price">${cart.price * cart.qty}</p>
                    </td>
                    <td className="cart_delete">
                      <a className="cart_quantity_delete" href="#" onClick={(e)=> hasDelete(cart.id)}><i className="fa fa-times" /></a>
                    </td>
                  </tr>
                );
            })}
              </tbody>
              </table>
            </div>
          </div>
        </section> {/*/#cart_items*/}
        <section id="do_action">
        <div className="container">
          <div className="heading">
            <h3>What would you like to do next?</h3>
            <p>Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.</p>
          </div>
          <div className="row">
            <div className="col-sm-6">
              <div className="chose_area">
                <ul className="user_option">
                  <li>
                    <input type="checkbox" />
                    <label>Use Coupon Code</label>
                  </li>
                  <li>
                    <input type="checkbox" />
                    <label>Use Gift Voucher</label>
                  </li>
                  <li>
                    <input type="checkbox" />
                    <label>Estimate Shipping &amp; Taxes</label>
                  </li>
                </ul>
                <ul className="user_info">
                  <li className="single_field">
                    <label>Country:</label>
                    <select>
                      <option>United States</option>
                      <option>Bangladesh</option>
                      <option>UK</option>
                      <option>India</option>
                      <option>Pakistan</option>
                      <option>Ucrane</option>
                      <option>Canada</option>
                      <option>Dubai</option>
                    </select>
                  </li>
                  <li className="single_field">
                    <label>Region / State:</label>
                    <select>
                      <option>Select</option>
                      <option>Dhaka</option>
                      <option>London</option>
                      <option>Dillih</option>
                      <option>Lahore</option>
                      <option>Alaska</option>
                      <option>Canada</option>
                      <option>Dubai</option>
                    </select>
                  </li>
                  <li className="single_field zip-field">
                    <label>Zip Code:</label>
                    <input type="text" />
                  </li>
                </ul>
                <a className="btn btn-default update" href>Get Quotes</a>
                <a className="btn btn-default check_out" href>Continue</a>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="total_area">
                <ul>
                  <li>Cart Sub Total <span>$59</span></li>
                  <li>Eco Tax <span>$2</span></li>
                  <li>Shipping Cost <span>Free</span></li>
                  <li>Total <span>${totalPrice}</span></li>
                </ul>
                <a className="btn btn-default update" href="#" onClick={(e)=>hasUpdate(e)}>Update</a>
                <a className="btn btn-default check_out" href="#">Check Out</a>
              </div>
            </div>
          </div>
        </div>
      </section>
        </div>


    )
}
export default CartProduct;