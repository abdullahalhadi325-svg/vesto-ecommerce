import React,{useEffect,useMemo,useRef,useState} from "react";
import {seed,CATEGORIES,DISTRICTS} from "./lib/data.js";
import {SIZES,fmt,totalStock,discountPct,cartTotals,canAdd,decrementStock,validBdPhone,STATUSES,revenueByDay} from "./lib/calc.js";

const KEY="vesto-demo-v1";
const load=()=>{try{const s=localStorage.getItem(KEY);if(s)return JSON.parse(s);}catch(e){}return seed();};
const I={
 home:"M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z",
 grid:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
 bag:"M6 8h12l1 13H5L6 8zM9 8V6a3 3 0 0 1 6 0v2",
 heart:"M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 5.5-8 11-8 11z",
 user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6",
 search:"M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM20 20l-3.8-3.8",
 sliders:"M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1M16 5v4M10 10v4M18 15v4",
 x:"M6 6l12 12M18 6L6 18", check:"M5 13l4 4L19 7",
 truck:"M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01",
 shield:"M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z",
 refresh:"M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5",
 cash:"M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
 chart:"M5 20V10M12 20V4M19 20v-7",
 box:"M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8",
 tag:"M4 4h7l9 9-7 7-9-9zM8 8h.01",
 star:"M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z",
 arrow:"M5 12h14M14 6l6 6-6 6", back:"M19 12H5M11 6l-6 6 6 6",
 plus:"M12 5v14M5 12h14", minus:"M5 12h14",
 ruler:"M3 17L17 3l4 4L7 21zM8 16l1.5 1.5M11 13l1.5 1.5M14 10l1.5 1.5",
};
const Icon=({n,s=22,cls=""})=>(<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}><path d={I[n]}/></svg>);
const T={
 en:{home:"Home",shop:"Shop",cart:"Cart",wish:"Wishlist",account:"Account",search:"Search panjabi, polo, hoodie…",addCart:"Add to cart",buyNow:"Buy now",checkout:"Checkout",placeOrder:"Place order",total:"Total",subtotal:"Subtotal",delivery:"Delivery",discount:"Discount",free:"FREE",size:"Size",qty:"Qty",best:"Best sellers",newArr:"New arrivals",collections:"Collections",shopNow:"Shop now",track:"Track order",admin:"Admin",results:"products",filters:"Filters",sort:"Sort",apply:"Apply",clear:"Clear all",coupon:"Coupon code",applyCoupon:"Apply",myOrders:"My orders",sizeGuide:"Size guide"},
 bn:{home:"হোম",shop:"শপ",cart:"কার্ট",wish:"পছন্দ",account:"অ্যাকাউন্ট",search:"পাঞ্জাবি, পোলো, হুডি খুঁজুন…",addCart:"কার্টে যোগ করুন",buyNow:"এখনই কিনুন",checkout:"চেকআউট",placeOrder:"অর্ডার করুন",total:"মোট",subtotal:"সাবটোটাল",delivery:"ডেলিভারি",discount:"ছাড়",free:"ফ্রি",size:"সাইজ",qty:"পরিমাণ",best:"সেরা বিক্রি",newArr:"নতুন এসেছে",collections:"কালেকশন",shopNow:"কিনুন",track:"অর্ডার ট্র্যাক",admin:"অ্যাডমিন",results:"টি পণ্য",filters:"ফিল্টার",sort:"সাজান",apply:"প্রয়োগ",clear:"সব মুছুন",coupon:"কুপন কোড",applyCoupon:"বসান",myOrders:"আমার অর্ডার",sizeGuide:"সাইজ গাইড"},
};
const TOUR=["Filter the shop by category or size","Open a product and choose a size","Add to cart and apply coupon VESTO10","Checkout with Cash on Delivery","In Admin, change order status — then see tracking update"];

export default function App(){
  const [store,setStore]=useState(load);
  const [page,setPage]=useState("home");
  const [pid,setPid]=useState(null);
  const [adminTab,setAdminTab]=useState("dashboard");
  const [cartOpen,setCartOpen]=useState(false);
  const [filterOpen,setFilterOpen]=useState(false);
  const [toast,setToast]=useState("");
  const [couponCode,setCouponCode]=useState("");
  const [appliedCoupon,setAppliedCoupon]=useState(null);
  const [district,setDistrict]=useState("Dhaka");
  const [lastOrder,setLastOrder]=useState(null);
  const [tourOpen,setTourOpen]=useState(false);
  const [query,setQuery]=useState("");
  const [cat,setCat]=useState("All");
  const [fSize,setFSize]=useState(""); const [fColor,setFColor]=useState("");
  const [fMax,setFMax]=useState(5000); const [sort,setSort]=useState("popular");
  const t=T[store.lang]||T.en;
  useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}},[store]);
  useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(""),3200);return()=>clearTimeout(id);},[toast]);
  const upd=fn=>setStore(s=>({...s,...fn(s)}));
  const tick=i=>upd(s=>{const tour=[...s.tour];tour[i]=true;return{tour};});
  const cartCount=store.cart.reduce((s,i)=>s+i.qty,0);
  const totals=cartTotals(store.cart,store.products,appliedCoupon,district);
  const product=store.products.find(p=>p.id===pid);
  const go=(p)=>{setPage(p);window.scrollTo({top:0});};
  const openProduct=id=>{setPid(id);go("product");};
  function addToCart(p,size,qty=1,openCart=true){
    const inCart=store.cart.filter(i=>i.pid===p.id&&i.size===size).reduce((s,i)=>s+i.qty,0);
    if(!canAdd(p,size,inCart,qty)){setToast(`Only ${p.stock[size]||0} left in size ${size}`);return false;}
    upd(s=>{const cart=[...s.cart];const ix=cart.findIndex(i=>i.pid===p.id&&i.size===size);
      if(ix>=0)cart[ix]={...cart[ix],qty:cart[ix].qty+qty};else cart.push({pid:p.id,size,qty});
      return{cart};});
    tick(2); setToast(`${p.name} (${size}) added to cart`);
    if(openCart)setCartOpen(true);
    return true;
  }
  const toggleWish=id=>upd(s=>({wishlist:s.wishlist.includes(id)?s.wishlist.filter(x=>x!==id):[...s.wishlist,id]}));
  const reset=()=>{setStore(seed());setAppliedCoupon(null);setCouponCode("");setLastOrder(null);go("home");setToast("Demo reset to sample data");};
  const ctx={store,upd,t,go,openProduct,addToCart,toggleWish,setToast,tick,totals,district,setDistrict,
    couponCode,setCouponCode,appliedCoupon,setAppliedCoupon,setCartOpen,query,setQuery,cat,setCat,
    fSize,setFSize,fColor,setFColor,fMax,setFMax,sort,setSort,setFilterOpen,adminTab,setAdminTab,
    lastOrder,setLastOrder,reset,tourOpen,setTourOpen};
  const inAdmin=page==="admin";
  return(<div className="min-h-dvh">
    {!inAdmin&&<ConceptBar ctx={ctx}/>}
    {!inAdmin&&<Header ctx={ctx} page={page} cartCount={cartCount}/>}
    <main className={inAdmin?"":"pb-28 lg:pb-0"}>
      {page==="home"&&<Home ctx={ctx}/>}
      {page==="shop"&&<Shop ctx={ctx}/>}
      {page==="product"&&product&&<Product ctx={ctx} p={product}/>}
      {page==="checkout"&&<Checkout ctx={ctx}/>}
      {page==="success"&&<Success ctx={ctx}/>}
      {page==="track"&&<Track ctx={ctx}/>}
      {page==="account"&&<Account ctx={ctx}/>}
      {page==="wishlist"&&<Wishlist ctx={ctx}/>}
      {page==="admin"&&<Admin ctx={ctx}/>}
    </main>
    {!inAdmin&&<Footer ctx={ctx}/>}
    {!inAdmin&&<BottomNav ctx={ctx} page={page} cartCount={cartCount}/>}
    {cartOpen&&<CartSheet ctx={ctx} close={()=>setCartOpen(false)}/>}
    {filterOpen&&<FilterSheet ctx={ctx} close={()=>setFilterOpen(false)}/>}
    {toast&&<div className="fadein fixed left-1/2 -translate-x-1/2 bottom-24 lg:bottom-8 z-[80] bg-ink text-ivory text-sm font-semibold px-5 py-3 rounded-full shadow-2xl max-w-[92vw] text-center">{toast}</div>}
  </div>);
}
function ConceptBar({ctx}){
  const {store,upd,reset,go}=ctx;
  return(<div className="bg-burg text-ivory text-[12.5px]">
    <div className="max-w-7xl mx-auto px-4 py-2">
      <div className="flex items-center gap-2">
        <span className="font-bold tracking-wide whitespace-nowrap">Concept · Sample data</span>
        <span className="flex-1"/>
        <button className="min-h-[36px] px-2.5 rounded-full bg-white/15 font-bold shrink-0" onClick={()=>upd(s=>({lang:s.lang==="en"?"bn":"en"}))}>{store.lang==="en"?"বাংলা":"English"}</button>
        <button className="min-h-[36px] px-2.5 rounded-full bg-white/15 font-bold shrink-0" onClick={()=>go("admin")}>Admin</button>
        <button className="min-h-[36px] px-2.5 rounded-full bg-ivory text-burg font-extrabold shrink-0" onClick={reset}>Reset</button>
      </div>
      <div className="opacity-90 mt-0.5">Concept demo by <a className="underline font-bold" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></div>
    </div></div>);
}
function Header({ctx,page,cartCount}){
  const {t,go,setCartOpen,store}=ctx;
  const link=(p,label)=>(<button key={p} onClick={()=>go(p)} className={`min-h-[48px] px-3 font-bold ${page===p?"text-burg":"text-cocoa"}`}>{label}</button>);
  return(<header className="sticky top-0 z-40 bg-ivory/92 backdrop-blur border-b border-line">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-2">
      <button onClick={()=>go("home")} className="flex items-center gap-2 min-h-[48px]">
        <span className="w-10 h-10 rounded-xl bg-burg text-ivory grid place-items-center font-display font-bold text-xl">V</span>
        <span className="font-display font-bold text-2xl tracking-wide">VESTO</span>
        <span className="hidden md:inline text-xs font-bold text-faint mt-1">MENSWEAR</span>
      </button>
      <nav className="hidden lg:flex items-center ml-6">{link("home",t.home)}{link("shop",t.shop)}{link("track",t.track)}{link("account",t.account)}</nav>
      <span className="flex-1"/>
      <button aria-label="Search" onClick={()=>go("shop")} className="w-12 h-12 grid place-items-center rounded-full hover:bg-cream"><Icon n="search"/></button>
      <button aria-label="Wishlist" onClick={()=>go("wishlist")} className="relative w-12 h-12 grid place-items-center rounded-full hover:bg-cream"><Icon n="heart"/>
        {store.wishlist.length>0&&<span className="absolute top-1 right-1 bg-burg text-white text-[11px] font-extrabold min-w-5 h-5 px-1 rounded-full grid place-items-center">{store.wishlist.length}</span>}</button>
      <button aria-label="Cart" onClick={()=>setCartOpen(true)} className="relative w-12 h-12 grid place-items-center rounded-full bg-ink text-ivory"><Icon n="bag"/>
        {cartCount>0&&<span className="absolute -top-1 -right-1 bg-burg text-white text-[11px] font-extrabold min-w-5 h-5 px-1 rounded-full grid place-items-center border-2 border-ivory">{cartCount}</span>}</button>
    </div></header>);
}
function BottomNav({ctx,page,cartCount}){
  const {t,go,setCartOpen}=ctx;
  const item=(p,icon,label,badge)=>(<button key={p} onClick={()=>p==="cart"?setCartOpen(true):go(p)}
    className={`flex-1 min-h-[60px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold relative ${page===p?"text-burg":"text-faint"}`}>
    <Icon n={icon} s={23}/>{label}
    {badge>0&&<span className="absolute top-1 right-[22%] bg-burg text-white text-[10px] font-extrabold min-w-[18px] h-[18px] px-1 rounded-full grid place-items-center">{badge}</span>}
    {page===p&&<span className="absolute bottom-1 w-6 h-1 rounded-full bg-burg"/>}</button>);
  return(<nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-card/97 backdrop-blur border-t border-line safe-b">
    <div className="flex px-1">{item("home","home",t.home,0)}{item("shop","grid",t.shop,0)}{item("cart","bag",t.cart,cartCount)}{item("wishlist","heart",t.wish,ctx.store.wishlist.length)}{item("account","user",t.account,0)}</div></nav>);
}
function Footer({ctx}){
  const {go}=ctx;
  return(<footer className="hidden lg:block bg-ink text-ivory mt-16">
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-4 gap-8">
      <div><div className="font-display text-3xl font-bold">VESTO</div>
        <p className="text-ivory/70 mt-2 text-sm leading-relaxed">Concept menswear store for Bangladeshi men. Sample brand, sample data — built to show a full working store.</p></div>
      <div><h4 className="font-extrabold mb-3">Shop</h4>{CATEGORIES.map(c=><button key={c} className="block min-h-[40px] text-ivory/75" onClick={()=>{ctx.setCat(c);go("shop");}}>{c}</button>)}</div>
      <div><h4 className="font-extrabold mb-3">Help</h4>
        <button className="block min-h-[40px] text-ivory/75" onClick={()=>go("track")}>Track order</button>
        <button className="block min-h-[40px] text-ivory/75" onClick={()=>go("account")}>My orders</button>
        <button className="block min-h-[40px] text-ivory/75" onClick={()=>go("admin")}>Admin demo</button></div>
      <div><h4 className="font-extrabold mb-3">Concept demo</h4>
        <p className="text-ivory/70 text-sm">No real orders, no real payment. Cash on Delivery flow shown as a working concept.</p></div>
    </div>
    <div className="border-t border-white/15"><div className="max-w-7xl mx-auto px-6 py-4 flex justify-between text-sm">
      <span>© VESTO concept store</span>
      <span>Designed & Developed by <a className="underline font-bold" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></span>
    </div></div></footer>);
}

function ProductCard({ctx,p}){
  const {openProduct,toggleWish,store}=ctx;
  const wished=store.wishlist.includes(p.id); const off=discountPct(p); const stock=totalStock(p);
  return(<article className="card-hover bg-card rounded-3xl overflow-hidden border border-line shadow-[0_10px_30px_-18px_rgba(80,40,20,.35)]">
    <div className="relative">
      <button onClick={()=>openProduct(p.id)} className="block w-full" aria-label={p.name}>
        <img src={p.img} alt={p.name} loading="lazy" width="800" height="1000" className="w-full aspect-[4/5] object-cover"/>
      </button>
      {off>0&&<span className="absolute top-3 left-3 bg-burg text-white text-xs font-extrabold px-2.5 py-1 rounded-full">-{off}%</span>}
      {p.tag&&<span className="absolute bottom-3 left-3 bg-ivory/95 text-burg text-[11px] font-extrabold px-2.5 py-1 rounded-full">{p.tag}</span>}
      <button aria-label="Wishlist" onClick={()=>toggleWish(p.id)}
        className={`absolute top-2.5 right-2.5 w-11 h-11 rounded-full grid place-items-center shadow ${wished?"bg-burg text-white":"bg-ivory/95 text-ink"}`}><Icon n="heart" s={20}/></button>
    </div>
    <button onClick={()=>openProduct(p.id)} className="block w-full text-left p-3.5 min-h-[48px]">
      <div className="text-[11px] font-extrabold tracking-widest text-faint uppercase">{p.cat}</div>
      <h3 className="font-bold leading-snug mt-0.5">{p.name}</h3>
      <div className="flex items-center gap-1 text-[13px] text-cocoa mt-1"><Icon n="star" s={14} cls="text-burg"/><b>{p.rating}</b><span>· {p.sold} sold</span></div>
      <div className="flex items-baseline gap-2 mt-1.5">
        <span className="font-extrabold text-lg text-burg">{fmt(p.price)}</span>
        {p.compareAt>p.price&&<span className="text-faint line-through text-sm">{fmt(p.compareAt)}</span>}
      </div>
      <div className={`text-xs font-bold mt-1 ${stock<=8?"text-burg":"text-faint"}`}>{stock===0?"Out of stock":stock<=8?`Only ${stock} left`:"In stock"}</div>
    </button></article>);
}
function Tour({ctx}){
  const {store,tourOpen,setTourOpen}=ctx; const done=store.tour.filter(Boolean).length;
  return(<section className="max-w-7xl mx-auto px-4 mt-4">
    <div className="bg-cream border border-line rounded-3xl overflow-hidden">
      <button onClick={()=>setTourOpen(!tourOpen)} className="w-full min-h-[56px] px-4 flex items-center gap-3 text-left">
        <span className="w-9 h-9 rounded-full bg-burg text-white grid place-items-center"><Icon n="check" s={18}/></span>
        <span className="font-extrabold">Guided tour · {done}/5</span>
        <span className="flex-1 h-2 bg-sand rounded-full overflow-hidden"><span className="block h-full bg-burg rounded-full transition-all" style={{width:(done*20)+"%"}}/></span>
        <span className="text-faint font-bold">{tourOpen?"–":"+"}</span>
      </button>
      {tourOpen&&<ol className="px-4 pb-4 grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
        {TOUR.map((s,i)=>(<li key={i} className={`flex gap-2.5 p-3 rounded-2xl text-sm font-semibold ${store.tour[i]?"bg-blush text-burg":"bg-card text-cocoa"}`}>
          <span className={`shrink-0 w-6 h-6 rounded-full grid place-items-center text-xs font-extrabold ${store.tour[i]?"bg-burg text-white":"bg-sand"}`}>{store.tour[i]?"✓":i+1}</span>{s}</li>))}
      </ol>}
    </div></section>);
}
function Home({ctx}){
  const {store,t,go,setCat}=ctx;
  const best=[...store.products].filter(p=>!p.archived).sort((a,b)=>b.sold-a.sold).slice(0,4);
  const fresh=[...store.products].filter(p=>!p.archived).sort((a,b)=>b.created-a.created).slice(0,4);
  const cats=[["Panjabi","/img/panjabi-burgundy.webp"],["Shirts","/img/shirt-white.webp"],["Polo","/img/polo-cream.webp"],["Winter","/img/hoodie-beige.webp"]];
  return(<div className="rise">
    <Tour ctx={ctx}/>
    <section className="max-w-7xl mx-auto px-4 mt-4">
      <div className="relative rounded-[28px] overflow-hidden bg-ink text-ivory grid lg:grid-cols-2">
        <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-center relative z-10 order-2 lg:order-1">
          <span className="text-xs font-extrabold tracking-[.22em] text-sand">VESTO · WINTER EDIT</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] mt-3">Dress like<br/>you mean it.</h1>
          <p className="text-ivory/80 mt-4 leading-relaxed max-w-md">Panjabi, shirts, polo and winter layers made for Bangladeshi men. Cash on Delivery, easy size exchange, honest prices in taka.</p>
          <p className="mt-3 font-bold text-sand">{store.banner.headline}</p>
          <p className="text-ivory/70 text-sm">{store.banner.sub}</p>
          <div className="flex gap-3 mt-6 flex-wrap">
            <button onClick={()=>go("shop")} className="min-h-[52px] px-7 rounded-full bg-burg2 text-white font-extrabold flex items-center gap-2">{t.shopNow}<Icon n="arrow" s={18}/></button>
            <button onClick={()=>{setCat("Panjabi");go("shop");}} className="min-h-[52px] px-6 rounded-full border border-ivory/40 font-bold">Panjabi collection</button>
          </div>
          <p className="text-xs text-ivory/60 mt-6">Concept demo by <a className="underline font-bold text-ivory" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a> · Sample data, no real orders</p>
        </div>
        <div className="order-1 lg:order-2 h-64 sm:h-96 lg:h-auto">
          <img src="/img/hero.webp" alt="Man in tailored blazer" className="w-full h-full object-cover object-top"/>
        </div>
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-3 gap-2 sm:gap-3">
      {[["cash","Cash on Delivery","Pay at your door"],["truck","Free delivery ৳3,000+","Dhaka ৳60 · Outside ৳120"],["refresh","7-day size exchange","Concept policy shown"]].map(([ic,a,b])=>(
        <div key={a} className="bg-card border border-line rounded-3xl p-3.5 sm:p-5 flex flex-col sm:flex-row gap-2.5 sm:items-center">
          <span className="w-11 h-11 shrink-0 rounded-2xl bg-blush text-burg grid place-items-center"><Icon n={ic}/></span>
          <span><b className="block text-sm sm:text-base leading-tight">{a}</b><span className="text-xs sm:text-sm text-faint">{b}</span></span>
        </div>))}
    </section>
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <div className="flex items-end justify-between"><h2 className="font-display text-3xl font-semibold">{t.collections}</h2>
        <button onClick={()=>go("shop")} className="min-h-[48px] font-extrabold text-burg">View all →</button></div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x mt-4 pb-1 lg:grid lg:grid-cols-4">
        {cats.map(([c,img])=>(<button key={c} onClick={()=>{setCat(c);go("shop");}} className="relative shrink-0 w-[62%] sm:w-[38%] lg:w-auto snap-start rounded-3xl overflow-hidden text-left">
          <img src={img} alt={c} loading="lazy" className="w-full aspect-[4/5] object-cover"/>
          <span className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
            <span className="font-display text-2xl font-semibold block">{c}</span>
            <span className="text-sm font-bold opacity-90">Shop {c} →</span></span></button>))}
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <h2 className="font-display text-3xl font-semibold">{t.best}</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-4">{best.map(p=><ProductCard key={p.id} ctx={ctx} p={p}/>)}</div>
    </section>
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <div className="rounded-[28px] bg-burg text-ivory p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="flex-1"><h2 className="font-display text-3xl font-semibold">{store.banner.headline}</h2>
          <p className="text-ivory/85 mt-1">{store.banner.sub}</p></div>
        <button onClick={()=>{ctx.setCouponCode(store.banner.coupon);go("shop");ctx.setToast(`Coupon ${store.banner.coupon} copied to cart`);}}
          className="min-h-[52px] px-6 rounded-full bg-ivory text-burg font-extrabold border-2 border-dashed border-burg/40">Code: {store.banner.coupon}</button>
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <h2 className="font-display text-3xl font-semibold">{t.newArr}</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-4">{fresh.map(p=><ProductCard key={p.id} ctx={ctx} p={p}/>)}</div>
    </section>
  </div>);
}
function Shop({ctx}){
  const {store,t,query,setQuery,cat,setCat,fSize,fColor,fMax,sort,setSort,setFilterOpen,tick}=ctx;
  const list=useMemo(()=>{
    let r=store.products.filter(p=>!p.archived);
    if(cat!=="All")r=r.filter(p=>p.cat===cat);
    if(query)r=r.filter(p=>(p.name+" "+p.bn+" "+p.cat).toLowerCase().includes(query.toLowerCase()));
    if(fSize)r=r.filter(p=>(p.stock[fSize]||0)>0);
    if(fColor)r=r.filter(p=>p.colors.some(c=>c.toLowerCase().includes(fColor.toLowerCase())));
    r=r.filter(p=>p.price<=fMax);
    if(sort==="price-low")r=[...r].sort((a,b)=>a.price-b.price);
    if(sort==="price-high")r=[...r].sort((a,b)=>b.price-a.price);
    if(sort==="newest")r=[...r].sort((a,b)=>b.created-a.created);
    if(sort==="popular")r=[...r].sort((a,b)=>b.sold-a.sold);
    return r;
  },[store.products,cat,query,fSize,fColor,fMax,sort]);
  const activeFilters=(fSize?1:0)+(fColor?1:0)+(fMax<5000?1:0);
  return(<div className="max-w-7xl mx-auto px-4 pt-5 rise">
    <h1 className="font-display text-4xl font-semibold">{cat==="All"?t.shop:cat}</h1>
    <p className="text-faint font-semibold mt-1">{list.length} {t.results} · Cash on Delivery available</p>
    <div className="sticky top-16 z-30 bg-ivory/95 backdrop-blur py-3 -mx-1 px-1">
      <div className="flex gap-2">
        <label className="flex-1 min-w-0 flex items-center gap-2 bg-card border border-line rounded-full px-4 min-h-[52px]">
          <Icon n="search" s={20} cls="text-faint"/>
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search} className="flex-1 bg-transparent outline-none min-w-0 font-semibold"/>
          {query&&<button aria-label="Clear search" onClick={()=>setQuery("")} className="w-10 h-10 grid place-items-center"><Icon n="x" s={18}/></button>}
        </label>
        <button aria-label={t.filters} onClick={()=>setFilterOpen(true)} className="relative shrink-0 min-h-[52px] px-4 rounded-full bg-ink text-ivory font-extrabold flex items-center gap-2">
          <Icon n="sliders" s={19}/><span className="hidden sm:inline">{t.filters}</span>
          {activeFilters>0&&<span className="bg-burg2 text-white text-xs min-w-5 h-5 rounded-full grid place-items-center px-1">{activeFilters}</span>}
        </button>
        <select aria-label={t.sort} value={sort} onChange={e=>setSort(e.target.value)} className="hidden md:block min-h-[52px] rounded-full border border-line bg-card px-4 font-bold">
          <option value="popular">Most popular</option><option value="newest">Newest</option>
          <option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option>
        </select>
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-0.5">
        {["All",...CATEGORIES].map(c=>(<button key={c} onClick={()=>{setCat(c);tick(0);}}
          className={`shrink-0 min-h-[44px] px-4 rounded-full font-extrabold border ${cat===c?"bg-burg text-white border-burg":"bg-card border-line text-cocoa"}`}>{c}</button>))}
      </div>
    </div>
    {list.length===0?(<div className="text-center py-20">
      <div className="w-20 h-20 mx-auto rounded-full bg-cream grid place-items-center text-faint"><Icon n="search" s={34}/></div>
      <h2 className="font-display text-2xl font-semibold mt-4">Nothing matches</h2>
      <p className="text-faint mt-1">Try a different size, colour or price.</p>
      <button onClick={()=>{setQuery("");setCat("All");ctx.setFSize("");ctx.setFColor("");ctx.setFMax(5000);}}
        className="mt-5 min-h-[52px] px-6 rounded-full bg-burg text-white font-extrabold">{t.clear}</button></div>)
    :<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">{list.map(p=><ProductCard key={p.id} ctx={ctx} p={p}/>)}</div>}
  </div>);
}
function Sheet({title,close,children,footer}){
  return(<div className="fixed inset-0 z-[70]">
    <button aria-label="Close" onClick={close} className="absolute inset-0 bg-ink/55 fadein"/>
    <div className="sheetup absolute inset-x-0 bottom-0 overflow-hidden sm:inset-x-auto sm:right-0 sm:top-0 sm:w-[440px] bg-ivory rounded-t-[28px] sm:rounded-none max-h-[92dvh] sm:max-h-none sm:h-full flex flex-col shadow-2xl">
      <div className="pt-2.5 sm:hidden"><div className="w-12 h-1.5 bg-sand rounded-full mx-auto"/></div>
      <div className="flex items-center gap-3 px-5 py-3 border-b border-line">
        <h2 className="font-display text-2xl font-semibold flex-1">{title}</h2>
        <button aria-label="Close" onClick={close} className="w-11 h-11 rounded-full bg-cream grid place-items-center"><Icon n="x"/></button>
      </div>
      <div className="sheet-scroll px-5 py-4 flex-1">{children}</div>{footer&&<div className="border-t border-line bg-ivory px-5 py-3.5 safe-b">{footer}</div>}
    </div></div>);
}
function FilterSheet({ctx,close}){
  const {t,fSize,setFSize,fColor,setFColor,fMax,setFMax,sort,setSort,tick}=ctx;
  const colors=["White","Black","Blue","Burgundy","Cream","Beige","Grey","Brown","Red"];
  const chip=(active,label,onClick)=>(<button key={label} onClick={onClick}
    className={`min-h-[48px] px-4 rounded-full font-extrabold border ${active?"bg-burg text-white border-burg":"bg-card border-line"}`}>{label}</button>);
  return(<Sheet title={t.filters} close={close} footer={<div className="flex gap-3">
      <button onClick={()=>{setFSize("");setFColor("");setFMax(5000);}} className="flex-1 min-h-[54px] rounded-full border-2 border-line font-extrabold bg-card">{t.clear}</button>
      <button onClick={()=>{tick(0);close();}} className="flex-[2] min-h-[54px] rounded-full bg-burg text-white font-extrabold">{t.apply} {t.filters}</button>
    </div>}>
    <h3 className="font-extrabold">{t.size}</h3>
    <div className="flex flex-wrap gap-2 mt-2">{chip(!fSize,"Any size",()=>setFSize(""))}{SIZES.map(s=>chip(fSize===s,s,()=>setFSize(fSize===s?"":s)))}</div>
    <h3 className="font-extrabold mt-6">Colour</h3>
    <div className="flex flex-wrap gap-2 mt-2">{chip(!fColor,"Any colour",()=>setFColor(""))}{colors.map(c=>chip(fColor===c,c,()=>setFColor(fColor===c?"":c)))}</div>
    <h3 className="font-extrabold mt-6">Max price · {fmt(fMax)}</h3>
    <input type="range" min="600" max="5000" step="100" value={fMax} onChange={e=>setFMax(+e.target.value)} className="w-full mt-3 accent-[#6E1423] h-12"/>
    <div className="flex justify-between text-sm font-bold text-faint"><span>৳600</span><span>৳5,000</span></div>
    <h3 className="font-extrabold mt-6">{t.sort}</h3>
    <div className="grid grid-cols-2 gap-2 mt-2">
      {[["popular","Most popular"],["newest","Newest"],["price-low","Price low → high"],["price-high","Price high → low"]]
        .map(([v,l])=>chip(sort===v,l,()=>setSort(v)))}
    </div>
</Sheet>);
}

function Product({ctx,p}){
  const {t,go,addToCart,toggleWish,store,setToast}=ctx;
  const firstSize=SIZES.find(s=>(p.stock[s]||0)>0)||"M";
  const [size,setSize]=useState(firstSize); const [qty,setQty]=useState(1);
  const [guide,setGuide]=useState(false); const [view,setView]=useState(0);
  useEffect(()=>{setSize(SIZES.find(s=>(p.stock[s]||0)>0)||"M");setQty(1);setView(0);},[p.id]);
  const related=store.products.filter(x=>x.cat===p.cat&&x.id!==p.id&&!x.archived).slice(0,4);
  const wished=store.wishlist.includes(p.id);
  const gallery=[p.img,...store.products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,2).map(x=>x.img)];
  const stockLeft=p.stock[size]||0;
  return(<div className="max-w-7xl mx-auto px-4 pt-4 rise">
    <button onClick={()=>go("shop")} className="min-h-[48px] font-extrabold text-burg flex items-center gap-2"><Icon n="back" s={19}/>Back to shop</button>
    <div className="grid lg:grid-cols-2 gap-6 lg:gap-12">
      <div>
        <div className="relative rounded-[28px] overflow-hidden bg-cream">
          <img src={gallery[view]} alt={p.name} width="800" height="1000" className="w-full aspect-[4/5] object-cover"/>
          {discountPct(p)>0&&<span className="absolute top-4 left-4 bg-burg text-white font-extrabold px-3 py-1.5 rounded-full">-{discountPct(p)}% today</span>}
          <button aria-label="Wishlist" onClick={()=>toggleWish(p.id)} className={`absolute top-3.5 right-3.5 w-12 h-12 rounded-full grid place-items-center shadow ${wished?"bg-burg text-white":"bg-ivory"}`}><Icon n="heart"/></button>
        </div>
        <div className="flex gap-2.5 mt-3">
          {gallery.map((g,i)=>(<button key={i} onClick={()=>setView(i)} aria-label={"View "+(i+1)}
            className={`w-20 rounded-2xl overflow-hidden border-[3px] ${view===i?"border-burg":"border-transparent opacity-70"}`}>
            <img src={g} alt="" className="w-full aspect-[4/5] object-cover"/></button>))}
          <p className="text-xs text-faint font-semibold self-center ml-1">Style views from the {p.cat} collection</p>
        </div>
      </div>
      <div className="pb-24 lg:pb-0">
        <div className="text-xs font-extrabold tracking-widest text-faint uppercase">{p.cat} · {p.bn}</div>
        <h1 className="font-display text-4xl font-semibold leading-tight mt-1">{p.name}</h1>
        <div className="flex items-center gap-1.5 mt-2 font-bold text-cocoa"><Icon n="star" s={17} cls="text-burg"/>{p.rating}<span className="text-faint font-semibold">· {p.sold} sold in this concept store</span></div>
        <div className="flex items-baseline gap-3 mt-3">
          <span className="text-3xl font-extrabold text-burg">{fmt(p.price)}</span>
          {p.compareAt>p.price&&<><span className="text-faint line-through text-lg">{fmt(p.compareAt)}</span>
          <span className="bg-blush text-burg text-sm font-extrabold px-2.5 py-1 rounded-full">Save {fmt(p.compareAt-p.price)}</span></>}
        </div>
        <p className="text-cocoa leading-relaxed mt-4">{p.desc}</p>
        <div className="flex items-center gap-2 mt-5">
          <span className="w-7 h-7 rounded-full border-2 border-white shadow" style={{background:p.colorHex}}/>
          <span className="font-bold">{p.colors.join(" / ")}</span>
        </div>
        <div className="flex items-center justify-between mt-6">
          <h3 className="font-extrabold">{t.size} · <span className="text-burg">{size}</span></h3>
          <button onClick={()=>setGuide(true)} className="min-h-[44px] font-extrabold text-burg flex items-center gap-1.5"><Icon n="ruler" s={18}/>{t.sizeGuide}</button>
        </div>
        <div className="flex gap-2 mt-1 flex-wrap">
          {SIZES.map(s=>{const left=p.stock[s]||0;return(
            <button key={s} disabled={left===0} onClick={()=>{setSize(s);setQty(1);}}
              className={`min-w-[58px] min-h-[54px] px-3 rounded-2xl border-2 font-extrabold relative ${size===s?"bg-burg text-white border-burg":left===0?"bg-cream text-faint border-line line-through opacity-60":"bg-card border-line"}`}>
              {s}{left>0&&left<=3&&<span className="block text-[10px] font-bold">{left} left</span>}</button>);})}
        </div>
        <p className={`text-sm font-bold mt-2 ${stockLeft<=3?"text-burg":"text-faint"}`}>{stockLeft===0?"Out of stock in this size":stockLeft<=3?`Hurry — only ${stockLeft} left in ${size}`:`${stockLeft} in stock, size ${size}`}</p>
        <div className="flex items-center gap-4 mt-5">
          <span className="font-extrabold">{t.qty}</span>
          <div className="flex items-center bg-card border border-line rounded-full">
            <button aria-label="Less" onClick={()=>setQty(Math.max(1,qty-1))} className="w-12 h-12 grid place-items-center"><Icon n="minus" s={18}/></button>
            <span className="w-8 text-center font-extrabold">{qty}</span>
            <button aria-label="More" onClick={()=>setQty(Math.min(stockLeft||1,qty+1))} className="w-12 h-12 grid place-items-center"><Icon n="plus" s={18}/></button>
          </div>
          <span className="font-extrabold text-lg">{fmt(p.price*qty)}</span>
        </div>
        <div className="hidden lg:flex gap-3 mt-7">
          <button onClick={()=>addToCart(p,size,qty)} className="flex-1 min-h-[56px] rounded-full bg-ink text-ivory font-extrabold flex items-center justify-center gap-2"><Icon n="bag" s={20}/>{t.addCart}</button>
          <button onClick={()=>{if(addToCart(p,size,qty,false))go("checkout");}} className="flex-1 min-h-[56px] rounded-full bg-burg text-white font-extrabold">{t.buyNow}</button>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-7 text-center">
          {[["cash","COD available"],["truck","Dhaka 24-48h"],["refresh","7-day exchange"]].map(([ic,l])=>(
            <div key={l} className="bg-cream rounded-2xl py-3.5 px-2"><Icon n={ic} cls="mx-auto text-burg"/><div className="text-xs font-extrabold mt-1.5">{l}</div></div>))}
        </div>
        <p className="text-sm text-faint mt-4">Delivery: Dhaka ৳60, outside Dhaka ৳120. Free on orders ৳3,000+. Concept store — no real order is placed.</p>
      </div>
    </div>
    {related.length>0&&<section className="mt-12">
      <h2 className="font-display text-3xl font-semibold">Complete the look</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-4">{related.map(r=><ProductCard key={r.id} ctx={ctx} p={r}/>)}</div>
    </section>}
    <div className="lg:hidden fixed bottom-[72px] inset-x-0 z-[45] px-4 pb-2 safe-b">
      <div className="bg-ink text-ivory rounded-full shadow-2xl flex items-center p-1.5 gap-1.5">
        <div className="pl-4 pr-1"><div className="text-[11px] opacity-70 font-bold">{size} · {qty} pc</div>
          <div className="font-extrabold leading-none">{fmt(p.price*qty)}</div></div>
        <button onClick={()=>addToCart(p,size,qty)} className="flex-1 min-h-[50px] rounded-full bg-ivory text-ink font-extrabold">{t.addCart}</button>
        <button onClick={()=>{if(addToCart(p,size,qty,false))go("checkout");}} className="flex-1 min-h-[50px] rounded-full bg-burg2 text-white font-extrabold">{t.buyNow}</button>
      </div></div>
    {guide&&<Sheet title={t.sizeGuide} close={()=>setGuide(false)}>
      <table className="w-full text-left font-semibold">
        <thead><tr className="text-faint text-sm"><th className="py-2.5">Size</th><th>Chest</th><th>Length</th><th>Shoulder</th></tr></thead>
        <tbody>{[["S","38\"","27\"","17\""],["M","40\"","28\"","17.5\""],["L","42\"","29\"","18\""],["XL","44\"","30\"","18.5\""],["XXL","46\"","31\"","19\""]]
          .map(r=>(<tr key={r[0]} className="border-t border-line"><td className="py-3 font-extrabold">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>))}</tbody>
      </table>
      <p className="text-cocoa mt-4 leading-relaxed">Between sizes? Take the larger one for panjabi and winter wear. Panjabi length runs 2 inches longer than the chart.</p>
    </Sheet>}
  </div>);
}
function CartSheet({ctx,close}){
  const {store,upd,t,go,totals,couponCode,setCouponCode,appliedCoupon,setAppliedCoupon,setToast,tick}=ctx;
  const lines=store.cart.map(i=>({...i,p:store.products.find(p=>p.id===i.pid)})).filter(l=>l.p);
  const setQty=(l,q)=>{
    if(q<1){upd(s=>({cart:s.cart.filter(i=>!(i.pid===l.pid&&i.size===l.size))}));return;}
    if(q>(l.p.stock[l.size]||0)){setToast(`Only ${l.p.stock[l.size]} in stock`);return;}
    upd(s=>({cart:s.cart.map(i=>i.pid===l.pid&&i.size===l.size?{...i,qty:q}:i)}));
  };
  const applyCoupon=()=>{
    const c=store.coupons.find(x=>x.code===couponCode.trim().toUpperCase());
    if(!c){setToast("Coupon not found. Try VESTO10");return;}
    if(!c.active){setToast("This coupon is paused");return;}
    setAppliedCoupon(c);tick(2);setToast(`Coupon ${c.code} applied`);
  };
  return(<Sheet title={`${t.cart} (${totals.count})`} close={close} footer={lines.length>0&&<div>
      <button onClick={()=>{close();go("checkout");}} className="w-full min-h-[56px] rounded-full bg-burg text-white font-extrabold text-lg flex items-center justify-center gap-2">{t.checkout} · {fmt(totals.total)}<Icon n="arrow" s={19}/></button>
      <p className="text-center text-sm text-faint font-semibold mt-2.5">Cash on Delivery · bKash · Nagad (concept, no real payment)</p>
    </div>}>
    {lines.length===0?(<div className="text-center py-14">
      <div className="w-20 h-20 mx-auto rounded-full bg-cream grid place-items-center text-faint"><Icon n="bag" s={34}/></div>
      <h3 className="font-display text-2xl font-semibold mt-4">Your cart is empty</h3>
      <p className="text-faint mt-1">Beautiful panjabi is waiting.</p>
      <button onClick={()=>{close();go("shop");}} className="mt-5 min-h-[52px] px-7 rounded-full bg-burg text-white font-extrabold">{t.shopNow}</button></div>)
    :(<div>
      <div className="bg-cream rounded-2xl p-3.5">
        <div className="flex justify-between gap-3 text-sm font-extrabold"><span className="min-w-0">{totals.freeShipLeft>0?`Add ${fmt(totals.freeShipLeft)} more for FREE delivery`:"You unlocked FREE delivery"}</span><span>{totals.freeShipProgress}%</span></div>
        <div className="h-2.5 bg-sand rounded-full mt-2 overflow-hidden"><div className="h-full bg-burg rounded-full transition-all" style={{width:totals.freeShipProgress+"%"}}/></div>
      </div>
      <div className="divide-y divide-line mt-2">
        {lines.map(l=>(<div key={l.pid+l.size} className="flex gap-3 py-4">
          <img src={l.p.img} alt={l.p.name} className="w-[72px] h-[90px] object-cover rounded-2xl"/>
          <div className="flex-1 min-w-0">
            <div className="font-bold leading-snug">{l.p.name}</div>
            <div className="text-sm text-faint font-semibold">Size {l.size} · {fmt(l.p.price)}</div>
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center bg-card border border-line rounded-full">
                <button aria-label="Less" onClick={()=>setQty(l,l.qty-1)} className="w-11 h-11 grid place-items-center"><Icon n="minus" s={16}/></button>
                <span className="w-7 text-center font-extrabold">{l.qty}</span>
                <button aria-label="More" onClick={()=>setQty(l,l.qty+1)} className="w-11 h-11 grid place-items-center"><Icon n="plus" s={16}/></button>
              </div>
              <button onClick={()=>setQty(l,0)} className="min-h-[44px] text-burg font-extrabold text-sm">Remove</button>
            </div>
          </div>
          <div className="font-extrabold">{fmt(l.p.price*l.qty)}</div>
        </div>))}
      </div>
      <div className="flex gap-2 mt-2">
        <label className="flex-1 min-w-0 flex items-center gap-2 bg-card border border-dashed border-burg/40 rounded-full px-4 min-h-[52px]">
          <Icon n="tag" s={19} cls="text-burg"/>
          <input value={couponCode} onChange={e=>setCouponCode(e.target.value.toUpperCase())} placeholder={`${t.coupon} · VESTO10`} className="flex-1 bg-transparent outline-none font-bold min-w-0"/>
        </label>
        <button onClick={applyCoupon} className="shrink-0 min-h-[52px] px-5 rounded-full bg-ink text-ivory font-extrabold">{t.applyCoupon}</button>
      </div>
      {appliedCoupon&&<p className="text-sm font-extrabold text-burg mt-2 flex items-center gap-1.5"><Icon n="check" s={16}/>{appliedCoupon.code} · {appliedCoupon.label}
        <button className="underline ml-1 min-h-[36px]" onClick={()=>setAppliedCoupon(null)}>Remove</button></p>}
      <dl className="bg-card border border-line rounded-3xl p-4 mt-4 space-y-2 font-semibold">
        <div className="flex justify-between"><dt className="text-faint">{t.subtotal}</dt><dd>{fmt(totals.subtotal)}</dd></div>
        {totals.discount>0&&<div className="flex justify-between text-burg"><dt>{t.discount}</dt><dd>-{fmt(totals.discount)}</dd></div>}
        <div className="flex justify-between"><dt className="text-faint">{t.delivery} ({ctx.district})</dt><dd>{totals.delivery===0?t.free:fmt(totals.delivery)}</dd></div>
        <div className="flex justify-between text-lg font-extrabold border-t border-line pt-2.5"><dt>{t.total}</dt><dd>{fmt(totals.total)}</dd></div>
      </dl>
    </div>)}
  </Sheet>);
}

const Field=({label,error,children})=>(<label className="block">
  <span className="font-extrabold text-sm">{label}</span>
  <span className="block mt-1.5">{children}</span>
  {error&&<span className="block text-burg text-sm font-bold mt-1">{error}</span>}</label>);
const inputCls="w-full min-h-[54px] rounded-2xl border border-line bg-card px-4 font-semibold outline-none focus:border-burg";
function Checkout({ctx}){
  const {store,upd,t,go,totals,district,setDistrict,appliedCoupon,setAppliedCoupon,setCouponCode,setLastOrder,setToast,tick}=ctx;
  const [form,setForm]=useState({name:"",phone:"",address:"",payment:"COD",note:""});
  const [err,setErr]=useState({});
  const lines=store.cart.map(i=>({...i,p:store.products.find(p=>p.id===i.pid)})).filter(l=>l.p);
  if(lines.length===0)return(<div className="max-w-2xl mx-auto px-4 py-20 text-center rise">
    <h1 className="font-display text-3xl font-semibold">Cart is empty</h1>
    <button onClick={()=>go("shop")} className="mt-5 min-h-[52px] px-7 rounded-full bg-burg text-white font-extrabold">{t.shopNow}</button></div>);
  const place=()=>{
    const e={};
    if(form.name.trim().length<3)e.name="Please write your full name";
    if(!validBdPhone(form.phone))e.phone="Write a valid BD number, like 01712345678";
    if(form.address.trim().length<8)e.address="Write house, road and area";
    setErr(e); if(Object.keys(e).length){setToast("Check the marked fields");return;}
    const num=1043+store.orders.filter(o=>o.mine).length;
    const order={id:"VST-"+num,date:new Date().toISOString(),name:form.name.trim(),phone:form.phone.replace(/[\s-]/g,""),
      district,address:form.address.trim(),payment:form.payment,note:form.note,status:"Placed",mine:true,
      items:lines.map(l=>({pid:l.pid,name:l.p.name,size:l.size,qty:l.qty,price:l.p.price})),
      subtotal:totals.subtotal,discount:totals.discount,delivery:totals.delivery,total:totals.total,
      coupon:appliedCoupon?appliedCoupon.code:""};
    upd(s=>({products:decrementStock(s.products,order.items),orders:[order,...s.orders],cart:[]}));
    setAppliedCoupon(null);setCouponCode("");setLastOrder(order);tick(3);go("success");
  };
  return(<div className="max-w-6xl mx-auto px-4 pt-5 rise">
    <button onClick={()=>go("shop")} className="min-h-[48px] font-extrabold text-burg flex items-center gap-2"><Icon n="back" s={19}/>Continue shopping</button>
    <h1 className="font-display text-4xl font-semibold">{t.checkout}</h1>
    <div className="flex items-center gap-2 mt-3 text-sm font-extrabold">
      <span className="bg-burg text-white px-3 py-1.5 rounded-full">1 · Details</span><span className="flex-1 h-0.5 bg-sand"/>
      <span className="bg-cream px-3 py-1.5 rounded-full">2 · Payment</span><span className="flex-1 h-0.5 bg-sand"/>
      <span className="bg-cream px-3 py-1.5 rounded-full">3 · Done</span>
    </div>
    <div className="grid lg:grid-cols-[1fr_420px] gap-6 mt-6 items-start">
      <div className="bg-card border border-line rounded-[28px] p-5 sm:p-7 space-y-5">
        <Field label="Your name" error={err.name}><input className={inputCls} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Ariful Islam" autoComplete="name"/></Field>
        <Field label="Mobile number" error={err.phone}><input className={inputCls} type="tel" inputMode="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="01712345678" autoComplete="tel"/></Field>
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="District"><select className={inputCls} value={district} onChange={e=>setDistrict(e.target.value)}>
            {DISTRICTS.map(d=><option key={d}>{d}</option>)}</select></Field>
          <Field label="Delivery charge"><div className="min-h-[54px] rounded-2xl bg-cream px-4 flex items-center font-extrabold">
            {totals.delivery===0?"FREE":fmt(totals.delivery)}<span className="text-faint font-semibold text-sm ml-2">{district==="Dhaka"?"Dhaka 24-48h":"Outside Dhaka 2-4 days"}</span></div></Field>
        </div>
        <Field label="Full address" error={err.address}><textarea className={inputCls+" py-3.5"} rows="2" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} placeholder="House, road, area, landmark"/></Field>
        <div>
          <span className="font-extrabold text-sm">Payment method</span>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {[["COD","Cash on Delivery"],["bKash","bKash"],["Nagad","Nagad"]].map(([v,l])=>(
              <button key={v} onClick={()=>setForm({...form,payment:v})}
                className={`min-h-[58px] rounded-2xl border-2 font-extrabold px-2 ${form.payment===v?"bg-burg text-white border-burg":"bg-card border-line"}`}>{l}</button>))}
          </div>
          <p className="text-sm text-faint font-semibold mt-2">{form.payment==="COD"?"Pay cash when the parcel reaches you.":"Concept demo — no real payment is taken."}</p>
        </div>
        <Field label="Order note (optional)"><input className={inputCls} value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="Call before delivery, please"/></Field>
      </div>
      <aside className="bg-ink text-ivory rounded-[28px] p-5 sm:p-7 lg:sticky lg:top-24">
        <h2 className="font-display text-2xl font-semibold">Order summary</h2>
        <div className="divide-y divide-white/12 mt-3">
          {lines.map(l=>(<div key={l.pid+l.size} className="flex gap-3 py-3.5">
            <img src={l.p.img} alt="" className="w-14 h-[70px] object-cover rounded-xl"/>
            <div className="flex-1 min-w-0"><div className="font-bold leading-snug">{l.p.name}</div>
              <div className="text-sm opacity-70 font-semibold">Size {l.size} × {l.qty}</div></div>
            <div className="font-extrabold">{fmt(l.p.price*l.qty)}</div></div>))}
        </div>
        <dl className="space-y-2 font-semibold border-t border-white/15 pt-4">
          <div className="flex justify-between"><dt className="opacity-70">{t.subtotal}</dt><dd>{fmt(totals.subtotal)}</dd></div>
          {totals.discount>0&&<div className="flex justify-between text-sand"><dt>{t.discount} {appliedCoupon&&`(${appliedCoupon.code})`}</dt><dd>-{fmt(totals.discount)}</dd></div>}
          <div className="flex justify-between"><dt className="opacity-70">{t.delivery}</dt><dd>{totals.delivery===0?t.free:fmt(totals.delivery)}</dd></div>
          <div className="flex justify-between text-xl font-extrabold border-t border-white/15 pt-3"><dt>{t.total}</dt><dd>{fmt(totals.total)}</dd></div>
        </dl>
        <button onClick={place} className="w-full min-h-[58px] rounded-full bg-burg2 text-white font-extrabold text-lg mt-5">{t.placeOrder} · {fmt(totals.total)}</button>
        <p className="text-center text-xs opacity-60 font-semibold mt-3 flex items-center justify-center gap-1.5"><Icon n="shield" s={15}/>Concept checkout — nothing is charged or shipped</p>
      </aside>
    </div></div>);
}
function Timeline({status}){
  const ix=STATUSES.indexOf(status);
  return(<ol className="flex mt-5">
    {STATUSES.map((s,i)=>(<li key={s} className="flex-1 relative text-center">
      {i>0&&<span className={`absolute top-[17px] right-1/2 w-full h-1 rounded ${i<=ix?"bg-burg":"bg-sand"}`}/>}
      <span className={`relative z-10 mx-auto w-9 h-9 rounded-full grid place-items-center border-[3px] ${i<=ix?"bg-burg text-white border-burg":"bg-card text-faint border-sand"}`}>
        {i<ix?<Icon n="check" s={16}/>:<span className="text-xs font-extrabold">{i+1}</span>}</span>
      <span className={`block text-xs font-extrabold mt-1.5 ${i<=ix?"text-burg":"text-faint"}`}>{s}</span>
    </li>))}</ol>);
}
function OrderCard({o}){
  return(<article className="bg-card border border-line rounded-3xl p-5">
    <div className="flex flex-wrap gap-2 items-center">
      <b className="font-display text-xl">{o.id}</b>
      <span className="bg-blush text-burg text-xs font-extrabold px-2.5 py-1 rounded-full">{o.status}</span>
      <span className="text-sm text-faint font-semibold">{new Date(o.date).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</span>
      <span className="flex-1"/><b className="text-lg">{fmt(o.total)}</b>
    </div>
    <Timeline status={o.status}/>
    <div className="mt-4 space-y-1.5 text-sm font-semibold text-cocoa">
      {o.items.map((i,x)=>(<div key={x} className="flex justify-between gap-3"><span>{i.name} · {i.size} × {i.qty}</span><span>{fmt(i.price*i.qty)}</span></div>))}
      <div className="flex justify-between text-faint"><span>Delivery ({o.district})</span><span>{o.delivery===0?"FREE":fmt(o.delivery)}</span></div>
      {o.discount>0&&<div className="flex justify-between text-burg"><span>Coupon {o.coupon}</span><span>-{fmt(o.discount)}</span></div>}
    </div>
    <p className="text-sm text-faint font-semibold mt-3">{o.name} · {o.phone} · {o.address} · {o.payment}</p>
  </article>);
}
function Success({ctx}){
  const {lastOrder,go,store}=ctx; const o=lastOrder||store.orders[0];
  if(!o)return null;
  return(<div className="max-w-2xl mx-auto px-4 pt-10 rise">
    <div className="text-center">
      <div className="w-24 h-24 mx-auto rounded-full bg-burg text-white grid place-items-center shadow-xl"><Icon n="check" s={44}/></div>
      <h1 className="font-display text-4xl font-semibold mt-5">Order placed</h1>
      <p className="text-cocoa font-semibold mt-2">Dhonnobad, {o.name.split(" ")[0]}. Your tracking ID is <b className="text-burg">{o.id}</b>.<br/>
      {o.payment==="COD"?<>Keep <b>{fmt(o.total)}</b> ready for the delivery rider.</>:"Concept payment noted — nothing was charged."}</p>
    </div>
    <div className="mt-7"><OrderCard o={o}/></div>
    <p className="text-center text-sm text-faint font-semibold mt-4">Software by Abdullah Al Hadi · VESTO concept store · Sample data</p>
    <div className="grid grid-cols-2 gap-3 mt-6">
      <button onClick={()=>go("track")} className="min-h-[54px] rounded-full bg-ink text-ivory font-extrabold">Track this order</button>
      <button onClick={()=>go("shop")} className="min-h-[54px] rounded-full bg-burg text-white font-extrabold">Shop more</button>
    </div>
    <div className="bg-cream border border-line rounded-3xl p-5 mt-6 text-center">
      <p className="font-bold">Tour step 5: open Admin, change this order to Confirmed or Shipped, then come back to tracking.</p>
      <button onClick={()=>{ctx.setAdminTab("orders");go("admin");}} className="mt-3 min-h-[52px] px-6 rounded-full bg-card border-2 border-burg text-burg font-extrabold">Open Admin orders</button>
    </div></div>);
}
function Track({ctx}){
  const {store,tick,setToast}=ctx;
  const [id,setId]=useState(""); const [phone,setPhone]=useState(""); const [found,setFound]=useState(null); const [tried,setTried]=useState(false);
  const mine=store.orders.filter(o=>o.mine);
  const search=()=>{
    const o=store.orders.find(x=>x.id.toLowerCase()===id.trim().toLowerCase()&&x.phone===phone.replace(/[\s-]/g,""));
    setFound(o||null);setTried(true);
    if(o){tick(4);setToast("Order found");}
  };
  return(<div className="max-w-2xl mx-auto px-4 pt-6 rise">
    <h1 className="font-display text-4xl font-semibold">Track your order</h1>
    <p className="text-faint font-semibold mt-1">Use the tracking ID from checkout and your mobile number. Try sample: VST-1040 · 01934567890</p>
    <div className="bg-card border border-line rounded-[28px] p-5 sm:p-7 mt-5 space-y-5">
      <Field label="Tracking ID"><input className={inputCls} value={id} onChange={e=>setId(e.target.value)} placeholder="VST-1043"/></Field>
      <Field label="Mobile number"><input className={inputCls} type="tel" inputMode="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="01712345678"/></Field>
      <button onClick={search} className="w-full min-h-[56px] rounded-full bg-burg text-white font-extrabold text-lg">Track order</button>
      {tried&&!found&&<p className="text-burg font-bold text-center">No order matches that ID and number. Check both and try again.</p>}
    </div>
    {found&&<div className="mt-5"><OrderCard o={found}/></div>}
    {mine.length>0&&<><h2 className="font-display text-2xl font-semibold mt-9">Your orders in this demo</h2>
      <div className="space-y-4 mt-4">{mine.map(o=><OrderCard key={o.id} o={o}/>)}</div></>}
  </div>);
}
function Account({ctx}){
  const {store,t,go}=ctx; const mine=store.orders.filter(o=>o.mine);
  const wished=store.products.filter(p=>store.wishlist.includes(p.id));
  return(<div className="max-w-5xl mx-auto px-4 pt-6 rise">
    <div className="bg-ink text-ivory rounded-[28px] p-6 sm:p-8 flex items-center gap-4">
      <span className="w-16 h-16 rounded-full bg-burg grid place-items-center"><Icon n="user" s={30}/></span>
      <div><h1 className="font-display text-3xl font-semibold">Guest shopper</h1>
      <p className="opacity-75 font-semibold text-sm">Concept account · orders and wishlist live in this browser</p></div>
    </div>
    <div className="grid grid-cols-3 gap-3 mt-4 text-center">
      {[[mine.length,"My orders"],[store.wishlist.length,"Wishlist"],[fmt(mine.reduce((s,o)=>s+o.total,0)),"Total spent"]].map(([v,l])=>(
        <div key={l} className="bg-card border border-line rounded-3xl py-5 px-2"><div className="font-display text-2xl font-semibold text-burg">{v}</div><div className="text-xs font-extrabold text-faint mt-1">{l}</div></div>))}
    </div>
    <h2 className="font-display text-2xl font-semibold mt-9">{t.myOrders}</h2>
    {mine.length===0?<div className="bg-cream rounded-3xl p-8 text-center mt-4">
      <p className="font-bold text-cocoa">No order yet in this demo.</p>
      <button onClick={()=>go("shop")} className="mt-4 min-h-[52px] px-6 rounded-full bg-burg text-white font-extrabold">{t.shopNow}</button></div>
    :<div className="space-y-4 mt-4">{mine.map(o=><OrderCard key={o.id} o={o}/>)}</div>}
    <h2 className="font-display text-2xl font-semibold mt-9">{t.wish}</h2>
    {wished.length===0?<p className="text-faint font-semibold mt-3">Tap the heart on any product to save it here.</p>
    :<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-4">{wished.map(p=><ProductCard key={p.id} ctx={ctx} p={p}/>)}</div>}
    <div className="lg:hidden text-center text-sm text-faint font-semibold py-8">
      Designed & Developed by <a className="underline font-extrabold text-burg" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a>
    </div>
  </div>);
}
function Wishlist({ctx}){
  const {store,t,go}=ctx; const wished=store.products.filter(p=>store.wishlist.includes(p.id));
  return(<div className="max-w-7xl mx-auto px-4 pt-6 rise">
    <h1 className="font-display text-4xl font-semibold">{t.wish}</h1>
    <p className="text-faint font-semibold mt-1">{wished.length} saved pieces</p>
    {wished.length===0?<div className="text-center py-20">
      <div className="w-20 h-20 mx-auto rounded-full bg-cream grid place-items-center text-faint"><Icon n="heart" s={34}/></div>
      <p className="font-bold text-cocoa mt-4">Nothing saved yet.</p>
      <button onClick={()=>go("shop")} className="mt-4 min-h-[52px] px-6 rounded-full bg-burg text-white font-extrabold">{t.shopNow}</button></div>
    :<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-5">{wished.map(p=><ProductCard key={p.id} ctx={ctx} p={p}/>)}</div>}
  </div>);
}

function Admin({ctx}){
  const {store,adminTab,setAdminTab,go}=ctx;
  const tabs=[["dashboard","chart","Dashboard"],["orders","box","Orders"],["products","grid","Products"],["coupons","tag","Coupons"],["banner","star","Banner"],["customers","user","Customers"]];
  return(<div className="lg:grid lg:grid-cols-[260px_1fr] min-h-dvh">
    <aside className="hidden lg:flex flex-col bg-ink text-ivory p-6 sticky top-0 h-dvh">
      <div className="flex items-center gap-2.5"><span className="w-11 h-11 rounded-xl bg-burg grid place-items-center font-display font-bold text-xl">V</span>
        <div><div className="font-display font-bold text-xl leading-none">VESTO</div><div className="text-xs opacity-60 font-bold mt-1">ADMIN · CONCEPT</div></div></div>
      <nav className="mt-9 space-y-1.5">
        {tabs.map(([id,ic,l])=>(<button key={id} onClick={()=>setAdminTab(id)}
          className={`w-full min-h-[52px] px-4 rounded-2xl flex items-center gap-3 font-extrabold text-left ${adminTab===id?"bg-ivory text-ink":"opacity-75 hover:opacity-100"}`}>
          <Icon n={ic} s={20}/>{l}
          {id==="orders"&&<span className="ml-auto bg-burg text-white text-xs px-2 py-0.5 rounded-full">{store.orders.filter(o=>o.status==="Placed").length} new</span>}
        </button>))}
      </nav>
      <span className="flex-1"/>
      <button onClick={()=>go("home")} className="min-h-[52px] rounded-2xl border border-white/25 font-extrabold flex items-center justify-center gap-2"><Icon n="home" s={19}/>Back to store</button>
      <p className="text-xs opacity-60 font-semibold mt-5 leading-relaxed">Designed & Developed by <a className="underline font-bold opacity-100" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></p>
    </aside>
    <div className="min-w-0">
      <div className="lg:hidden sticky top-0 z-40 bg-ink text-ivory px-4 pt-3 pb-2 safe-b">
        <div className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-xl bg-burg grid place-items-center font-display font-bold">V</span>
          <div className="flex-1"><div className="font-display font-bold leading-none">VESTO Admin</div>
            <div className="text-[11px] opacity-60 font-bold">Concept · sample data</div></div>
          <button onClick={()=>go("home")} className="min-h-[44px] px-4 rounded-full bg-white/12 font-extrabold text-sm">Store</button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          {tabs.map(([id,ic,l])=>(<button key={id} onClick={()=>setAdminTab(id)}
            className={`shrink-0 min-h-[44px] px-4 rounded-full font-extrabold text-sm flex items-center gap-1.5 ${adminTab===id?"bg-ivory text-ink":"bg-white/12"}`}>
            <Icon n={ic} s={16}/>{l}</button>))}
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-6 pb-16 rise">
        {adminTab==="dashboard"&&<AdminDash ctx={ctx}/>}
        {adminTab==="orders"&&<AdminOrders ctx={ctx}/>}
        {adminTab==="products"&&<AdminProducts ctx={ctx}/>}
        {adminTab==="coupons"&&<AdminCoupons ctx={ctx}/>}
        {adminTab==="banner"&&<AdminBanner ctx={ctx}/>}
        {adminTab==="customers"&&<AdminCustomers ctx={ctx}/>}
        <p className="lg:hidden text-center text-sm text-faint font-semibold mt-10">
          Designed & Developed by <a className="underline font-extrabold text-burg" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></p>
      </div>
    </div></div>);
}
function Kpi({label,value,sub,icon}){
  return(<div className="bg-card border border-line rounded-3xl p-4 sm:p-5">
    <div className="flex items-center justify-between"><span className="text-xs font-extrabold tracking-wide text-faint uppercase">{label}</span>
      <span className="w-9 h-9 rounded-xl bg-blush text-burg grid place-items-center"><Icon n={icon} s={18}/></span></div>
    <div className="font-display text-[28px] font-semibold mt-1.5 leading-none">{value}</div>
    <div className="text-sm text-faint font-semibold mt-1.5">{sub}</div></div>);
}
function AdminDash({ctx}){
  const {store,setAdminTab}=ctx;
  const today=new Date().toISOString().slice(0,10);
  const todayOrders=store.orders.filter(o=>o.date.slice(0,10)===today);
  const rev=revenueByDay(store.orders,7); const max=Math.max(...rev.map(r=>r.total),1);
  const low=store.products.filter(p=>!p.archived&&totalStock(p)<=14).sort((a,b)=>totalStock(a)-totalStock(b));
  return(<div>
    <h1 className="font-display text-4xl font-semibold">Store dashboard</h1>
    <p className="text-faint font-semibold mt-1">Sample data · changes you make here show in the storefront instantly</p>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
      <Kpi label="Today sales" value={fmt(todayOrders.reduce((s,o)=>s+o.total,0))} sub={todayOrders.length+" orders today"} icon="cash"/>
      <Kpi label="Orders" value={store.orders.length} sub={store.orders.filter(o=>o.status==="Placed").length+" waiting confirmation"} icon="box"/>
      <Kpi label="Revenue 7 days" value={fmt(rev.reduce((s,r)=>s+r.total,0))} sub="Seed + your demo orders" icon="chart"/>
      <Kpi label="Low stock" value={low.length} sub="Products under 15 pieces" icon="tag"/>
    </div>
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-4 mt-4">
      <section className="bg-card border border-line rounded-[28px] p-5">
        <h2 className="font-display text-2xl font-semibold">Revenue — last 7 days</h2>
        <div className="flex items-end gap-2 sm:gap-3 h-44 mt-6">
          {rev.map(r=>(<div key={r.key} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <span className="text-[11px] sm:text-xs font-extrabold text-burg">{r.total?fmt(r.total).replace("৳","৳"):""}</span>
            <div className="w-full max-w-[44px] rounded-t-xl bg-burg/85" style={{height:Math.max(4,r.total/max*118)+"px"}}/>
            <span className="text-xs font-bold text-faint">{r.label}</span></div>))}
        </div>
      </section>
      <section className="bg-card border border-line rounded-[28px] p-5">
        <div className="flex items-center justify-between"><h2 className="font-display text-2xl font-semibold">Low stock</h2>
          <button onClick={()=>setAdminTab("products")} className="min-h-[44px] font-extrabold text-burg text-sm">Manage</button></div>
        <div className="space-y-3 mt-3">
          {low.slice(0,5).map(p=>(<div key={p.id} className="flex items-center gap-3">
            <img src={p.img} alt="" className="w-11 h-14 object-cover rounded-xl"/>
            <div className="flex-1 min-w-0"><div className="font-bold leading-tight truncate">{p.name}</div>
              <div className="text-xs text-faint font-semibold">{p.cat}</div></div>
            <span className="bg-blush text-burg text-xs font-extrabold px-2.5 py-1 rounded-full">{totalStock(p)} left</span></div>))}
          {low.length===0&&<p className="text-faint font-semibold">Stock healthy everywhere.</p>}
        </div>
      </section>
    </div>
    <section className="bg-card border border-line rounded-[28px] p-5 mt-4">
      <div className="flex items-center justify-between"><h2 className="font-display text-2xl font-semibold">Latest orders</h2>
        <button onClick={()=>setAdminTab("orders")} className="min-h-[44px] font-extrabold text-burg text-sm">All orders →</button></div>
      <div className="divide-y divide-line">
        {store.orders.slice(0,4).map(o=>(<div key={o.id} className="flex items-center gap-3 py-3.5 flex-wrap">
          <b>{o.id}</b><span className="font-semibold text-cocoa">{o.name}</span>
          <span className="bg-blush text-burg text-xs font-extrabold px-2.5 py-1 rounded-full">{o.status}</span>
          <span className="flex-1"/><b>{fmt(o.total)}</b></div>))}
      </div>
    </section>
  </div>);
}
function AdminOrders({ctx}){
  const {store,upd,setToast,tick}=ctx;
  const [filter,setFilter]=useState("All");
  const list=store.orders.filter(o=>filter==="All"||o.status===filter);
  const setStatus=(o,status)=>{
    upd(s=>({orders:s.orders.map(x=>x.id===o.id?{...x,status}:x)}));
    tick(4); setToast(`${o.id} marked ${status} — customer tracking updated`);
  };
  return(<div>
    <h1 className="font-display text-4xl font-semibold">Orders</h1>
    <p className="text-faint font-semibold mt-1">Change a status here, then check Track order as the customer.</p>
    <div className="flex gap-2 overflow-x-auto no-scrollbar mt-5 pb-1">
      {["All",...STATUSES].map(s=>(<button key={s} onClick={()=>setFilter(s)}
        className={`shrink-0 min-h-[46px] px-4 rounded-full font-extrabold border ${filter===s?"bg-burg text-white border-burg":"bg-card border-line"}`}>
        {s} · {s==="All"?store.orders.length:store.orders.filter(o=>o.status===s).length}</button>))}
    </div>
    <div className="space-y-4 mt-4">
      {list.map(o=>(<article key={o.id} className="bg-card border border-line rounded-3xl p-5">
        <div className="flex flex-wrap items-center gap-2">
          <b className="font-display text-xl">{o.id}</b>
          {o.mine&&<span className="bg-ink text-ivory text-xs font-extrabold px-2.5 py-1 rounded-full">Your demo order</span>}
          <span className="text-sm text-faint font-semibold">{new Date(o.date).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}</span>
          <span className="flex-1"/><b className="text-lg">{fmt(o.total)}</b>
        </div>
        <p className="font-semibold text-cocoa mt-2">{o.name} · {o.phone} · {o.address}, {o.district} · {o.payment}</p>
        <div className="text-sm font-semibold text-faint mt-1.5">
          {o.items.map((i,x)=><span key={x}>{i.name} ({i.size}×{i.qty}){x<o.items.length-1?" · ":""}</span>)}
        </div>
        <div className="flex gap-2 mt-4 flex-wrap">
          {STATUSES.map(s=>(<button key={s} onClick={()=>setStatus(o,s)}
            className={`min-h-[48px] px-4 rounded-full font-extrabold border-2 ${o.status===s?"bg-burg text-white border-burg":"bg-card border-line text-cocoa"}`}>{s}</button>))}
        </div>
      </article>))}
      {list.length===0&&<p className="text-center text-faint font-bold py-14">No {filter} orders.</p>}
    </div></div>);
}
function AdminProducts({ctx}){
  const {store,upd,setToast}=ctx;
  const [edit,setEdit]=useState(null); const [q,setQ]=useState("");
  const list=store.products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()));
  const save=(form)=>{
    if(form.id){upd(s=>({products:s.products.map(p=>p.id===form.id?form:p)}));setToast("Product updated — storefront shows it now");}
    else{upd(s=>({products:[{...form,id:"p"+Date.now(),created:99,sold:0,rating:4.8},...s.products]}));setToast("Product added to the store");}
    setEdit(null);
  };
  return(<div>
    <div className="flex items-center gap-3 flex-wrap">
      <div className="flex-1"><h1 className="font-display text-4xl font-semibold">Products</h1>
      <p className="text-faint font-semibold mt-1">{store.products.length} products · stock per size</p></div>
      <button onClick={()=>setEdit({name:"",bn:"",cat:"Panjabi",price:1500,compareAt:1900,img:"/img/panjabi-blue.webp",colors:["Blue"],colorHex:"#2E4A6B",stock:{S:3,M:6,L:6,XL:3,XXL:1},desc:"New concept product.",tag:"New"})}
        className="min-h-[52px] px-5 rounded-full bg-burg text-white font-extrabold flex items-center gap-2"><Icon n="plus" s={18}/>Add product</button>
    </div>
    <label className="flex items-center gap-2 bg-card border border-line rounded-full px-4 min-h-[52px] mt-5">
      <Icon n="search" s={19} cls="text-faint"/>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products…" className="flex-1 bg-transparent outline-none font-semibold min-w-0"/>
    </label>
    <div className="grid sm:grid-cols-2 gap-3 mt-4">
      {list.map(p=>(<article key={p.id} className={`bg-card border border-line rounded-3xl p-3.5 flex gap-3.5 ${p.archived?"opacity-55":""}`}>
        <img src={p.img} alt="" className="w-[76px] h-[95px] object-cover rounded-2xl"/>
        <div className="flex-1 min-w-0">
          <div className="font-bold leading-tight">{p.name}</div>
          <div className="text-sm text-faint font-semibold">{p.cat} · {fmt(p.price)} · {totalStock(p)} in stock</div>
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {SIZES.map(s=>(<span key={s} className={`text-[11px] font-extrabold px-2 py-1 rounded-full ${(p.stock[s]||0)===0?"bg-blush text-burg":"bg-cream"}`}>{s}:{p.stock[s]||0}</span>))}
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={()=>setEdit({...p,stock:{...p.stock}})} className="min-h-[44px] px-4 rounded-full bg-ink text-ivory text-sm font-extrabold">Edit</button>
            <button onClick={()=>{upd(s=>({products:s.products.map(x=>x.id===p.id?{...x,archived:!x.archived}:x)}));setToast(p.archived?"Product restored":"Product archived from storefront");}}
              className="min-h-[44px] px-4 rounded-full border border-line text-sm font-extrabold">{p.archived?"Restore":"Archive"}</button>
          </div>
        </div></article>))}
    </div>
    {edit&&<ProductForm ctx={ctx} form={edit} setForm={setEdit} save={save}/>}
  </div>);
}
function ProductForm({ctx,form,setForm,save}){
  const imgs=["panjabi-burgundy","panjabi-blue","shirt-white","polo-cream","tee-black","hoodie-beige","blazer-beige","sweater-cream"];
  const set=(k,v)=>setForm({...form,[k]:v});
  return(<Sheet title={form.id?"Edit product":"Add product"} close={()=>setForm(null)}>
    <div className="space-y-4">
      <Field label="Product name"><input className={inputCls} value={form.name} onChange={e=>set("name",e.target.value)} placeholder="e.g. Eid Special Panjabi"/></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Category"><select className={inputCls} value={form.cat} onChange={e=>set("cat",e.target.value)}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></Field>
        <Field label="Tag"><input className={inputCls} value={form.tag||""} onChange={e=>set("tag",e.target.value)} placeholder="New / Best seller"/></Field>
        <Field label="Price (৳)"><input className={inputCls} type="number" inputMode="numeric" value={form.price} onChange={e=>set("price",+e.target.value)}/></Field>
        <Field label="Compare-at (৳)"><input className={inputCls} type="number" inputMode="numeric" value={form.compareAt} onChange={e=>set("compareAt",+e.target.value)}/></Field>
      </div>
      <div><span className="font-extrabold text-sm">Photo</span>
        <div className="flex gap-2 mt-2 overflow-x-auto no-scrollbar pb-1">
          {imgs.map(n=>(<button key={n} onClick={()=>set("img",`/img/${n}.webp`)} aria-label={n}
            className={`shrink-0 w-[68px] rounded-2xl overflow-hidden border-[3px] ${form.img===`/img/${n}.webp`?"border-burg":"border-transparent opacity-70"}`}>
            <img src={`/img/${n}.webp`} alt="" className="w-full aspect-[4/5] object-cover"/></button>))}
        </div></div>
      <div><span className="font-extrabold text-sm">Stock per size</span>
        <div className="grid grid-cols-5 gap-2 mt-2">
          {SIZES.map(s=>(<label key={s} className="text-center"><span className="text-xs font-extrabold text-faint">{s}</span>
            <input className={inputCls+" text-center px-1 mt-1"} type="number" inputMode="numeric" value={form.stock[s]||0}
              onChange={e=>setForm({...form,stock:{...form.stock,[s]:Math.max(0,+e.target.value)}})}/></label>))}
        </div></div>
      <Field label="Description"><textarea className={inputCls+" py-3"} rows="2" value={form.desc} onChange={e=>set("desc",e.target.value)}/></Field>
      <button disabled={!form.name.trim()||form.price<=0} onClick={()=>save(form)}
        className="w-full min-h-[56px] rounded-full bg-burg text-white font-extrabold text-lg disabled:opacity-40">Save product</button>
    </div></Sheet>);
}
function AdminCoupons({ctx}){
  const {store,upd,setToast}=ctx;
  const [form,setForm]=useState({code:"",type:"percent",value:15,label:""});
  const add=()=>{
    const code=form.code.trim().toUpperCase();
    if(code.length<3){setToast("Coupon code needs 3+ letters");return;}
    if(store.coupons.some(c=>c.code===code)){setToast("That code already exists");return;}
    upd(s=>({coupons:[{...form,code,active:true,label:form.label||(form.type==="percent"?form.value+"% off":form.type==="flat"?fmt(form.value)+" off":"Free delivery")},...s.coupons]}));
    setForm({code:"",type:"percent",value:15,label:""});setToast(`Coupon ${code} is live in the cart`);
  };
  return(<div>
    <h1 className="font-display text-4xl font-semibold">Coupons</h1>
    <p className="text-faint font-semibold mt-1">Customers apply these in the cart. Toggle one off and it stops working instantly.</p>
    <div className="space-y-3 mt-6">
      {store.coupons.map(c=>(<article key={c.code} className="bg-card border border-line rounded-3xl p-5 flex items-center gap-4 flex-wrap">
        <span className="font-display text-2xl font-semibold border-2 border-dashed border-burg/40 text-burg rounded-2xl px-4 py-2">{c.code}</span>
        <div className="flex-1 min-w-[140px]"><div className="font-bold">{c.label}</div>
          <div className="text-sm text-faint font-semibold">{c.type==="percent"?c.value+"% discount":c.type==="flat"?fmt(c.value)+" flat discount":"Free delivery"}</div></div>
        <button onClick={()=>{upd(s=>({coupons:s.coupons.map(x=>x.code===c.code?{...x,active:!x.active}:x)}));setToast(`${c.code} ${c.active?"paused":"activated"}`);}}
          className={`min-h-[48px] px-5 rounded-full font-extrabold ${c.active?"bg-burg text-white":"bg-cream text-cocoa"}`}>{c.active?"Active":"Paused"}</button>
      </article>))}
    </div>
    <section className="bg-cream border border-line rounded-[28px] p-5 sm:p-7 mt-6">
      <h2 className="font-display text-2xl font-semibold">Create coupon</h2>
      <div className="grid sm:grid-cols-3 gap-4 mt-4">
        <Field label="Code"><input className={inputCls} value={form.code} onChange={e=>setForm({...form,code:e.target.value.toUpperCase()})} placeholder="EID15"/></Field>
        <Field label="Type"><select className={inputCls} value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
          <option value="percent">Percent off</option><option value="flat">Flat ৳ off</option><option value="freeship">Free delivery</option></select></Field>
        <Field label="Value"><input className={inputCls} type="number" inputMode="numeric" value={form.value} onChange={e=>setForm({...form,value:+e.target.value})}/></Field>
      </div>
      <button onClick={add} className="mt-5 min-h-[54px] px-7 rounded-full bg-burg text-white font-extrabold">Create coupon</button>
    </section>
  </div>);
}
function AdminBanner({ctx}){
  const {store,upd,setToast,go}=ctx;
  const [form,setForm]=useState(store.banner);
  return(<div>
    <h1 className="font-display text-4xl font-semibold">Home banner</h1>
    <p className="text-faint font-semibold mt-1">This offer shows on the storefront hero and offer band.</p>
    <div className="bg-burg text-ivory rounded-[28px] p-6 sm:p-8 mt-6">
      <div className="text-xs font-extrabold tracking-widest opacity-70">LIVE PREVIEW</div>
      <h2 className="font-display text-3xl font-semibold mt-2">{form.headline||"Your headline"}</h2>
      <p className="opacity-85 mt-1">{form.sub}</p>
      <span className="inline-block mt-4 bg-ivory text-burg font-extrabold px-4 py-2 rounded-full border-2 border-dashed border-burg/40">Code: {form.coupon}</span>
    </div>
    <div className="bg-card border border-line rounded-[28px] p-5 sm:p-7 mt-4 space-y-5">
      <Field label="Headline"><input className={inputCls} value={form.headline} onChange={e=>setForm({...form,headline:e.target.value})}/></Field>
      <Field label="Sub text"><input className={inputCls} value={form.sub} onChange={e=>setForm({...form,sub:e.target.value})}/></Field>
      <Field label="Coupon code shown"><input className={inputCls} value={form.coupon} onChange={e=>setForm({...form,coupon:e.target.value.toUpperCase()})}/></Field>
      <div className="flex gap-3 flex-wrap">
        <button onClick={()=>{upd(()=>({banner:form}));setToast("Banner updated on the home page");}} className="min-h-[54px] px-7 rounded-full bg-burg text-white font-extrabold">Publish banner</button>
        <button onClick={()=>go("home")} className="min-h-[54px] px-6 rounded-full border-2 border-line font-extrabold bg-card">View home</button>
      </div>
    </div>
  </div>);
}
function AdminCustomers({ctx}){
  const {store}=ctx;
  const map={};
  for(const o of store.orders){
    const k=o.phone;
    if(!map[k])map[k]={name:o.name,phone:o.phone,district:o.district,orders:0,spent:0,last:o.date};
    map[k].orders++;map[k].spent+=o.total;if(o.date>map[k].last)map[k].last=o.date;
  }
  const list=Object.values(map).sort((a,b)=>b.spent-a.spent);
  return(<div>
    <h1 className="font-display text-4xl font-semibold">Customers</h1>
    <p className="text-faint font-semibold mt-1">Built from orders — new checkout customers appear here automatically.</p>
    <div className="grid sm:grid-cols-2 gap-3 mt-6">
      {list.map(c=>(<article key={c.phone} className="bg-card border border-line rounded-3xl p-5 flex gap-4">
        <span className="w-14 h-14 shrink-0 rounded-full bg-blush text-burg grid place-items-center font-display font-bold text-xl">{c.name[0]}</span>
        <div className="min-w-0">
          <div className="font-bold">{c.name}</div>
          <div className="text-sm text-faint font-semibold">{c.phone} · {c.district}</div>
          <div className="text-sm font-extrabold mt-1.5">{c.orders} order{c.orders>1?"s":""} · {fmt(c.spent)} spent</div>
          <div className="text-xs text-faint font-semibold">Last order {new Date(c.last).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</div>
        </div></article>))}
    </div>
  </div>);
}
