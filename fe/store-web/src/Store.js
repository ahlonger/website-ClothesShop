import { legacy_createStore as createStore } from "redux";
import rootReducer from "./Reducers/Index";

//  Tính tổng qty từ localStorage
let cart = {};
try {
  cart = JSON.parse(localStorage.getItem("cart")) || {};
} catch (e) {
  cart = {};
}
const totalQty = Object.values(cart).reduce((total, qty) => total + qty, 0);

//  Khởi tạo Redux với qty từ localStorage
const preloadedState = {
  hobby: {
    qty: totalQty
  }
};

const store = createStore(rootReducer)

export default store;