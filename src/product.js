import React from 'react'
import './product.css'
import { AiFillHeart, AiOutlineCloseCircle, AiOutlineShoppingCart } from 'react-icons/ai'
import { BsEye } from 'react-icons/bs'
import { AiOutlineHeart } from 'react-icons/ai'
import {useAuth0} from '@auth0/auth0-react'
import ProductDetail from './ProductDetail'

const Product = ({product, setProduct, detail, view, close, setClose, addToCart}) => {
    const {loginWithRedirect, isAuthenticated} = useAuth0()
function filterproduct(product) {
    const update = ProductDetail.filter((x) => {
        return x.Cat === product;
    })
    setProduct(update)
}
const AllProducts = () => {
    setProduct(ProductDetail)
}
  return (
    <>
   {
    close ? 
    <div className='product_detail'>
    <div className='container'>
    <button onClick={() => setClose(false)} className='closebtn'><AiOutlineCloseCircle /></button>
        {
            detail.map((curElm) => {
                return (
                    <div className='productbox'>
                        <div className='img-box'>
                            <img src={curElm.Img} alt={curElm.Title} />
                        </div>
                    <div className='detail'>
                        <h4>{curElm.Cat}</h4>
                        <h2>{curElm.Title}</h2>
                        <p>A screen everyone will love: Whether your family is streaming or video chatting with friends tablet A8...</p>
                        <h3>{curElm.Price}</h3>
                        <button>Add To Cart</button>
                    </div>
                    </div>
                )
            })
        }
    <div className='productbox'></div>
    </div>
</div> : null
   }
   <div className='products'>
    <h2># Products</h2>
    <p>Home . Products</p>
    <div className='products'>
        <div className='container'>
            <div className='filter'>
                <div className='categories'>
                    <h3>Categories</h3>
                    <ul>
                        <li onClick={() => AllProducts("All Products")}>All Products</li>
                        <li onClick={() => filterproduct("Tablet")}>Tablet</li>
                        <li onClick={() => filterproduct("Smart Watch")}>Smart Watch</li>
                        <li onClick={() => filterproduct("Headphone")}>Headphone</li>
                        <li onClick={() => filterproduct("Camera")}>Camera</li>
                        <li onClick={() => filterproduct("Gaming")}>Gaming</li>
                    </ul>
                </div>
            </div>
        <div className='productbox'>
            <div className='content'>
                {
                product.map(curElm => (
                <>
                    <div className='box' key={curElm.id} >
                        <div className='img_box'>
                            <img src={curElm.Img} alt={curElm.Title}></img>
                            <div className='icon'>
                        {
                            isAuthenticated ?
                            <li title='Add to cart 🛒' onClick={() => addToCart(curElm)}><AiOutlineShoppingCart /></li>
                            : 
                            <li title='Add to cart 🛒' onClick={() => loginWithRedirect()}><AiOutlineShoppingCart /></li>
                        }
                                <li title='View Product details 👁️' onClick={() => view(curElm)}><BsEye /></li>
                                <li className='heart' title='Add to favourites ❤️'><AiFillHeart /></li>             
                            </div>
                            </div>
                        <div className='detail'>
                            <p>{curElm.Cat}</p>
                            <h3>{curElm.Title}</h3>
                            <h4>{curElm.Price}</h4>
                        </div>
                        </div>
                </>
                    ) )
                }
            </div>
        </div>
        </div>
    </div>
    </div>
    </>
  )
}

export default Product