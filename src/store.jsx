import {createContext,useContext,useEffect,useState} from 'react'
import {seed} from './data'
const C=createContext(),today=()=>new Date().toISOString().slice(0,10)
export const useStore=()=>useContext(C)
const usePersist=(k,init)=>{const [v,s]=useState(()=>{try{return JSON.parse(localStorage.getItem('kx_'+k))??init}catch{return init}});useEffect(()=>localStorage.setItem('kx_'+k,JSON.stringify(v)),[k,v]);return [v,s]}
export function Provider({children}){
const [products,setProducts]=usePersist('products',seed.products),[orders,setOrders]=usePersist('orders',seed.orders),[coupons,setCoupons]=usePersist('coupons',seed.coupons),[settings,setSettings]=usePersist('settings',seed.settings),[cart,setCart]=usePersist('cart',[])
const [toast,setToast]=useState(''),[drawer,setDrawer]=useState(false),[code,setCode]=useState('')
const notify=m=>{setToast(m);setTimeout(()=>setToast(''),2200)}
const add=(id,q=1)=>{const p=products.find(x=>x.id===id),cur=cart.find(c=>c.id===id)?.q||0;if(cur+q>p.stock)return notify('Only '+p.stock+' in stock');setCart(cart.some(c=>c.id===id)?cart.map(c=>c.id===id?{...c,q:c.q+q}:c):[...cart,{id,q}]);notify('Added to cart');setDrawer(true)}
const setQty=(id,q)=>setCart(q<1?cart.filter(c=>c.id!==id):cart.map(c=>c.id===id?{...c,q}:c))
const lines=cart.map(c=>({...products.find(p=>p.id===c.id),q:c.q})).filter(l=>l.id)
const subtotal=lines.reduce((s,l)=>s+l.price*l.q,0)
const cp=coupons.find(c=>c.code===code.trim().toUpperCase()&&c.active&&subtotal>=c.min&&c.used<c.limit&&c.expires>=today())
const discount=cp?Math.round(cp.type==='pct'?subtotal*cp.value/100:Math.min(cp.value,subtotal)):0
const delivery=!subtotal||subtotal-discount>=settings.freeShip?0:settings.shipFee,total=subtotal-discount+delivery
const placeOrder=cust=>{if(!lines.length)return null;const bad=lines.find(l=>l.q>l.stock);if(bad){notify(bad.name+' is out of stock');return null}
const o={id:'KX'+Date.now().toString().slice(-7),date:today(),status:'Order Placed',cust,items:lines.map(l=>({id:l.id,name:l.name,price:l.price,q:l.q})),subtotal,discount,delivery,total,coupon:cp?.code||'',tracking:'',notes:''}
setOrders([o,...orders]);setProducts(products.map(p=>{const l=lines.find(x=>x.id===p.id);return l?{...p,stock:p.stock-l.q}:p}));if(cp)setCoupons(coupons.map(c=>c.code===cp.code?{...c,used:c.used+1}:c));setCart([]);setCode('');return o.id}
const reset=()=>{Object.keys(localStorage).filter(k=>k.startsWith('kx_')).forEach(k=>localStorage.removeItem(k));location.href='/'}
useEffect(()=>{document.body.style.overflow=drawer?'hidden':''},[drawer])
return <C.Provider value={{products,setProducts,orders,setOrders,coupons,setCoupons,settings,setSettings,cart,add,setQty,lines,subtotal,discount,delivery,total,code,setCode,cp,placeOrder,toast,notify,drawer,setDrawer,reset}}>{children}</C.Provider>}
