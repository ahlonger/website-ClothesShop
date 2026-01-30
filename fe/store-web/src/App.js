import { useLocation } from "react-router-dom";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import MenuLeft from "./Components/MenuLeft";
import MenuAcc from "./Components/MenuAcc";
import { CartContext } from "./Cart/CartContext";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import store from "./Store";


function App(props) {
  const [getQty, setQty] = useState(0)
  // console.log(getQty)

  // cập nhật dữ liệu khi tải lại trang
  useEffect(() => {
    let cart = JSON.parse(localStorage.getItem("cart")) || {};    
    let totalQty = 0;   
    Object.values(cart).map(qty => 
    totalQty += qty);   
    setQty(totalQty); // Cập nhật số lượng giỏ hàng vào context
  }, []);

  function tongQty(newQty){
    setQty(newQty)
  } 
  let params1 = useLocation();
  return (
    <>
    <Provider store={store}>
    <CartContext.Provider value={{
      tongQty:tongQty,
      getQty:getQty
    }}>
      <Header/>
        <section>
          <div className="container"> 
            <div className="row">
            {!params1.pathname.includes("cart") &&
            (params1['pathname'].includes("account") ? <MenuAcc /> : <MenuLeft />)}
              {/* {params1['pathname'].includes("account") ? <MenuAcc/> : <MenuLeft/>} */}
              {props.children}
            </div>
          </div>
        </section>
      <Footer/>
      </CartContext.Provider>
      </Provider>
    </>
  );
}

export default App;
