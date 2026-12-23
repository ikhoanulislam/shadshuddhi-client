"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Leaf, Menu, X, ShoppingBag, ArrowUpRight } from "lucide-react";
import { useCart, packageCount } from "@/lib/cart";
import styles from "./Navbar.module.css";
const links = [{label:"হোম",href:"/"},{label:"আমাদের গল্প",href:"/#our-story"},{label:"উপকরণ",href:"/#ingredients"},{label:"আমাদের রান্নাঘর",href:"/#kitchen"}];
export default function Navbar(){
 const [open,setOpen]=useState(false);
 const toggle=useRef<HTMLButtonElement>(null);
 const count=useCart().reduce((sum,item)=>sum+packageCount(item),0);
 useEffect(()=>{if(!open)return; const close=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);toggle.current?.focus();}};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);},[open]);
 return <header data-site-navbar className={styles.header}><div className={styles.inner}>
 <Link href="/" className={styles.brand} onClick={()=>setOpen(false)}><span className={styles.mark}><Leaf size={24} aria-hidden="true"/></span><span><strong>ShadShuddhi</strong><small>স্বাদে শুদ্ধতা</small></span></Link>
 <nav className={styles.desktop} aria-label="প্রধান নেভিগেশন">{links.map(link=><Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
 <div className={styles.actions}><Link href="/cart" className={styles.bag} aria-label={`Shopping Bag, ${count} packages`} onClick={()=>setOpen(false)}><ShoppingBag size={22}/>{count>0&&<span className={styles.count}>{count}</span>}</Link><Link href="/#order" className={styles.shop}>অর্ডার প্রিভিউ <ArrowUpRight size={16}/></Link><button ref={toggle} type="button" className={styles.toggle} aria-label={open?"মেনু বন্ধ করুন":"মেনু খুলুন"} aria-expanded={open} aria-controls="ss-mobile-nav" onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button></div>
 </div><nav id="ss-mobile-nav" hidden={!open} className={styles.mobile} aria-label="মোবাইল নেভিগেশন">{[...links,{label:"আমাদের যাত্রা",href:"/#journey"},{label:"পণ্য দেখুন",href:"/product"},{label:"যোগাযোগ",href:"/contact"}].map(link=><Link key={link.href} href={link.href} onClick={()=>setOpen(false)}>{link.label}<ArrowUpRight size={16}/></Link>)}</nav></header>;
}
