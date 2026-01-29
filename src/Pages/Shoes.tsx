
import Card from "../Components/Card"
import NikeWhite from "../assets/images/shoes/nike-white.png"
import BrownShoes from "../assets/images/shoes/shoe-brown.png"
import CartService from "../Services/CartService"
import { useState } from "react"
type ShoeDetails = {
    code: string;
    description: string;
    price: number;
    image: string;
    qty:number;
}
export default function Shoes() {
    const { add } = CartService();
    const [availableShoes , setAvailableShoes ] = useState<ShoeDetails[]>([
        { code:'NW1', description: "Nike White", price: 20000, image: NikeWhite , qty : 1 },
        { code:'NB1' , description: "Nike Brown", price: 30000, image: BrownShoes , qty : 1 }
    ]);
    const handleAddtoCart = (item : ShoeDetails) : void => add(item)
    const handleChangeQty = (code : string , newQty : number ) => {
        setAvailableShoes(prevShoes => {
                return prevShoes.map(
                    (shoeList : ShoeDetails) => shoeList.code === code  
                    ? {...shoeList, qty : newQty}
                    : shoeList
                )
            }
        )
    }
    return (
        <div className="item-list">
          
            {availableShoes.map((shoe,index) => (
                <Card key={index} addToCart={ () => handleAddtoCart(shoe) } changeQty={(code: string , qty : number ) => handleChangeQty(code , qty) } data={shoe} />
            ))}
        </div>
    )
}   