import React, { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Nav from './Nav'
import Rout from './rout'
import Footer from './footer'
import ProductDetail from './ProductDetail'

function App () {
// Add to cart
const [cart, setCart] = useState([])
const [close, setClose] = useState(false)

// product detail
const [detail, setDetail] = useState([])
// filter product
  const [product, setProduct] = useState(ProductDetail)
  const searchbtn = (product) => {
    const change = ProductDetail.filter((x) => {
      return x.Cat === product
      // product in line 19 and 17 is value of the input the user searches
    })
    setProduct(change)
  }
// product detail
const view = (product) => {
  setDetail([{...product}])
  setClose(true)
}

// Add to cart
const addToCart = (product)  => {  
  const exist = cart.find((x) => {
    return x.id === product.id
  })

  exist ? alert("This Product is already added to the cart") : setCart([...cart, 
    {...product, qty: 1}]); alert("Product is added to cart")
}
  return (
    <>
    <BrowserRouter>
    <Nav searchbtn={searchbtn} />
    <Rout product={product} setProduct={setProduct} detail={detail} view={view} close={close}
    setClose={setClose} cart={cart} setCart={setCart} addToCart={addToCart} />
    <Footer />
    </BrowserRouter>
    </>
)
}

export default App