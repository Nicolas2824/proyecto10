import React,{useState,useEffect} from 'react'
import './cart.css'
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '../../redux/actions/actions.js';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'

const Cart = () => {
    const [cartItem, setCartItem] = useState([]);
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);
    let a = 0;
    let cost = cartItems.map((item) => {return a = a+ item.price})

    useEffect(()=>{
        setCartItem(cartItems);
    },[cartItems])

    const handleRemoveFromCart = (id) => {
        toast.error("Objeto removido del carro",{
            position:"bottom-right"
        })
        dispatch(removeFromCart(id));
    }
  return (
    <div className="cart">

        <div className="topLeftCart">
            <div className="topLeftCartTitle">Carrito de Compras</div>
            <div className="desellectAllCart">Borrar todo</div>
            <div className="cartPriceTextDivider">Precio</div>

            <div className="cartItemsDiv">
                {
                    cartItems.map((item,ind) => {
                        return(
                            <div className="cartItemBlock">
                    <div className="cartItemLeftBlock">
                        <div className="cartItemLeftBlockImage">
                            <img className='cartItemLeftBlocking' src={item.imageUrl} alt="imgCarrito" />
                        </div>
                        <div className="cartItemLeftBlockDetails">
                            <div className="cartItemProductName">{item.name}</div> 
                            <div className="inStockCart">En Stock</div>
                            <div className="elgFreeShp">Elegible para compras gratis</div>
                            <div className="commerceFullFilledImage"><img className='fullfillImg' src="https://m.media-amazon.com/images/G/31/marketing/fba/fba-badge_18px._CB485936079_.png" alt="commercefilledImg" /></div>
                            <div className="removeFromCart" onClick={()=>{handleRemoveFromCart(item.id)}}>Remover del carro</div>
                        </div>
                    </div>

                    <div className="cartItemRightBlock">
                        $ {item.price}
                    </div>
                </div>
                        );
                    })
                }

                
            </div>

        </div>

        <div className="topRightCart">
            <div className="subTotalTitle">Subtotal ({cartItem.length} items) : <span className='subTotalTitleSpan'>$ {a}</span></div>
            <div className="giftAddto">
                <input type="checkbox" />
                <div>Esta orden es un regalo</div>
            </div>
            <div className="proceedToBuy">Proceder al Pago</div>

        </div>
        <ToastContainer />
    </div>
  )
}

export default Cart