import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ThemeContext } from '../themeContext/ThemeProvider'

const Product = ({ product }) => {
    console.log(product)
    const {theme} = useContext(ThemeContext)
    return (
        <div className="col-12 col-md-6 col-lg-3">
            <div className={`card 
            ${theme === 'dark' && 'bg-dark'}
            `}
            
            style={{width: "18rem"}}>
                <img src={product.image} className="card-img-top customImgCard" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title text-danger">{product.title}</h5>
                        <p className='lead text-danger'>
                            Price : &#8377; {product.price}
                        </p>
                        <Link to={`/dashboard/product-details/${product.id}`} className="btn btn-primary me-2">Read More</Link>
                        <button className='btn btn-success'>Add To Cart</button>
                    </div>
            </div>
        </div>
    )
}

export default Product