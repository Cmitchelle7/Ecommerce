import React from 'react'
import './cart.css'
import { AiOutlineClose } from 'react-icons/ai'
import { Link } from 'react-router-dom'

const Cart = ({cart, setCart, addToCart}) => {
// Increase cart quantity
const incQty = (product) => {
    const exist = cart.find((x) => {
        return x.id === product.id
      })
    
    setCart(cart.map((curElm) => {
        return curElm.id === product.id ? {...exist, qty: exist.qty + 1} : curElm
    }))
}

// Decrease cart quantity 
const decQty = (product) => {
    const exist = cart.find((x) => {
        return x.id === product.id
    })
    
setCart(cart.map((curElm) => {
    return curElm.id === product.id ? {...exist, qty: exist.qty - 1} : curElm
}))
}

// Remove cart product
const removeProduct = (product) => {
    const exist = cart.find((x) => {
        return x.id === product.id
    })
    if (exist.qty > 0) {
        setCart(cart.filter((x) => {
        return x.id !== product.id
    }))}
}

// Total Price
const totalPrice = cart.reduce((price, item) => price + item.qty * item.Price, 0) 

  return (
    <>
    <div className='cartcontainer'>
        {
            cart.length === 0 && 
            <div className='emptycart'>
            <h2 className='empty'>Your Cart is empty</h2>
            <Link to='/product' className='emptycartbtn'>Shop Now</Link>
            </div>
        }
        <div className='content'>
            {
                cart.map((curElm) => {
                    return (
                        <div className='cart_item' key={curElm.id}>
                            <div className='img_box'>
                                <img src={curElm.Img} alt={curElm.Title} />
                            </div>
                        <div className='detail'>
                        <div className='info'>
                            <h4>{curElm.Cat}</h4>
                            <h3>{curElm.Title}</h3>
                            <p>Price: ${curElm.Price}</p>
                            <div className='qty'>
                                <button className='incqty' onClick={() => incQty(curElm)}>+</button>
                                <input type='text' value={curElm.qty} />
                                <button className='decqty' onClick={() => decQty(curElm)}>-</button>
                            </div>
                            <h4>sub total: ${curElm.Price * curElm.qty}</h4>
                            </div>
                            <div className='close'>
                            <button onClick={() => removeProduct(curElm)}><AiOutlineClose /></button>
                            </div>
                        </div>
                        </div>
                    )
                })
            }
        </div>
        {
            cart.length > 0 &&
            <>
            <h2 className='totalprice'>total: ${totalPrice}</h2>
            <button className='checkout'>Checkout</button>
            </>
        }        
    </div>
    </>
  )
}

export default Cart