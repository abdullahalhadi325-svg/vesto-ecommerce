export const SIZES = ["S","M","L","XL","XXL"];
export const fmt = n => "৳" + Math.round(n).toLocaleString("en-IN");
export const totalStock = p => SIZES.reduce((s,z)=>s+(p.stock?.[z]||0),0);
export const discountPct = p => p.compareAt>p.price ? Math.round((1-p.price/p.compareAt)*100) : 0;
export function deliveryFee(district, afterDiscount){
  if(afterDiscount<=0) return 0;
  if(afterDiscount>=3000) return 0;
  return district==="Dhaka" ? 60 : 120;
}
export function cartTotals(cart, products, coupon, district="Dhaka"){
  let subtotal=0, count=0;
  for(const it of cart){
    const p=products.find(x=>x.id===it.pid); if(!p) continue;
    subtotal += p.price*it.qty; count += it.qty;
  }
  let discount=0, freeShip=false;
  if(coupon && coupon.active){
    if(coupon.type==="percent") discount=Math.round(subtotal*coupon.value/100);
    if(coupon.type==="flat") discount=Math.min(coupon.value, subtotal);
    if(coupon.type==="freeship") freeShip=true;
  }
  const after=subtotal-discount;
  const delivery=freeShip?0:deliveryFee(district, after);
  return {subtotal, discount, delivery, total:after+delivery, count, afterDiscount:after,
    freeShipProgress: Math.min(100, Math.round(after/3000*100)), freeShipLeft: Math.max(0,3000-after)};
}
export function canAdd(product,size,qtyInCart,qty=1){
  return (product.stock?.[size]||0) >= qtyInCart+qty;
}
export function decrementStock(products, items){
  return products.map(p=>{
    const lines=items.filter(i=>i.pid===p.id);
    if(!lines.length) return p;
    const stock={...p.stock};
    for(const l of lines) stock[l.size]=Math.max(0,(stock[l.size]||0)-l.qty);
    return {...p, stock, sold:(p.sold||0)+lines.reduce((s,l)=>s+l.qty,0)};
  });
}
export const validBdPhone = s => /^01[3-9]\d{8}$/.test(String(s||"").replace(/[\s-]/g,""));
export const STATUSES=["Placed","Confirmed","Shipped","Delivered"];
export function revenueByDay(orders, days=7, now=new Date()){
  const out=[];
  for(let i=days-1;i>=0;i--){
    const d=new Date(now); d.setDate(d.getDate()-i);
    const key=d.toISOString().slice(0,10);
    const total=orders.filter(o=>o.date.slice(0,10)===key && o.status!=="Cancelled")
      .reduce((s,o)=>s+o.total,0);
    out.push({key,label:d.toLocaleDateString("en-GB",{weekday:"short"}),total});
  }
  return out;
}
