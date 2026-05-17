import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { faCartPlus, faTruckFast } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import {Badge,Navbar,Nav,Container} from 'react-bootstrap';
import { useDispatch,useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProduct } from '../redux/slice/productSlice';
function Header({insideHeader}) {
  const dispatch = useDispatch()
  const userWishlist = useSelector(state=>state.wishlistreducer)
  const userCart = useSelector(state=>state.cartReducer)
  return (
  <Navbar expand="lg" className="bg-primary fixed-top">
      <Container>
        <Navbar.Brand ><Link to={'/'} className='text-light text-decoration-none fw-bold'> 
        <FontAwesomeIcon icon={faTruckFast}/> Ecart</Link></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
           {insideHeader &&  <Nav.Item> <input onChange={e=>dispatch(searchProduct(e.target.value))}
            type="text" className='form-control' placeholder='Search Product Here' /> </Nav.Item>}

            <Link to={'/Wishlist'} className='text-light text-decoration-none fw-bold'> <FontAwesomeIcon icon={faHeart} 
            className='btn text-danger'/> Wishlist  <Badge pill bg="secondary">{userWishlist?.length}</Badge> </Link>

            <Link to={'/Cart'} className='text-light text-decoration-none fw-bold'> <FontAwesomeIcon icon={faCartPlus} 
            className='btn text-success'/> Cart <Badge pill bg="secondary">{userCart?.length}</Badge></Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
 
  )
}

export default Header