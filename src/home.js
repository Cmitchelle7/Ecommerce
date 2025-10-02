import React from 'react'
import { Link } from 'react-router-dom'
import { BsArrowRight} from 'react-icons/bs'
import { FiTruck } from 'react-icons/fi'
import { BsCurrencyDollar } from 'react-icons/bs'
import { BiHeadphone } from 'react-icons/bi'
import { CiPercent } from 'react-icons/ci'
import { AiOutlineShoppingCart, AiOutlineCloseCircle, AiFillHeart } from 'react-icons/ai'
import { BsEye } from 'react-icons/bs'
import { AiOutlineHeart } from 'react-icons/ai'
import HomeProduct from './homeproduct'
import './home.css'

function Home({detail, view, close, setClose, addToCart}) {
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
    <div className='top_banner'>
        <div className='container'>
            <div className='detail'>
                <h2>The Best notebook collection 2024</h2>
                <Link to='/product' className='link'>Shop now <BsArrowRight  /> </Link>
            </div>
            <div className='img_box'>
                <img src='./img/slider-img.png' alt='sliderimg'></img>
            </div>
        </div>
    </div>
    <div className='product_type'>
        <div className='container'>
            <div className='box'>
                <div className='img_box'>
                    <img src='./img/tp1.jpg' alt='mobile'></img>
                </div>
                <div className='detail'>
                    <p>23 products</p>
                </div>
            </div>
            <div className='box'>
                <div className='img_box'>
                    <img src='./img/tp2.jpg' alt='watch'></img>
                </div>
                <div className='detail'>
                    <p>18 products</p>
                </div>
            </div>
            <div className='box'>
                <div className='img_box'>
                    <img src='./img/tp3.jpg' alt='headphone'></img>
                </div>
                <div className='detail'>
                    <p>52 products</p>
                </div>
            </div>
            <div className='box'>
                <div className='img_box'>
                    <img src='./img/tp4.jpg' alt='mobile'></img>
                </div>
                <div className='detail'>
                    <p>23 products</p>
                </div>
            </div>
            <div className='box'>
                <div className='img_box'>
                    <img src='./img/tp5.jpg' alt='cpu'></img>
                </div>
                <div className='detail'>
                    <p>63 products</p>
                </div>
            </div>
        </div>
    </div>
    <div className='about'>
        <div className='container'>
            <div className='box'>
                <div className='icon'>
                    <FiTruck />
                </div>
        <div className='detail'>
            <h3>Free Shipping</h3>
            <p>Order above $1000</p>
        </div>
        </div>
        <div className='box'>
            <div className='icon'>
                <BsCurrencyDollar />
            </div>
        <div className='detail'>
            <h3>Return and Refund</h3>
            <p>Money back guarantee</p>
        </div>
        </div>
        <div className='box'>
            <div className='icon'>
                <CiPercent />
            </div>
        <div className='detail'>
            <h3>Member discount</h3>
            <p>on every order</p>
        </div>
        </div>
        <div className='box'>
            <div className='icon'>
                <BiHeadphone />
            </div>
        <div className='detail'>
            <h3>Customer support</h3>
            <p>Every time call support</p>
        </div>
        </div>
        </div>
    </div>
    <h1 style={{marginLeft: '50px'}}>Top Products</h1>
    <div className='product'>
        <div className='container'>
            {
                HomeProduct.map((curElm) => {
                    return (
                        <div className='box' key={curElm.id} >
                            <div className='img_box'>
                                <img src={curElm.Img} alt={curElm.Title} style={{zIndex: -1}} />
                    <div className='icon' style={{zIndex: '999'}}>
                        <li title='Add to cart 🛒' onClick={() => addToCart(curElm)}><AiOutlineShoppingCart /></li>
                        <li title='View Product details 👁️' onClick={() => view(curElm)}><BsEye /></li>
                        <li className='heart' title='Add to favourites ❤️'><AiFillHeart /></li>             
                    </div>
                            </div>
                        <div className='detail'>
                            <p>{curElm.Cat}</p>
                            <h3>{curElm.Title}</h3>
                            <h4>${curElm.Price}</h4>
                        </div>
                        </div>
                    )
                })
            }
        </div>
        <div className='banner'>
            <div className='container'>           
            <div className='detail'>
                <h4>LATTEST TECHNOLOGY ADDED</h4>
                <h3>Apple Ipad 10.2 9th Jan 2024</h3>
                <p><BsCurrencyDollar /> 986</p>
                <Link to='/product' className='link'>Shop Now<BsArrowRight /></Link>
            </div>
            <div className='img_box'>
                <img src='./img/slider-img.jpg' alt='slider-img' />
            </div>
        </div>
        </div>
    </div>
    </>
  )
}

export default Home