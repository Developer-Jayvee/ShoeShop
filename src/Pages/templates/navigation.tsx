import { Cart } from "iconoir-react";
import "../../assets/css/Navigation.css";
import useCart from "../../store/Cart";
import { useNavigate } from "react-router-dom";
export default function Navigation(){
    const cartCount = useCart( (state) => state.cartItems);
    const navigate = useNavigate()
    return(
        <>
            <div className="navigation">
                
                <div className="navigation-actions">
                   <button type='button' className="order-btn" onClick={() => navigate('/')}>Items</button>
                    <span className="cart"  onClick={() => navigate('/cart')}>
                        <span className="notification-count">{cartCount.length}</span>
                        <Cart />
                    </span>
                </div>
            </div>
        </>
    )
}