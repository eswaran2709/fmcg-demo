import {Routes,Route,useLocation} from 'react-router-dom'
import {useEffect} from 'react'
import {Layout,Home,Shop,Product,Checkout,Track} from './pages/Storefront'
import {Admin,Dashboard,Products,Orders,Coupons,Settings} from './pages/Admin'
export default function App(){const {pathname}=useLocation();useEffect(()=>window.scrollTo(0,0),[pathname])
return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="shop" element={<Shop/>}/><Route path="product/:id" element={<Product/>}/><Route path="checkout" element={<Checkout/>}/><Route path="track" element={<Track/>}/><Route path="track/:id" element={<Track/>}/></Route>
<Route path="admin" element={<Admin/>}><Route index element={<Dashboard/>}/><Route path="products" element={<Products/>}/><Route path="orders" element={<Orders/>}/><Route path="coupons" element={<Coupons/>}/><Route path="settings" element={<Settings/>}/></Route></Routes>}
