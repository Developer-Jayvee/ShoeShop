
import useCart from "../store/Cart"
type CartItems = {
    code: string;
    description: string;
    price:number;
    image: string ;
    qty:number;
}
export default function CartService(){
    const addToCart = useCart((state) => state.addToCart);
    const removeToCart = useCart( (state) => state.removeToCart);
    const add = (items: CartItems) : void => addToCart(items)
    const remove = ( code : string) : void => removeToCart(code)
    return { 
        add,
        remove,
        addToCart
    }
}