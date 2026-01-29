import { createBrowserRouter } from "react-router-dom";


// 
import App from "../App";
import Shoes from "../Pages/Shoes";
import CartList from "../Pages/CartList";
const Router = createBrowserRouter([
    {
        path:'/',
        element: <App />,
        children:[
            {
                index:true,
                element: <Shoes />
            },
            {
                path:'cart',
                element:<CartList/>
            }

        ]
    }
]);

export default Router;