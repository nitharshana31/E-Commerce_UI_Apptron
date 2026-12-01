import { useMemo, useState } from "react";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

const products = [
  {id:1,name:"Classic Knit Sweater",category:"women",price:4500,oldPrice:5500,rating:4.8,badge:"SALE",image:"/images/picture1.jpeg"},
  {id:2,name:"Casual White T-Shirt",category:"men",price:2200,oldPrice:null,rating:4.6,badge:"POPULAR",image:"/images/picture2.jpeg"},
  {id:3,name:"Minimal Shoulder Bag",category:"accessories",price:3800,oldPrice:null,rating:4.7,badge:"",image:"/images/picture3.jpeg"},
  {id:4,name:"Elegant Summer Dress",category:"women",price:5200,oldPrice:6200,rating:4.9,badge:"SALE",image:"/images/picture4.jpeg"},
  {id:5,name:"Modern Casual Jacket",category:"men",price:6500,oldPrice:null,rating:4.7,badge:"NEW",image:"/images/picture5.jpeg"},
  {id:6,name:"Everyday Sneakers",category:"men",price:4800,oldPrice:null,rating:4.5,badge:"",image:"/images/picture6.jpeg"},
  {id:7,name:"Stylish Sunglasses",category:"accessories",price:1800,oldPrice:2200,rating:4.6,badge:"SALE",image:"/images/picture7.jpeg"},
  {id:8,name:"Premium Knitwear",category:"women",price:4200,oldPrice:null,rating:4.8,badge:"NEW",image:"/images/picture8.jpeg"},
];
const categories=[["all","All Products"],["women","Women"],["men","Men"],["accessories","Accessories"]];
const formatPrice=price=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",maximumFractionDigits:0}).format(price);

export default function Products({onAddToCart,searchTerm=""}) {
  const [category,setCategory]=useState("all");
  const [showAll,setShowAll]=useState(false);
  const [wishlist,setWishlist]=useState(()=>{try{return JSON.parse(localStorage.getItem("wardrobeWishlist")||"[]")}catch{return []}});
  const filtered=useMemo(()=>products.filter(p=>(category==="all"||p.category===category)&&p.name.toLowerCase().includes(searchTerm.toLowerCase())),[category,searchTerm]);
  const visible=showAll?filtered:filtered.slice(0,8);

  function toggleWishlist(id) {
    const updated=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];
    setWishlist(updated); localStorage.setItem("wardrobeWishlist",JSON.stringify(updated));
  }

  return <section id="products" className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16" data-aos="fade-up" data-aos-duration="800">
    <div className="mb-8 flex items-end justify-between gap-4"><div><p className="mb-3 text-sm text-gray-500">Check out latest products</p><h2 className="text-3xl font-black tracking-tight sm:text-4xl">New Arrivals</h2></div>
      <button onClick={()=>setShowAll(true)} className="shrink-0 border border-gray-500 px-5 py-3 text-xs font-bold transition hover:bg-gray-900 hover:text-white">VIEW ALL</button>
    </div>
    <div className="mb-6 flex flex-wrap gap-2">{categories.map(([value,label])=><button key={value} onClick={()=>{setCategory(value);setShowAll(false)}} className={`category-btn rounded-full border border-gray-200 px-4 py-2 text-xs transition ${category===value?"active":""}`}>{label}</button>)}</div>
    {visible.length ? <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {visible.map((p,index)=><motion.article className="arrival-card" key={p.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.15}} transition={{duration:0.4,delay:Math.min(index*0.05,0.35)}}><div className="arrival-image-wrap">
        {p.badge&&<span className="arrival-sale">{p.badge==="SALE"?"SALE!":p.badge}</span>}
        <button onClick={()=>toggleWishlist(p.id)} aria-label="Toggle wishlist" className="wishlist-btn absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 hover:text-red-500"><Heart size={16} className={wishlist.includes(p.id)?"fill-red-500 text-red-500":""}/></button>
        <img src={p.image} alt={p.name} loading="lazy" className="arrival-image"/>
      </div><div className="pt-4"><div className="arrival-stars mb-2" aria-label={`Rating ${p.rating} out of 5`}>{"★".repeat(Math.round(p.rating))}{"☆".repeat(5-Math.round(p.rating))}</div>
        <h3 className="text-sm font-bold sm:text-base">{p.name}</h3><div className="mt-2 flex flex-wrap items-center gap-2 text-sm"><span>{formatPrice(p.price)}</span>{p.oldPrice&&<span className="text-xs text-gray-400 line-through">{formatPrice(p.oldPrice)}</span>}</div>
        <button onClick={()=>onAddToCart?.(p)} className="arrival-add mt-4">Add to cart</button>
      </div></motion.article>)}
    </div>:<p className="py-12 text-center text-gray-500">No products found. Try another search.</p>}
  </section>;
}
