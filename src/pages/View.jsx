import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist } from '../redux/slice/wishlistSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';
import { addToCart } from '../redux/slice/cartSlice';
function View() {
  const {id} =useParams()
  console.log(id);

  const { allProducts} = useSelector(state=>state.productReducer)
  const [product,setProduct] = useState({})
  console.log(product);
  const userWishlist = useSelector(state=>state.wishlistreducer)
  const userCart = useSelector(state=>state.cartReducer)

  const dispatch = useDispatch()

   useEffect(()=>{
    setProduct(allProducts?.find(item=>item?.id==id))
   },[])

   const handleWishlist = () => {
  console.log("inside handlewishlist");
  console.log( userWishlist);
  
  const existingProduct = userWishlist?.find(
    item => item?.id == product?.id
  )
    console.log(existingProduct);
    
    
  if (existingProduct) {
    Swal.fire({
      title: "Sorry!!",
      text: "Product already in wishlist",
      icon: "error",
      confirmButtonText: 'ok'
    })
  } else {
    dispatch(addToWishlist(product))
    Swal.fire({
      title: "Success!!",
      text: "Product added to wishlist",
      icon: "success",
      confirmButtonText: 'ok'
    })
  }
   }

    const handleCart = () => {
  console.log("inside handleCart");
  // check product in cart/not
 
  const existingProduct = userCart?.find(item => item?.id == product?.id)
   dispatch(addToCart(product))
    
    
  if (existingProduct) {
    Swal.fire({
     title: "Success!!",
      text: "Product Quantity Incremented",
      icon: "success",
      confirmButtonText: 'ok'
    });
  } else {
    Swal.fire({
      title: "Success!!",
      text: "Product added to Cart",
      icon: "success",
      confirmButtonText: 'ok'
    })
  }
   }
  
  return (
    <>
      <Header />
     <div className='container my-5'>
        <div className='row pt-5 align-items-start'>
          <div className='col-lg-6'>
            <img className='img-fluid' src={product?.thumbnail} alt="product image" />
            <div className='d-flex justify-content-evenly mt-5'>
              <button onClick={handleWishlist} className='btn btn-info'>Add to Wishlist</button>
              <button onClick={handleCart} className='btn btn-success'>Add to Cart</button>
            </div>
          </div>
          <div className='col-lg-6'>
            <h3>{product?.title}</h3>
            <h2 className='text-danger'>$:{product?.price}</h2>
            <h4>Brand:{product?.brand}</h4>
            <h4>Category:{product?.category}</h4>
            <h4>Description:{product?.description}</h4>
            <h3 className='mt-4'>Client Reviews:</h3>
           {
            product?.reviews?.map((item,index)=>(
               <div key={`${item?.date}-${index}`} className='border rounded p-2 shadow mb-2'>
              <p><span className='fw-bolder'>Name :</span>{item?.comment}</p>
              <p>Rating :{item?.rating} <FontAwesomeIcon icon={faStar} className='text-warning'/> </p>
            </div>
            ))
           }
           
          </div>
        </div>
     </div>
    </>
  )
}

export default View