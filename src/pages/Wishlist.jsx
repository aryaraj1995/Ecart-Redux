import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Header from '../components/Header'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartPlus, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { removeWishlist } from '../redux/slice/wishlistSlice';
import Swal from 'sweetalert2';
import { addToCart } from '../redux/slice/cartSlice';

function Wishlist() {
  const userWishlist = useSelector(state=>state.wishlistreducer)
  const userCart = useSelector(state=>state.cartReducer)
  const dispatch = useDispatch()
 const handleCart = (product) => {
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
     })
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
    <Header/>
      <div className='container my-5'>
        { userWishlist?.length>0?
          <>
        <h1 className='pt-5 text-primary'>User Wishlist</h1>
        <div className='row pt-5'>
          {/* Duplicating card */}
         { userWishlist?.map(item=>(
          <div className='col-md-3 mb-2'>
            {/* card */}
            <Card className='rounded shadow border'>
              <Card.Img
                style={{ height: "250px" }}
                variant="top"
                src={item?.thumbnail} />
              <Card.Body className='text-center'>
                <Card.Title>{item.title}</Card.Title>
                <div className='d-flex justify-content-evenly'>
                  <button onClick={()=>dispatch(removeWishlist(item?.id))} className='btn text-danger fs-4'> 
                    <FontAwesomeIcon icon={faHeartCircleXmark}/> </button>
                  <button onClick={ ()=>handleCart(item)} className='btn text-success fs-4'> 
                    <FontAwesomeIcon icon={faCartPlus}/> </button>
                </div>
              </Card.Body>
            </Card>
          </div>
         ))
          
          }

        </div>
        </>
        :
        <div style={{height:'100vh'}} className='d-flex flex-column justify-content-center
         align-items-center'>
          <img className='w-25' src="https://bexcart.com/assets/images/empty-cart.gif" alt="wishlist" />
          <h1>Your wishlist is empty</h1>
         <Link to={'/'} className='btn btn-primary'>Add More</Link>
        </div>
        }
       
      </div>
    </>
  )
}

export default Wishlist