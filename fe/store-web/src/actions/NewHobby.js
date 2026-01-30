//action click vào ad to cart
export const addNewHobby = (qty) => {
    return {
        type: "ADD_HOBBY",
        payload: qty
    }
}
//action click vào +,-,x trong giỏ hàng
export const updateCartQty = (qty) => {
    return {
      type: "UPDATE_CART_QTY",  // Đây là type của action, sẽ được xử lý trong reducer
      payload: qty  // Payload chứa dữ liệu bạn muốn gửi đi, ở đây là số lượng giỏ hàng
    }
}
