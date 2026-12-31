import { useCallback, useEffect, useMemo, useState } from "react";
import { LayoutDashboard, Package, Boxes, ShoppingCart, ScanLine, Wrench, Users, Settings, RefreshCw } from "lucide-react";
import Scanner from "./Scanner";
import { createProduct, getProducts } from "./api";
import type { Product } from "./types";

type Page = "Dashboard" | "Products" | "Inventory" | "Sales / POS" | "Scanner" | "Repairs" | "Customers" | "Settings";
const menu: { name: Page; icon: typeof LayoutDashboard }[] = [
  {name:"Dashboard",icon:LayoutDashboard},{name:"Products",icon:Package},{name:"Inventory",icon:Boxes},
  {name:"Sales / POS",icon:ShoppingCart},{name:"Scanner",icon:ScanLine},{name:"Repairs",icon:Wrench},
  {name:"Customers",icon:Users},{name:"Settings",icon:Settings}
];

export default function App() {
  const [page,setPage] = useState<Page>("Dashboard");
  const [products,setProducts] = useState<Product[]>([]);
  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);
  const [barcode,setBarcode] = useState("");
  const [form,setForm] = useState({name:"",sku:"",barcode:"",category:"Screen",variant:"",costPrice:"",sellingPrice:"",currency:"GDS",stock:"0",lowStockAt:"2"});

  const refresh = useCallback(async () => {
    setLoading(true);
    try { setProducts(await getProducts()); setMessage(""); }
    catch { setMessage("Backend pa konekte. Demare backend la epi verifye MongoDB."); }
    finally { setLoading(false); }
  },[]);
  useEffect(()=>{ void refresh(); },[refresh]);

  const scannedProduct = useMemo(()=>products.find(p=>p.barcode===barcode || p.sku===barcode),[products,barcode]);

  async function submitProduct(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createProduct({...form,costPrice:Number(form.costPrice),sellingPrice:Number(form.sellingPrice),stock:Number(form.stock),lowStockAt:Number(form.lowStockAt),currency:form.currency as "GDS"|"USD"});
      setForm({name:"",sku:"",barcode:"",category:"Screen",variant:"",costPrice:"",sellingPrice:"",currency:"GDS",stock:"0",lowStockAt:"2"});
      setMessage("Pwodwi anrejistre.");
      await refresh();
    } catch (err) { setMessage(err instanceof Error ? err.message : "Erè pandan anrejistreman."); }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">S</div><div><strong>ShopManager</strong><small>POS MANAGEMENT</small></div></div>
      <nav>{menu.map(item=>{const Icon=item.icon;return <button key={item.name} className={page===item.name?"nav active":"nav"} onClick={()=>setPage(item.name)}><Icon size={18}/><span>{item.name}</span></button>;})}</nav>
      <div className="sidebar-foot">Starter MVP · v0.1</div>
    </aside>
    <main className="main">
      <header className="topbar"><div><p className="eyebrow">SHOP MANAGEMENT</p><h1>{page}</h1></div><button className="secondary" onClick={()=>void refresh()}><RefreshCw size={16}/> Refresh</button></header>
      {message && <div className="notice">{message}</div>}
      {page==="Dashboard" && <><section className="stats">
        <article className="stat"><Package/><span>Products</span><strong>{products.length}</strong></article>
        <article className="stat"><Boxes/><span>Units in stock</span><strong>{products.reduce((n,p)=>n+p.stock,0)}</strong></article>
        <article className="stat"><ShoppingCart/><span>Sales today</span><strong>—</strong><small>Sales module not connected yet</small></article>
        <article className="stat"><Wrench/><span>Active repairs</span><strong>—</strong><small>Repair module not connected yet</small></article>
      </section><section className="panel"><h2>Welcome to ShopManager POS</h2><p>This is the project foundation. Start by adding products and their variants. GDS and USD are stored separately.</p><button className="primary" onClick={()=>setPage("Products")}>Add your first product</button></section></>}
      {page==="Products" && <div className="two-col"><section className="panel"><h2>Add product / variant</h2><form onSubmit={submitProduct} className="form-grid">
        <label>Product name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="iPhone 11 screen"/></label>
        <label>Variant<input required value={form.variant} onChange={e=>setForm({...form,variant:e.target.value})} placeholder="Incell / OLED / Original"/></label>
        <label>SKU<input required value={form.sku} onChange={e=>setForm({...form,sku:e.target.value.toUpperCase()})} placeholder="IP11-INC"/></label>
        <label>Barcode<input required value={form.barcode} onChange={e=>setForm({...form,barcode:e.target.value})} placeholder="Unique barcode number"/></label>
        <label>Category<input value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/></label>
        <label>Currency<select value={form.currency} onChange={e=>setForm({...form,currency:e.target.value})}><option>GDS</option><option>USD</option></select></label>
        <label>Cost price<input required type="number" min="0" step="0.01" value={form.costPrice} onChange={e=>setForm({...form,costPrice:e.target.value})}/></label>
        <label>Selling price<input required type="number" min="0" step="0.01" value={form.sellingPrice} onChange={e=>setForm({...form,sellingPrice:e.target.value})}/></label>
        <label>Opening stock<input type="number" min="0" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></label>
        <label>Low-stock alert<input type="number" min="0" value={form.lowStockAt} onChange={e=>setForm({...form,lowStockAt:e.target.value})}/></label>
        <button className="primary full" type="submit">Save product</button>
      </form></section><section className="panel"><div className="panel-head"><h2>Product list</h2><span>{products.length} items</span></div>{loading?<p>Loading…</p>:products.length===0?<p className="muted">No products yet. Add your first product.</p>:<div className="table-wrap"><table><thead><tr><th>Product</th><th>SKU</th><th>Variant</th><th>Stock</th><th>Price</th></tr></thead><tbody>{products.map(p=><tr key={p._id}><td>{p.name}</td><td>{p.sku}</td><td>{p.variant}</td><td>{p.stock}</td><td>{p.sellingPrice} {p.currency}</td></tr>)}</tbody></table></div>}</section></div>}
      {page==="Scanner" && <><Scanner onDetected={setBarcode}/><section className="panel scan-result"><label>Scanned barcode / SKU<input value={barcode} onChange={e=>setBarcode(e.target.value)} placeholder="Scan or type code"/></label>{scannedProduct?<div className="result"><h3>{scannedProduct.name} — {scannedProduct.variant}</h3><p>SKU: {scannedProduct.sku} · Stock: {scannedProduct.stock} · Price: {scannedProduct.sellingPrice} {scannedProduct.currency}</p></div>:barcode?<p className="muted">No matching product found yet.</p>:null}</section></>}
      {["Inventory","Sales / POS","Repairs","Customers","Settings"].includes(page) && <section className="panel"><h2>{page}</h2><p>This module is planned but not implemented in this starter build. We will complete it in the next development stages.</p></section>}
    </main>
  </div>;
}
