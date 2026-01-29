
import { useState } from "react";
import Card from "../Components/Card";
import useCart from "../store/Cart"
import CartService from "../Services/CartService";

type CartTypes = {
    code: string;
    description: string;
    price: number;
    image: string;
    qty: number;
}
type Action =  "remove" | "update"
type UpdateType =   {
    code : string;
    newQty : number;
    action : Action 
}
type UpdateProps = {
    actions : UpdateType
}
export default function CartList() {
    const cartList = useCart((state) => state.cartItems);
    const { remove } = CartService();
    const [availableShoes, setAvailableShoes] = useState<CartTypes[]>(cartList)
    const updateShoes = ({ actions } : UpdateProps) => {
        setAvailableShoes(prevShoes => {
            if(actions.action === "remove"){
                remove(actions.code)
                return prevShoes.filter(
                    (shoeList : CartTypes) => shoeList.code !== actions.code
                );
            }
            return prevShoes.map(
                (shoeList: CartTypes) => shoeList.code === actions.code
                    ? { ...shoeList, qty: actions.newQty }
                    : shoeList
            )
        })
    }
    const handleChangeQty = (code: string, newQty: number , action : Action) =>updateShoes({ actions:{ code , newQty , action }} )
    const handleRemovingCart = (code: string, newQty: number , action : Action) => updateShoes({ actions:{ code , newQty , action }} )
    return (
        <>
            <div className="item-list">
                {availableShoes.map((shoe, index) => (
                    <Card key={index} data={shoe} changeQty={(code: string, qty: number) => handleChangeQty(code, qty ,'update')} removeToCart={(code: string) => handleRemovingCart(code , 1 , 'remove')} />
                ))}
            </div>
        </>
    )
}