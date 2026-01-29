
import { CartPlus , XmarkSquare} from "iconoir-react"
import "../assets/css/Card.css"
import { useState } from "react";
import { useLocation } from "react-router-dom";

type shoeDetails = {
    code: string;
    description: string;
    price:number;
    image: string ;
    qty:number;
}
type CardProps = {
    data: shoeDetails;
    addToCart?: () => void;
    removeToCart?: (code : string) => void;
    changeQty: (code : string , qty : number ) => void;
}
export default function Card({ data , addToCart , changeQty , removeToCart }: CardProps){
    const [ qtyCount , setQtyCount ] = useState<number>(data.qty || 0);
    const location = useLocation();
    const handleQtyChange = (e: React.ChangeEvent<HTMLInputElement>  ) => {
        const newQty = Number(e.target.value);
        if(newQty > 0){
            setQtyCount(newQty)
            changeQty(data.code ,newQty);
        }
    }
    const handleRemoveCart = () => ( removeToCart || ( () => {}))(data.code)
    const isCartModule :boolean = location.pathname !== '/cart';
    
    return (
        <>
            <div className="card">
                <div className="header">
                    <div className="shoe-image">
                        <img src={data.image} alt="Nike White"/>
                    </div>
                </div>
                <div className="body">
                    <p>{ data.description }</p>
                </div>
                <div className="footer">
                    <p>Php {data.price}</p>
                    <div className="action">
                        <button onClick={addToCart} style={!isCartModule ? {display:'none'} : {}}>
                            <CartPlus />
                        </button>
                        <button style={isCartModule ? {display:'none'} : {}} onClick={ handleRemoveCart }>
                            <XmarkSquare />
                        </button>
                        <input type="number" value={qtyCount} onChange={handleQtyChange} />
                    </div>
                </div>
            </div>
        </>
    )
}