import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {getAllProducts} from '../redux/slice/productSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons'
function Home() {
  const {loading,
    allProducts,
    error} =useSelector(state=>state.productReducer)

  const dispatch =useDispatch()

  // pagination logic
  const [currentPage,setCurrentPage] =useState(1)
  const productperPage =8
  const totalPages =Math.ceil(allProducts?.length/productperPage)
  const currentPageLastIndex = currentPage * productperPage
  const currentPageFirstIndex = currentPageLastIndex - productperPage
  const visibleProductArray = allProducts?.slice(currentPageFirstIndex,currentPageLastIndex)

  useEffect(()=>{
    dispatch(getAllProducts())
  },[])
   
  const navigateNextPage =()=>{
    currentPage != totalPages && setCurrentPage(currentPage+1)

  }
  const navigatePerPage =()=>{
    currentPage != 1 && setCurrentPage(currentPage-1)
  }
  return (
    <>
      <Header insideHeader />
      <div className='m-5'>
        {
          loading ?
          <div className='text-center my-5 p-5 fw-bolder'>Loading...</div>
          :
          <div className='row pt-5'>
          
          {/* Duplicating card */}
          {
            allProducts?.length>0 ?
           visibleProductArray?.map(product=>(
           <div className='col-md-3 mb-2' key={product.id}>
            {/* card */}
            <Card className='rounded shadow border'>
              <Card.Img style={{ height: "250px" }} variant="top" src={product.thumbnail}/>
              <Card.Body className='text-center'>
                <Card.Title>{product.title}</Card.Title>
                <Link to={`/product/${product?.id}`} className='btn btn-primary'>
                  View More
                </Link>
              </Card.Body>
            </Card>
          </div>

  )) :
            <div className='fw-bolder'>Product not found</div>
          }
         
        </div>
        }

        {/* pagination */}
        <div className='text-center my-3 fs-5 fw-bolder'> 
          <button onClick={navigatePerPage} className='btn'> <FontAwesomeIcon icon={faBackward} /></button>
          {currentPage} of {totalPages}
          <button onClick={navigateNextPage} className='btn'> <FontAwesomeIcon icon={faForward} /> </button>
        </div>
      </div>
    </>
  )
}

export default Home