import { create } from 'zustand'

type CartItems = {
    code: string;
    description: string;
    price:number;
    image: string ;
    qty:number;
}
type CartTypes = {
    cartItems: CartItems[];
    addToCart: (item: CartItems) => void;
    removeToCart: (code: string) => void;
}
const useCart = create<CartTypes>((set) => ({
    cartItems: [],
    addToCart: (item: CartItems) => set((state: any) => {
        
        const existingItem = state.cartItems.find(
            (eachItem: CartItems) => eachItem.code === item.code
        )
        if (existingItem) {
            return {
                cartItems: state.cartItems.map((eachItem: CartItems) =>
                    eachItem.code === existingItem.code
                        ? { ...eachItem, qty: eachItem.qty + 1 } 
                        : eachItem
                )
            };
        }
        return {
            cartItems: [...state.cartItems, item]
        }
    }),
    removeToCart : (code : string) => set((state: any) => {
        return {
            cartItems: state.cartItems.filter(
                (items: CartItems) => items.code !== code
            )
        }
    })
}))

export default useCart