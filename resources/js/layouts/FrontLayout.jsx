import React from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/Footer'
import Header from '../components/Header'

function FrontLayout({children}) {
  return (
     <>
<div>
    
  <Header/>
<Navbar/>
  
  {children}

  <Footer/>
  
</div>

    
    </>
  )
}

export default FrontLayout