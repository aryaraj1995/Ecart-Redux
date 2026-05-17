import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        // add to cart view wishlist component,payload - entire product object
        addToCart:(state,action)=>{
            const existingItem =state?.find(item=>item?.id == action.payload.id)
            if(existingItem){
              existingItem.quantity += 1
                existingItem.totalprice = existingItem.quantity * existingItem.price
                const remainingitems =state?.filter(item=>item.id != existingItem.id)
                state ={...remainingitems,existingItem}
            }else{
                state.push({...action.payload,quantity:1,totalprice:action.payload.price})
             
            }
        },
        // remove cart item, cart component,id-payload
     removeCartItem:(state,action)=>{
        return state.filter(item=>item.id !=action.payload)
     },
     incrementcart:(state,action)=>{
      const existingProduct =state?.find(item=>item?.id == action.payload)
      console.log(existingProduct);
      const remainingProduct =state?.filter(item=>item.id != action.payload)
            existingProduct.quantity += 1
            existingProduct.totalprice = existingProduct.quantity * existingProduct.price
               
            state ={...remainingProduct,existingProduct}
     },
      decrementcart:(state,action)=>{
      const existingProduct =state?.find(item=>item?.id == action.payload)
      console.log(existingProduct);
      const remainingProduct =state?.filter(item=>item.id != action.payload)
            existingProduct.quantity -= 1
            existingProduct.totalprice = existingProduct.quantity * existingProduct.price
               
            state ={...remainingProduct,existingProduct}
     },
     emptyCart :(state)=>{
        return []
     }

    }
})
export const {addToCart,removeCartItem,incrementcart,decrementcart,emptyCart} = cartSlice.actions
export default cartSlice.reducer