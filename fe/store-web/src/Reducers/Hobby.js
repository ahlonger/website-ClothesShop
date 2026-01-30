const initialState ={
    qty:0
}

const hobbyReducer = (state = initialState,action)=>{

    switch (action.type){
        case "ADD_HOBBY":
            return {
                ...state,
                qty: action.payload
            };
        case "UPDATE_CART_QTY":
            return {
                ...state,
                qty: action.payload,
            };
        default:
            return state;
    }
}
export default hobbyReducer;