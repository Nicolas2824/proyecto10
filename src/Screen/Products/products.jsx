import React from 'react'
import './products.css'
import StarRateIcon from '@mui/icons-material/StarRate';
import StarOutlineOutlinedIcon from '@mui/icons-material/StarOutlineOutlined';
import productsDetail from './products.json'
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../../redux/actions/actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
const Products = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);
    const handleAddToCart = (item) => {
        toast.success("Añadido al carrito", {
            position:"bottom-right"
        });
        
        dispatch(addToCart(item));
    }
    return (
        <div className="productPage">
            <div className="productTopBanner">
                <div className="productTopBannerItems">
                    Electronicos
                </div>
                <div className="productTopBannerItemsSubMenu">Accesorios y Mobiles</div>
                <div className="productTopBannerItemsSubMenu">Accesorios y Laptops</div>
                <div className="productTopBannerItemsSubMenu">TV y entretenimiento</div>
                <div className="productTopBannerItemsSubMenu">Audio y Parlantes</div>
                <div className="productTopBannerItemsSubMenu">Accesorios y Cámaras</div>
                <div className="productTopBannerItemsSubMenu">Computadoras de Escritorio</div>
                <div className="productTopBannerItemsSubMenu">Tecnología Inteligente</div>
            </div>

            <div className="productsPageMain">
                <div className="productsPageMainLeftCategory">
                    <div className="productsPageMainLeftCategoryTitle">Categoría</div>
                    <div className="productsPageMainLeftCategoryContent">
                        <div className="productsPageMainLeftCategoryTitleContent">Computadoras</div>
                        <div className="productsPageMainLeftCategoryContentSub">Macbooks</div>
                        <div className="productsPageMainLeftCategoryContentSub">Amazon Prime</div>
                        <div className="productsPageMainLeftCategoryContentSub">Reseñas</div>

                        <div className="ratingLeftBox">
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <div className="andUp">Calificar</div>
                        </div>

                        <div className="ratingLeftBox">
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <div className="andUp">Calificar</div>
                        </div>

                        <div className="ratingLeftBox">
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <div className="andUp">Calificar</div>
                        </div>

                        <div className="ratingLeftBox">
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarOutlineOutlinedIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <div className="andUp">Calificar</div>
                        </div>

                        <div className="productsPageMainLeftCategoryContentSub">Amazon Prime</div>
                        <div className="productsPageMainLeftCategoryContentSub">Reseñas</div>

                        <div className="productsPageMainLeftCategoryContentSub">Amazon Prime</div>
                        <div className="productsPageMainLeftCategoryContentSub">Reseñas</div>

                        <div className="productsPageMainLeftCategoryContentSub">Amazon Prime</div>
                        <div className="productsPageMainLeftCategoryContentSub">Reseñas</div>

                        <div className="productsPageMainLeftCategoryContentSub">Amazon Prime</div>
                        <div className="productsPageMainLeftCategoryContentSub">Reseñas</div>

                        <div className="productsPageMainLeftCategoryContentSub">Amazon Prime</div>
                        <div className="productsPageMainLeftCategoryContentSub">Reseñas</div>
                    </div>
                </div>

                <div className="productsPageMainRight">
                    <div className="productsPageMainRightTopBanner">
                        1-5 de 5 resultados de <span className='productsPageMainRightTopBannerSpan'>Macbooks</span>
                    </div>

                    <div className="itemsImageProductPage">

                        {
                            productsDetail.product.map((item, index) => {
                                return (
                                    <div className="itemsImageProductPageOne" key={item.id}>
                                        <div className="imgBlockitemsImageProductPageOne">
                                            <img src={item.imageUrl} className='productImageProduct' alt="image-product" />
                                        </div>
                                        <div className="productNameProduct">
                                            <div>{item.name}</div>
                                            <div className="productNameProductRating">
                                                <StarRateIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                                <StarRateIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                                <StarRateIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                                <StarRateIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                                <StarOutlineOutlinedIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                            </div>
                                            <div className="priceProductDetailPage">
                                                <div className="currencyText">$</div>
                                                <div className="rateHomeDetail">
                                                    <div className="rateHomeDetailsPrice">{item.price}</div>
                                                    <div className="addtobasketBtn" onClick={()=>{handleAddToCart(item)}}>Añadir al carrito</div>
                                                </div>
                                            </div>
                                            <div className="offProductPage">Hasta 10% de descuento</div>
                                            <div className="freeDeliveryHomepage">Entrega gratis por E-COMMERCE</div>

                                        </div>
                                    </div>
                                )
                            })
                        }



                    </div>

                </div>
            </div>
            <ToastContainer />
        </div>
    )
}

export default Products