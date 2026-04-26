import { useState } from "react";

const SUPERADMIN_EMAIL = "wmtyywslr@gmail.com";

const initialProducts = [
  { id: 1, name: "Sample Product", price: 29.99, image: "https://via.placeholder.com/200x200?text=Product", description: "A great product!" },
];

export default function App() {
  const [page, setPage] = useState("shop");
  const [products, setProducts] = useState(initialProducts);
  const [adminEmails, setAdminEmails] = useState([SUPERADMIN_EMAIL]);
  const [cart, setCart] = useState([]);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentAdminEmail, setCurrentAdminEmail] = useState("");
  const [loginError, setLoginError] = useState("");
  const [newProduct, setNewProduct] = useState({ name: "", price: "", image: "", description: "" });
  const [addError, setAddError] = useState("");
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [adminEmailError, setAdminEmailError] = useState("");
  const [adminTab, setAdminTab] = useState("products");

  const isSuperAdmin = currentAdminEmail === SUPERADMIN_EMAIL;

  const handleLogin = () => {
    const email = loginEmail.trim().toLowerCase();
    if (!loginPass.length) { setLoginError("Please enter a password."); return; }
    if (adminEmails.includes(email)) {
      setIsAdmin(true);
      setCurrentAdminEmail(email);
      setLoginError("");
      setPage("admin");
    } else {
      setLoginError("This email is not authorized as admin.");
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setCurrentAdminEmail("");
    setLoginEmail("");
    setLoginPass("");
    setPage("shop");
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const decreaseQty = (id) => setCart(prev =>
    prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0)
  );

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const handleAddProduct = () => {
    if (!newProduct.name.trim()) { setAddError("Product name is required."); return; }
    if (!newProduct.price || isNaN(Number(newProduct.price)) || Number(newProduct.price) <= 0) { setAddError("Enter a valid price."); return; }
    setProducts(prev => [...prev, {
      id: Date.now(),
      name: newProduct.name.trim(),
      price: parseFloat(Number(newProduct.price).toFixed(2)),
      image: newProduct.image.trim() || "https://via.placeholder.com/200x200?text=No+Image",
      description: newProduct.description.trim() || "No description."
    }]);
    setNewProduct({ name: "", price: "", image: "", description: "" });
    setAddError("");
  };

  const handleDeleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const handleAddAdmin = () => {
    const email = newAdminEmail.trim().toLowerCase();
    if (!email) { setAdminEmailError("Enter an email address."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setAdminEmailError("Enter a valid email address."); return; }
    if (adminEmails.includes(email)) { setAdminEmailError("This email is already an admin."); return; }
    setAdminEmails(prev => [...prev, email]);
    setNewAdminEmail("");
    setAdminEmailError("");
  };

  const handleRemoveAdmin = (email) => {
    if (email === SUPERADMIN_EMAIL) return;
    setAdminEmails(prev => prev.filter(e => e !== email));
  };

  const s = {
    app: { fontFamily: "system-ui, sans-serif", minHeight: "100vh", background: "var(--color-background-tertiary)" },
    nav: { background: "var(--color-background-primary)", borderBottom: "0.5px solid var(--color-border-tertiary)", padding: "0 24px", display: "flex", alignItems: "center", gap: "16px", height: "56px" },
    navBrand: { fontWeight: 500, fontSize: "18px", color: "var(--color-text-primary)", marginRight: "auto" },
    navBtn: (active) => ({ background: active ? "var(--color-background-secondary)" : "transparent", border: "none", padding: "6px 14px", borderRadius: "var(--border-radius-md)", cursor: "pointer", fontSize: "14px", color: active ? "var(--color-text-primary)" : "var(--color-text-secondary)", fontWeight: active ? 500 : 400 }),
    cartBadge: { background: "#D85A30", color: "#fff", borderRadius: "50%", fontSize: "11px", padding: "1px 6px", fontWeight: 500, marginLeft: "4px" },
    page: { maxWidth: "960px", margin: "0 auto", padding: "32px 16px" },
    h1: { fontSize: "22px", fontWeight: 500, marginBottom: "24px", color: "var(--color-text-primary)" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px" },
    card: { background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", overflow: "hidden" },
    cardImg: { width: "100%", height: "160px", objectFit: "cover", display: "block" },
    cardBody: { padding: "12px" },
    cardName: { fontWeight: 500, fontSize: "15px", marginBottom: "4px", color: "var(--color-text-primary)" },
    cardDesc: { fontSize: "13px", color: "var(--color-text-secondary)", marginBottom: "8px" },
    cardPrice: { fontSize: "16px", fontWeight: 500, color: "#1D9E75", marginBottom: "10px" },
    btnPrimary: { background: "#378ADD", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "var(--border-radius-md)", cursor: "pointer", fontSize: "14px", width: "100%" },
    btnDanger: { background: "transparent", color: "#E24B4A", border: "0.5px solid #E24B4A", padding: "6px 12px", borderRadius: "var(--border-radius-md)", cursor: "pointer", fontSize: "13px" },
    input: { width: "100%", padding: "8px 12px", border: "0.5px solid var(--color-border-secondary)", borderRadius: "var(--border-radius-md)", fontSize: "14px", background: "var(--color-background-primary)", color: "var(--color-text-primary)", boxSizing: "border-box", marginBottom: "10px" },
    label: { fontSize: "13px", color: "var(--color-text-secondary)", marginBottom: "4px", display: "block" },
    formCard: { background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "24px", maxWidth: "400px" },
    error: { color: "#E24B4A", fontSize: "13px", marginBottom: "10px" },
    cartRow: { display: "flex", alignItems: "center", gap: "12px", padding: "12px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" },
    cartImg: { width: "56px", height: "56px", objectFit: "cover", borderRadius: "var(--border-radius-md)" },
    qtyBtn: { background: "var(--color-background-secondary)", border: "0.5px solid var(--color-border-tertiary)", width: "28px", height: "28px", borderRadius: "var(--border-radius-md)", cursor: "pointer", fontSize: "16px", color: "var(--color-text-primary)" },
    adminProductRow: { display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-md)", marginBottom: "10px" },
    tagGold: { fontSize: "11px", padding: "2px 8px", borderRadius: "var(--border-radius-md)", background: "#FAEEDA", color: "#633806", fontWeight: 500 },
    tagBlue: { fontSize: "11px", padding: "2px 8px", borderRadius: "var(--border-radius-md)", background: "var(--color-background-info)", color: "var(--color-text-info)", fontWeight: 500 },
    tab: (active) => ({ background: "transparent", border: "none", borderBottom: active ? "2px solid #378ADD" : "2px solid transparent", padding: "8px 16px", cursor: "pointer", fontSize: "14px", fontWeight: active ? 500 : 400, color: active ? "var(--color-text-primary)" : "var(--color-text-secondary)", marginBottom: "-1px" }),
    adminEmailRow: { display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-md)", marginBottom: "8px" },
  };

  if (page === "login") return (
    <div style={s.app}>
      <nav style={s.nav}>
        <span style={s.navBrand}>MyShop</span>
        <button style={s.navBtn(false)} onClick={() => setPage("shop")}>Back to shop</button>
      </nav>
      <div style={s.page}>
        <div style={s.formCard}>
          <h1 style={{ ...s.h1, marginBottom: "20px" }}>Admin login</h1>
          {loginError && <p style={s.error}>{loginError}</p>}
          <label style={s.label}>Email</label>
          <input style={s.input} type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="your@email.com" />
          <label style={s.label}>Password</label>
          <input style={s.input} type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="Any password works for now" onKeyDown={e => e.key === "Enter" && handleLogin()} />
          <button style={{ ...s.btnPrimary, marginTop: "4px" }} onClick={handleLogin}>Sign in</button>
          <p style={{ fontSize: "12px", color: "var(--color-text-tertiary)", marginTop: "12px" }}>Only authorized admin emails can access the admin panel.</p>
        </div>
      </div>
    </div>
  );

  if (page === "admin") return (
    <div style={s.app}>
      <nav style={s.nav}>
        <span style={s.navBrand}>MyShop</span>
        <span style={isSuperAdmin ? s.tagGold : s.tagBlue}>{isSuperAdmin ? "Super admin" : "Admin"}</span>
        <span style={{ fontSize: "13px", color: "var(--color-text-secondary)" }}>{currentAdminEmail}</span>
        <button style={s.navBtn(false)} onClick={() => setPage("shop")}>View shop</button>
        <button style={{ ...s.navBtn(false), color: "#E24B4A" }} onClick={handleLogout}>Log out</button>
      </nav>
      <div style={s.page}>
        <h1 style={s.h1}>Admin panel</h1>
        <div style={{ display: "flex", gap: "4px", marginBottom: "24px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
          <button style={s.tab(adminTab === "products")} onClick={() => setAdminTab("products")}>Products</button>
          {isSuperAdmin && <button style={s.tab(adminTab === "admins")} onClick={() => setAdminTab("admins")}>Manage admins</button>}
        </div>

        {adminTab === "products" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            <div>
              <h2 style={{ fontSize: "16px", fontWeight: 500, marginBottom: "16px", color: "var(--color-text-primary)" }}>Add new product</h2>
              <div style={s.formCard}>
                {addError && <p style={s.error}>{addError}</p>}
                <label style={s.label}>Product name *</label>
                <input style={s.input} value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Handmade Mug" />
                <label style={s.label}>Price ($) *</label>
                <input style={s.input} type="number" min="0" step="0.01" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} placeholder="e.g. 19.99" />
                <label style={s.label}>Image URL</label>
                <input style={s.input} value={newProduct.image} onChange={e => setNewProduct(p => ({ ...p, image: e.target.value }))} placeholder="https://... (optional)" />
                <label style={s.label}>Description</label>
                <input style={s.input} value={newProduct.description} onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))} placeholder="Short description (optional)" />
                <button style={s.btnPrimary} onClick={handleAddProduct}>Add product</button>
              </div>
            </div>
            <div>
              <h2 style={{ fontSize: "16px", fontWeight: 500, marginBottom: "16px", color: "var(--color-text-primary)" }}>Manage products ({products.length})</h2>
              {products.length === 0 && <p style={{ color: "var(--color-text-secondary)", fontSize: "14px" }}>No products yet.</p>}
              {products.map(p => (
                <div key={p.id} style={s.adminProductRow}>
                  <img src={p.image} alt={p.name} style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "var(--border-radius-md)" }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 500, fontSize: "14px", margin: 0, color: "var(--color-text-primary)" }}>{p.name}</p>
                    <p style={{ fontSize: "13px", color: "#1D9E75", margin: 0 }}>${p.price.toFixed(2)}</p>
                  </div>
                  <button style={s.btnDanger} onClick={() => handleDeleteProduct(p.id)}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {adminTab === "admins" && isSuperAdmin && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            <div>
              <h2 style={{ fontSize: "16px", fontWeight: 500, marginBottom: "16px", color: "var(--color-text-primary)" }}>Add new admin</h2>
              <div style={s.formCard}>
                {adminEmailError && <p style={s.error}>{adminEmailError}</p>}
                <label style={s.label}>Email address</label>
                <input style={s.input} type="email" value={newAdminEmail} onChange={e => setNewAdminEmail(e.target.value)} placeholder="friend@email.com" onKeyDown={e => e.key === "Enter" && handleAddAdmin()} />
                <button style={s.btnPrimary} onClick={handleAddAdmin}>Add admin</button>
                <p style={{ fontSize: "12px", color: "var(--color-text-tertiary)", marginTop: "12px" }}>Added admins can manage products but cannot add or remove other admins.</p>
              </div>
            </div>
            <div>
              <h2 style={{ fontSize: "16px", fontWeight: 500, marginBottom: "16px", color: "var(--color-text-primary)" }}>Current admins ({adminEmails.length})</h2>
              {adminEmails.map(email => (
                <div key={email} style={s.adminEmailRow}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: email === SUPERADMIN_EMAIL ? "#FAEEDA" : "var(--color-background-info)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 500, color: email === SUPERADMIN_EMAIL ? "#633806" : "var(--color-text-info)", flexShrink: 0 }}>
                    {email[0].toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: "14px", color: "var(--color-text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{email}</p>
                    <p style={{ margin: 0, fontSize: "12px", color: "var(--color-text-secondary)" }}>{email === SUPERADMIN_EMAIL ? "Super admin · cannot be removed" : "Admin"}</p>
                  </div>
                  {email !== SUPERADMIN_EMAIL && (
                    <button style={s.btnDanger} onClick={() => handleRemoveAdmin(email)}>Remove</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (page === "cart") return (
    <div style={s.app}>
      <nav style={s.nav}>
        <span style={s.navBrand}>MyShop</span>
        <button style={s.navBtn(false)} onClick={() => setPage("shop")}>Shop</button>
        {isAdmin && <button style={s.navBtn(true)} onClick={() => setPage("admin")}>Admin</button>}
        {!isAdmin && <button style={s.navBtn(false)} onClick={() => setPage("login")}>Admin login</button>}
      </nav>
      <div style={s.page}>
        <h1 style={s.h1}>Your cart {cartCount > 0 && `(${cartCount} items)`}</h1>
        {checkoutDone ? (
          <div style={{ ...s.formCard, textAlign: "center", padding: "40px 24px" }}>
            <div style={{ fontSize: "40px", marginBottom: "16px" }}>✓</div>
            <h2 style={{ fontSize: "18px", fontWeight: 500, marginBottom: "8px", color: "var(--color-text-primary)" }}>Order placed!</h2>
            <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", marginBottom: "20px" }}>Thanks for your order. Payment processing coming soon.</p>
            <button style={{ ...s.btnPrimary, width: "auto", padding: "8px 24px" }} onClick={() => { setCart([]); setCheckoutDone(false); setPage("shop"); }}>Back to shop</button>
          </div>
        ) : cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: "16px" }}>Your cart is empty.</p>
            <button style={{ ...s.btnPrimary, width: "auto", padding: "8px 24px" }} onClick={() => setPage("shop")}>Browse products</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "24px" }}>
            <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "0 16px" }}>
              {cart.map(item => (
                <div key={item.id} style={s.cartRow}>
                  <img src={item.image} alt={item.name} style={s.cartImg} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 500, fontSize: "14px", margin: "0 0 4px", color: "var(--color-text-primary)" }}>{item.name}</p>
                    <p style={{ fontSize: "13px", color: "#1D9E75", margin: 0 }}>${item.price.toFixed(2)} each</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button style={s.qtyBtn} onClick={() => decreaseQty(item.id)}>−</button>
                    <span style={{ fontSize: "14px", fontWeight: 500, minWidth: "20px", textAlign: "center", color: "var(--color-text-primary)" }}>{item.qty}</span>
                    <button style={s.qtyBtn} onClick={() => addToCart(item)}>+</button>
                  </div>
                  <p style={{ fontWeight: 500, fontSize: "14px", minWidth: "60px", textAlign: "right", color: "var(--color-text-primary)" }}>${(item.price * item.qty).toFixed(2)}</p>
                  <button style={s.btnDanger} onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              ))}
            </div>
            <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "20px", alignSelf: "start" }}>
              <h2 style={{ fontSize: "16px", fontWeight: 500, marginBottom: "16px", color: "var(--color-text-primary)" }}>Order summary</h2>
              {cart.map(i => (
                <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "8px" }}>
                  <span style={{ color: "var(--color-text-secondary)" }}>{i.name} × {i.qty}</span>
                  <span style={{ color: "var(--color-text-primary)" }}>${(i.price * i.qty).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ borderTop: "0.5px solid var(--color-border-tertiary)", marginTop: "12px", paddingTop: "12px", display: "flex", justifyContent: "space-between", fontWeight: 500, fontSize: "15px" }}>
                <span style={{ color: "var(--color-text-primary)" }}>Total</span>
                <span style={{ color: "#1D9E75" }}>${cartTotal.toFixed(2)}</span>
              </div>
              <button style={{ ...s.btnPrimary, marginTop: "16px" }} onClick={() => setCheckoutDone(true)}>Checkout (demo)</button>
              <p style={{ fontSize: "11px", color: "var(--color-text-tertiary)", textAlign: "center", marginTop: "8px" }}>Payment integration coming soon</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div style={s.app}>
      <nav style={s.nav}>
        <span style={s.navBrand}>MyShop</span>
        <button style={s.navBtn(true)} onClick={() => setPage("shop")}>Shop</button>
        {isAdmin && <button style={s.navBtn(false)} onClick={() => setPage("admin")}>Admin panel</button>}
        {!isAdmin && <button style={s.navBtn(false)} onClick={() => setPage("login")}>Admin login</button>}
        <button style={s.navBtn(false)} onClick={() => setPage("cart")}>
          Cart {cartCount > 0 && <span style={s.cartBadge}>{cartCount}</span>}
        </button>
        {isAdmin && <button style={{ ...s.navBtn(false), color: "#E24B4A" }} onClick={handleLogout}>Log out</button>}
      </nav>
      <div style={s.page}>
        <h1 style={s.h1}>Products</h1>
        {products.length === 0 ? (
          <p style={{ color: "var(--color-text-secondary)" }}>No products available. {isAdmin ? "Add some from the admin panel!" : ""}</p>
        ) : (
          <div style={s.grid}>
            {products.map(p => (
              <div key={p.id} style={s.card}>
                <img src={p.image} alt={p.name} style={s.cardImg} />
                <div style={s.cardBody}>
                  <p style={s.cardName}>{p.name}</p>
                  <p style={s.cardDesc}>{p.description}</p>
                  <p style={s.cardPrice}>${p.price.toFixed(2)}</p>
                  <button style={s.btnPrimary} onClick={() => addToCart(p)}>Add to cart</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
