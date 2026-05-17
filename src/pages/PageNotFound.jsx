import React from 'react'
import { Link } from 'react-router-dom'

function pageNotFound() {
  return (
   
    <div style={{height:'90vh'}} className='d-flex justify-content-center align-items-center flex-column'>
    <img className='w-25' src="https://external-preview.redd.it/right-or-wrong-redirect-404-pages-to-the-homepage-v0-mpozTsXk3-xMz3kr5vKnNEp_9SXpGPCx2_kU0pDVu9g.jpg?auto=webp&s=abd5e93400aa5bace75237db4d899a13174dc585" alt="Page Not Found" />
    <Link to={'/'} className='btn btn-dark'>Back to Home</Link>
   </div>
  )
}

export default pageNotFound