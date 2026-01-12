import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../layout/App";
import HomePage from "../../features/home/HomePage";
import NewArrivals from "../../features/NewArrivals/NewArrivals";
import NotFound from "../../errors/NotFoundError";
import ServerError from "../../errors/ServerError";
import Shop from "../../features/shop/Shop";
import ProductDetails from "../../features/shop/ProductDetails";
import CartPage from '../../features/shop/CartPage';
import CollectionsPage from "../../features/Collections/CollectionsPage";
import NewArrivalsPage from "../../features/NewArrivals/NewArrivals";
import AuthPages from "../../features/home/Authpages";
import ProductsPage from "../../features/Products/ProductsPage";
import RoomScanner from "../../features/Scanner/RoomScanner";

export const router=createBrowserRouter([
    {path:'/',
     element:<App/>,
    children:[
        {path:'',element:<HomePage/>},
        {path:'shop',element:<Shop/>},
        {path:'new-arrivals',element:<NewArrivalsPage/>},
        {path:'cart',element:<CartPage/>},
        {path:'collections',element:<CollectionsPage/>},
        {path:'loginPage',element:<AuthPages/>},
        // {path:'basket',element:<BasketPage/>},
        {path:'product/:id',element:<ProductDetails/>},
        {path:'products/:type',element:<ProductsPage/>},
        {path:'not-found',element:<NotFound/>},
        {path:'server-error',element:<ServerError/>},
        {path:'*',element:<Navigate replace to='/not-found'></Navigate>},
        {path:'/smartSuggest',element:<RoomScanner/>}
    ]
    }
]
)