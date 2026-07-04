import React, { useState } from "react";
import {
  Home, Package, Users, ShoppingBag, Truck, DollarSign, Star, CheckCircle2,
  XCircle, Clock, MapPin, Bell, Search, Plus, Pencil, Trash2, TrendingUp,
  ShieldCheck, AlertTriangle, Menu, X, IndianRupee, BadgeCheck, Navigation,
  FileText, Percent, Tag, MessageSquareWarning, ChevronRight, Award
} from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip
} from "recharts";

/* ---------------------------------------------------------
   BABINA CONNECT — Admin / Seller / Delivery Partner panels
   Design tokens
     bg:      #FFF9F2  (warm rice-paper white)
     card:    #FFFFFF
     orange:  #FF7A30  (brand / primary actions)
     orange-d:#E05F17
     green:   #1F7A4D  (trust / verified / army)
     green-l: #E7F5EC
     ink:     #2B2118
     slate:   #85796B
     border:  #F0E1CE
     amber:   #F0A93D  (pending)
     red:     #D64545  (reject/alert)
   Fonts: Baloo 2 (display, rounded — matches the "friendly neighbourhood
   app" brief), Inter (body/data), JetBrains Mono (order IDs, amounts)
   Signature element: the "Seva Ribbon" — a diagonal green-gold ribbon that
   marks any order/user tied to Army households, echoed by a pill-shaped
   sliding active-indicator in every sidebar.
--------------------------------------------------------- */

const C = {
  bg: "#FFF9F2", card: "#FFFFFF", orange: "#FF7A30", orangeD: "#E05F17",
  green: "#1F7A4D", greenL: "#E7F5EC", ink: "#2B2118", slate: "#8A7D6E",
  border: "#F0E1CE", amber: "#F0A93D", amberL: "#FDF1DD", red: "#D64545",
  redL: "#FBEAEA",
};

const FontImport = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap');
    .font-display{font-family:'Baloo 2',sans-serif;}
    .font-body{font-family:'Inter',sans-serif;}
    .font-mono{font-family:'JetBrains Mono',monospace;}
  `}</style>
);

/* ---------------- Mock data ---------------- */
const mockOrders = [
  { id: "BC-10231", customer: "Rakesh Yadav", service: "Food", amount: 420, status: "On the way", army: false, time: "12 min ago" },
  { id: "BC-10230", customer: "Capt. Ramesh Singh", service: "Medicine", amount: 260, status: "Preparing", army: true, time: "18 min ago" },
  { id: "BC-10229", customer: "Sunita Devi", service: "Grocery", amount: 890, status: "Delivered", army: false, time: "1 hr ago" },
  { id: "BC-10228", customer: "Amit Kirar", service: "Cab", amount: 150, status: "Pending", army: false, time: "2 hr ago" },
  { id: "BC-10227", customer: "Hav. Vinod Tiwari", service: "Gifts", amount: 999, status: "Delivered", army: true, time: "3 hr ago" },
];

const mockSellers = [
  { name: "Shree Balaji Bhojnalay", category: "Food", pan: "AAAPZ1234C", gst: "09AAAPZ1234C1Z5", status: "Pending" },
  { name: "Jhansi Medico (Babina)", category: "Medicine", pan: "BBAPZ5678D", gst: "—", status: "Verified" },
  { name: "Sharma Kirana Store", category: "Grocery", pan: "CCAPZ9988E", gst: "09CCAPZ9988E1Z2", status: "Verified" },
  { name: "Cantt Gift Gallery", category: "Gifts", pan: "DDAPZ4432F", gst: "—", status: "Pending" },
];

const revenueData = [
  { day: "Mon", revenue: 18500 }, { day: "Tue", revenue: 21200 }, { day: "Wed", revenue: 19800 },
  { day: "Thu", revenue: 24300 }, { day: "Fri", revenue: 27600 }, { day: "Sat", revenue: 33200 }, { day: "Sun", revenue: 29800 },
];

const sellerSales = [
  { day: "Mon", sales: 3200 }, { day: "Tue", sales: 4100 }, { day: "Wed", sales: 3800 },
  { day: "Thu", sales: 4600 }, { day: "Fri", sales: 5200 }, { day: "Sat", sales: 6100 }, { day: "Sun", sales: 5400 },
];

const mockProducts = [
  { id: 1, name: "Paneer Butter Masala", price: 180, stock: 24, live: true },
  { id: 2, name: "Veg Biryani (Half)", price: 140, stock: 12, live: true },
  { id: 3, name: "Masala Papad", price: 40, stock: 0, live: false },
  { id: 4, name: "Cold Coffee", price: 90, stock: 30, live: true },
];

const mockReviews = [
  { user: "Priya S.", text: "Bahut fast delivery mili, khana bhi garam tha!", rating: 5, flagged: false },
  { user: "Manoj K.", text: "Order galat aaya, refund abhi tak nahi mila.", rating: 2, flagged: true },
  { user: "Neha T.", text: "Cab driver bahut polite tha, dhanyavaad Babina Connect!", rating: 5, flagged: false },
];

const availableDeliveries = [
  { id: "BC-10233", pickup: "Sharma Kirana Store", drop: "Cantt Road, Sector 3", fare: 45, distance: "2.1 km", army: true },
  { id: "BC-10234", pickup: "Shree Balaji Bhojnalay", drop: "Civil Lines, Babina", fare: 38, distance: "1.4 km", army: false },
];

/* ---------------- Small reusable pieces ---------------- */

function Pill({ status }) {
  const map = {
    Verified: { bg: C.greenL, fg: C.green, icon: BadgeCheck },
    Pending: { bg: C.amberL, fg: C.amber, icon: Clock },
    Delivered: { bg: C.greenL, fg: C.green, icon: CheckCircle2 },
    "On the way": { bg: "#FFEEE1", fg: C.orange, icon: Navigation },
    Preparing: { bg: C.amberL, fg: C.amber, icon: Clock },
    Rejected: { bg: C.redL, fg: C.red, icon: XCircle },
  };
  const s = map[status] || map.Pending;
  const Icon = s.icon;
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold font-body"
      style={{ background: s.bg, color: s.fg }}
    >
      <Icon size={13} /> {status}
    </span>
  );
}

function SevaRibbon() {
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold font-body"
      style={{ background: C.green, color: "#fff" }}
      title="Proud to Serve Our Army"
    >
      <Award size={11} /> Seva
    </span>
  );
}

function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div
      className="rounded-2xl p-4 flex-1 min-w-[150px] font-body"
      style={{ background: C.card, border: `1px solid ${C.border}` }}
    >
      <div className="flex items-center justify-between mb-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: accent + "1A" }}
        >
          <Icon size={18} style={{ color: accent }} />
        </div>
      </div>
      <div className="text-2xl font-bold font-mono" style={{ color: C.ink }}>{value}</div>
      <div className="text-xs mt-1" style={{ color: C.slate }}>{label}</div>
      {sub && <div className="text-[11px] mt-1 font-semibold" style={{ color: C.green }}>{sub}</div>}
    </div>
  );
}

function SectionTitle({ children, action }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="font-display font-semibold text-base" style={{ color: C.ink }}>{children}</h3>
      {action}
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl p-4 ${className}`} style={{ background: C.card, border: `1px solid ${C.border}` }}>
      {children}
    </div>
  );
}

function ActionBtn({ children, icon: Icon, tone = "orange", onClick }) {
  const bg = tone === "orange" ? C.orange : tone === "green" ? C.green : tone === "red" ? C.red : "#fff";
  const fg = tone === "ghost" ? C.ink : "#fff";
  const border = tone === "ghost" ? `1px solid ${C.border}` : "none";
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold font-body transition-transform active:scale-95"
      style={{ background: tone === "ghost" ? "#fff" : bg, color: fg, border }}
    >
      {Icon && <Icon size={13} />} {children}
    </button>
  );
}

/* ---------------- Sidebar / Topbar shared shell ---------------- */

function Sidebar({ items, active, setActive, roleLabel, roleSub, open, setOpen }) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/30 z-30 md:hidden" onClick={() => setOpen(false)} />
      )}
      <aside
        className={`fixed md:static z-40 top-0 left-0 h-full md:h-auto w-64 md:w-56 shrink-0 p-4 flex flex-col gap-1 transition-transform md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
        style={{ background: C.card, borderRight: `1px solid ${C.border}` }}
      >
        <div className="flex items-center justify-between mb-4 md:mb-6 px-1">
          <div>
            <div className="font-display font-bold text-lg" style={{ color: C.orange }}>Babina Connect</div>
            <div className="text-[11px] font-body" style={{ color: C.slate }}>{roleLabel}</div>
          </div>
          <button className="md:hidden" onClick={() => setOpen(false)}><X size={20} /></button>
        </div>
        {roleSub && (
          <div className="mb-3 px-2 py-2 rounded-xl text-[11px] font-body font-medium" style={{ background: C.greenL, color: C.green }}>
            {roleSub}
          </div>
        )}
        {items.map((it) => {
          const Icon = it.icon;
          const isActive = active === it.key;
          return (
            <button
              key={it.key}
              onClick={() => { setActive(it.key); setOpen(false); }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium text-left transition-colors"
              style={{
                background: isActive ? C.orange : "transparent",
                color: isActive ? "#fff" : C.ink,
              }}
            >
              <Icon size={17} />
              {it.label}
            </button>
          );
        })}
      </aside>
    </>
  );
}

function Topbar({ title, setOpen, roleColor }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-2">
        <button className="md:hidden" onClick={() => setOpen(true)}><Menu size={22} /></button>
        <div>
          <h1 className="font-display font-bold text-xl" style={{ color: C.ink }}>{title}</h1>
          <div className="flex items-center gap-1 text-xs font-body" style={{ color: C.slate }}>
            <MapPin size={12} /> Babina, Uttar Pradesh — 284401
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full flex items-center justify-center relative" style={{ background: C.bg }}>
          <Bell size={17} style={{ color: C.ink }} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: C.orange }} />
        </button>
        <div className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm text-white" style={{ background: roleColor }}>
          BC
        </div>
      </div>
    </div>
  );
}

/* ================= ADMIN PANEL ================= */

function AdminPanel() {
  const [tab, setTab] = useState("overview");
  const [open, setOpen] = useState(false);
  const [sellers, setSellers] = useState(mockSellers);
  const [reviews, setReviews] = useState(mockReviews);
  const [coupons, setCoupons] = useState([{ code: "BABINA50", off: "₹50 off above ₹300", active: true }]);
  const [commission, setCommission] = useState({ Food: 15, Grocery: 10, Medicine: 8, Gifts: 12, Cab: 18, Bike: 15 });

  const items = [
    { key: "overview", label: "Overview", icon: Home },
    { key: "orders", label: "Orders", icon: ShoppingBag },
    { key: "sellers", label: "Seller Verification", icon: ShieldCheck },
    { key: "commission", label: "Commission & Offers", icon: Percent },
    { key: "reviews", label: "Reviews", icon: MessageSquareWarning },
  ];

  const verifySeller = (i, status) =>
    setSellers((s) => s.map((x, idx) => (idx === i ? { ...x, status } : x)));
  const toggleFlag = (i) =>
    setReviews((r) => r.map((x, idx) => (idx === i ? { ...x, flagged: !x.flagged } : x)));
  const removeReview = (i) => setReviews((r) => r.filter((_, idx) => idx !== i));

  return (
    <div className="flex min-h-[600px] font-body" style={{ background: C.bg }}>
      <Sidebar items={items} active={tab} setActive={setTab} roleLabel="Admin Panel" open={open} setOpen={setOpen} />
      <div className="flex-1 p-4 md:p-6 overflow-x-hidden">
        <Topbar title={items.find((i) => i.key === tab).label} setOpen={setOpen} roleColor={C.orange} />

        {tab === "overview" && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              <StatCard icon={Users} label="Total Users" value="8,214" sub="+142 this week" accent={C.orange} />
              <StatCard icon={ShoppingBag} label="Active Orders" value="37" accent={C.green} />
              <StatCard icon={IndianRupee} label="Today's Revenue" value="₹29,800" sub="+9.2%" accent={C.orange} />
              <StatCard icon={ShieldCheck} label="Pending Approvals" value={sellers.filter(s=>s.status==="Pending").length} accent={C.amber} />
            </div>
            <Card>
              <SectionTitle>Weekly Revenue</SectionTitle>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={revenueData}>
                  <CartesianGrid stroke={C.border} vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}` }} />
                  <Line type="monotone" dataKey="revenue" stroke={C.orange} strokeWidth={3} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
            <Card>
              <SectionTitle>Recent Orders</SectionTitle>
              <div className="flex flex-col gap-2">
                {mockOrders.slice(0, 4).map((o) => (
                  <div key={o.id} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: C.border }}>
                    <div>
                      <div className="text-sm font-semibold flex items-center gap-2">{o.id} {o.army && <SevaRibbon />}</div>
                      <div className="text-xs" style={{ color: C.slate }}>{o.customer} · {o.service}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm font-semibold">₹{o.amount}</div>
                      <Pill status={o.status} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === "orders" && (
          <Card>
            <SectionTitle>All Orders</SectionTitle>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left" style={{ color: C.slate }}>
                    <th className="py-2 font-medium">Order ID</th>
                    <th className="font-medium">Customer</th>
                    <th className="font-medium">Service</th>
                    <th className="font-medium">Amount</th>
                    <th className="font-medium">Status</th>
                    <th className="font-medium">When</th>
                  </tr>
                </thead>
                <tbody>
                  {mockOrders.map((o) => (
                    <tr key={o.id} className="border-t" style={{ borderColor: C.border }}>
                      <td className="py-2.5 font-mono">{o.id}</td>
                      <td className="flex items-center gap-2 py-2.5">{o.customer} {o.army && <SevaRibbon />}</td>
                      <td>{o.service}</td>
                      <td className="font-mono">₹{o.amount}</td>
                      <td><Pill status={o.status} /></td>
                      <td style={{ color: C.slate }}>{o.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {tab === "sellers" && (
          <Card>
            <SectionTitle>Seller Verification Queue</SectionTitle>
            <div className="flex flex-col gap-3">
              {sellers.map((s, i) => (
                <div key={s.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl" style={{ background: C.bg }}>
                  <div>
                    <div className="font-semibold text-sm">{s.name}</div>
                    <div className="text-xs" style={{ color: C.slate }}>{s.category} · PAN {s.pan} · GST {s.gst}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill status={s.status} />
                    {s.status === "Pending" && (
                      <>
                        <ActionBtn icon={CheckCircle2} tone="green" onClick={() => verifySeller(i, "Verified")}>Approve</ActionBtn>
                        <ActionBtn icon={XCircle} tone="red" onClick={() => verifySeller(i, "Rejected")}>Reject</ActionBtn>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {tab === "commission" && (
          <div className="flex flex-col gap-5">
            <Card>
              <SectionTitle>Commission Rates by Category</SectionTitle>
              <div className="flex flex-col gap-4">
                {Object.entries(commission).map(([cat, val]) => (
                  <div key={cat}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{cat}</span>
                      <span className="font-mono font-semibold" style={{ color: C.orange }}>{val}%</span>
                    </div>
                    <input
                      type="range" min="0" max="30" value={val}
                      onChange={(e) => setCommission((c) => ({ ...c, [cat]: Number(e.target.value) }))}
                      className="w-full accent-orange-500"
                    />
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <SectionTitle action={<ActionBtn icon={Plus} onClick={() => setCoupons(c => [...c, {code:"NEWCODE"+c.length, off:"₹20 off", active:true}])}>New Coupon</ActionBtn>}>
                Offers & Coupons
              </SectionTitle>
              <div className="flex flex-col gap-2">
                {coupons.map((cp, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl" style={{ background: C.bg }}>
                    <div className="flex items-center gap-2">
                      <Tag size={15} style={{ color: C.orange }} />
                      <div>
                        <div className="font-mono font-semibold text-sm">{cp.code}</div>
                        <div className="text-xs" style={{ color: C.slate }}>{cp.off}</div>
                      </div>
                    </div>
                    <button onClick={() => setCoupons(c => c.map((x,idx)=>idx===i?{...x,active:!x.active}:x))}>
                      <Pill status={cp.active ? "Verified" : "Rejected"} />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === "reviews" && (
          <Card>
            <SectionTitle>Reviews Moderation</SectionTitle>
            <div className="flex flex-col gap-3">
              {reviews.map((r, i) => (
                <div key={i} className="p-3 rounded-xl" style={{ background: r.flagged ? C.redL : C.bg }}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-semibold text-sm">{r.user}</div>
                    <div className="flex text-xs" style={{ color: C.amber }}>{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</div>
                  </div>
                  <div className="text-sm mb-2" style={{ color: C.ink }}>{r.text}</div>
                  <div className="flex gap-2">
                    <ActionBtn tone="ghost" icon={AlertTriangle} onClick={() => toggleFlag(i)}>{r.flagged ? "Unflag" : "Flag"}</ActionBtn>
                    <ActionBtn tone="red" icon={Trash2} onClick={() => removeReview(i)}>Remove</ActionBtn>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

/* ================= SELLER PANEL ================= */

function SellerPanel() {
  const [tab, setTab] = useState("overview");
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState(mockProducts);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");

  const items = [
    { key: "overview", label: "Overview", icon: Home },
    { key: "products", label: "Products", icon: Package },
    { key: "orders", label: "Orders", icon: ShoppingBag },
    { key: "inventory", label: "Inventory", icon: FileText },
  ];

  const toggleLive = (id) => setProducts(p => p.map(x => x.id === id ? { ...x, live: !x.live } : x));
  const removeProduct = (id) => setProducts(p => p.filter(x => x.id !== id));
  const addProduct = () => {
    if (!newName || !newPrice) return;
    setProducts(p => [...p, { id: Date.now(), name: newName, price: Number(newPrice), stock: 10, live: true }]);
    setNewName(""); setNewPrice(""); setShowAdd(false);
  };

  return (
    <div className="flex min-h-[600px] font-body" style={{ background: C.bg }}>
      <Sidebar items={items} active={tab} setActive={setTab} roleLabel="Seller Panel" roleSub="Shree Balaji Bhojnalay · Verified" open={open} setOpen={setOpen} />
      <div className="flex-1 p-4 md:p-6">
        <Topbar title={items.find(i => i.key === tab).label} setOpen={setOpen} roleColor={C.green} />

        {tab === "overview" && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              <StatCard icon={IndianRupee} label="Today's Sales" value="₹5,400" sub="+18%" accent={C.green} />
              <StatCard icon={Clock} label="Orders Pending" value="4" accent={C.amber} />
              <StatCard icon={Package} label="Products Live" value={products.filter(p=>p.live).length} accent={C.orange} />
              <StatCard icon={Star} label="Rating" value="4.6" accent={C.green} />
            </div>
            <Card>
              <SectionTitle>7-Day Sales</SectionTitle>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={sellerSales}>
                  <CartesianGrid stroke={C.border} vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}` }} />
                  <Bar dataKey="sales" fill={C.green} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        )}

        {tab === "products" && (
          <Card>
            <SectionTitle action={<ActionBtn icon={Plus} onClick={() => setShowAdd(s => !s)}>Add Product</ActionBtn>}>
              Products
            </SectionTitle>
            {showAdd && (
              <div className="flex flex-col sm:flex-row gap-2 mb-4 p-3 rounded-xl" style={{ background: C.bg }}>
                <input placeholder="Product name" value={newName} onChange={e => setNewName(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg text-sm border" style={{ borderColor: C.border }} />
                <input placeholder="Price ₹" value={newPrice} onChange={e => setNewPrice(e.target.value)}
                  className="w-full sm:w-24 px-3 py-2 rounded-lg text-sm border" style={{ borderColor: C.border }} />
                <ActionBtn tone="green" icon={CheckCircle2} onClick={addProduct}>Save</ActionBtn>
              </div>
            )}
            <div className="flex flex-col gap-2">
              {products.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: C.bg }}>
                  <div>
                    <div className="font-semibold text-sm">{p.name}</div>
                    <div className="text-xs font-mono" style={{ color: C.slate }}>₹{p.price} · Stock: {p.stock}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleLive(p.id)}>
                      <Pill status={p.live ? "Verified" : "Rejected"} />
                    </button>
                    <button onClick={() => removeProduct(p.id)} className="p-1.5 rounded-lg" style={{ background: C.redL }}>
                      <Trash2 size={14} style={{ color: C.red }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {tab === "orders" && (
          <Card>
            <SectionTitle>Incoming Orders</SectionTitle>
            <div className="flex flex-col gap-3">
              {mockOrders.filter(o => o.service === "Food" || true).slice(0, 3).map((o) => (
                <div key={o.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl" style={{ background: C.bg }}>
                  <div>
                    <div className="font-semibold text-sm flex items-center gap-2">{o.id} {o.army && <SevaRibbon />}</div>
                    <div className="text-xs" style={{ color: C.slate }}>{o.customer} · ₹{o.amount}</div>
                  </div>
                  <div className="flex gap-2">
                    <ActionBtn tone="green" icon={CheckCircle2}>Accept</ActionBtn>
                    <ActionBtn tone="red" icon={XCircle}>Reject</ActionBtn>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {tab === "inventory" && (
          <Card>
            <SectionTitle>Inventory Levels</SectionTitle>
            <div className="flex flex-col gap-2">
              {products.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: p.stock === 0 ? C.redL : C.bg }}>
                  <div className="font-medium text-sm">{p.name}</div>
                  <div className="flex items-center gap-2">
                    {p.stock === 0 && <AlertTriangle size={14} style={{ color: C.red }} />}
                    <span className="font-mono text-sm font-semibold" style={{ color: p.stock === 0 ? C.red : C.ink }}>
                      {p.stock === 0 ? "Out of stock" : `${p.stock} units`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

/* ================= DELIVERY PARTNER PANEL ================= */

function DeliveryPanel() {
  const [tab, setTab] = useState("overview");
  const [open, setOpen] = useState(false);
  const [available, setAvailable] = useState(availableDeliveries);
  const [myDeliveries, setMyDeliveries] = useState([
    { id: "BC-10225", drop: "Sadar Bazaar, Babina", status: "On the way", army: false },
  ]);

  const items = [
    { key: "overview", label: "Overview", icon: Home },
    { key: "available", label: "Available Orders", icon: ShoppingBag },
    { key: "mine", label: "My Deliveries", icon: Truck },
    { key: "profile", label: "Profile & Verification", icon: ShieldCheck },
  ];

  const acceptOrder = (i) => {
    const o = available[i];
    setMyDeliveries(d => [...d, { id: o.id, drop: o.drop, status: "Picked Up", army: o.army }]);
    setAvailable(a => a.filter((_, idx) => idx !== i));
  };
  const rejectOrder = (i) => setAvailable(a => a.filter((_, idx) => idx !== i));
  const advanceStatus = (i) => {
    const seq = ["Picked Up", "On the way", "Delivered"];
    setMyDeliveries(d => d.map((x, idx) => {
      if (idx !== i) return x;
      const next = seq[Math.min(seq.indexOf(x.status) + 1, seq.length - 1)];
      return { ...x, status: next };
    }));
  };

  return (
    <div className="flex min-h-[600px] font-body" style={{ background: C.bg }}>
      <Sidebar items={items} active={tab} setActive={setTab} roleLabel="Delivery Partner" roleSub="Manoj Ahirwar · Bike ID BC-D-0417" open={open} setOpen={setOpen} />
      <div className="flex-1 p-4 md:p-6">
        <Topbar title={items.find(i => i.key === tab).label} setOpen={setOpen} roleColor={C.orange} />

        {tab === "overview" && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              <StatCard icon={IndianRupee} label="Today's Earnings" value="₹680" sub="9 deliveries" accent={C.green} />
              <StatCard icon={TrendingUp} label="This Week" value="₹4,120" accent={C.orange} />
              <StatCard icon={Star} label="Rating" value="4.8" accent={C.green} />
              <StatCard icon={CheckCircle2} label="Acceptance Rate" value="92%" accent={C.orange} />
            </div>
            <Card>
              <SectionTitle>Active Delivery</SectionTitle>
              {myDeliveries.filter(d => d.status !== "Delivered").length === 0 ? (
                <div className="text-sm text-center py-6" style={{ color: C.slate }}>No active delivery — check Available Orders.</div>
              ) : myDeliveries.filter(d => d.status !== "Delivered").map((d, i) => (
                <div key={d.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: C.bg }}>
                  <div>
                    <div className="font-semibold text-sm flex items-center gap-2">{d.id} {d.army && <SevaRibbon />}</div>
                    <div className="text-xs flex items-center gap-1" style={{ color: C.slate }}><MapPin size={11} /> {d.drop}</div>
                  </div>
                  <Pill status={d.status} />
                </div>
              ))}
            </Card>
          </div>
        )}

        {tab === "available" && (
          <Card>
            <SectionTitle>Available Orders Nearby</SectionTitle>
            <div className="flex flex-col gap-3">
              {available.length === 0 && <div className="text-sm py-4 text-center" style={{ color: C.slate }}>No orders right now — new requests will appear here.</div>}
              {available.map((o, i) => (
                <div key={o.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl" style={{ background: C.bg }}>
                  <div>
                    <div className="font-semibold text-sm flex items-center gap-2">{o.id} {o.army && <SevaRibbon />}</div>
                    <div className="text-xs" style={{ color: C.slate }}>{o.pickup} → {o.drop} · {o.distance}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-sm" style={{ color: C.green }}>₹{o.fare}</span>
                    <ActionBtn tone="green" icon={CheckCircle2} onClick={() => acceptOrder(i)}>Accept</ActionBtn>
                    <ActionBtn tone="red" icon={XCircle} onClick={() => rejectOrder(i)}>Reject</ActionBtn>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {tab === "mine" && (
          <Card>
            <SectionTitle>My Deliveries</SectionTitle>
            <div className="flex flex-col gap-3">
              {myDeliveries.map((d, i) => (
                <div key={d.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl" style={{ background: C.bg }}>
                  <div>
                    <div className="font-semibold text-sm flex items-center gap-2">{d.id} {d.army && <SevaRibbon />}</div>
                    <div className="text-xs flex items-center gap-1" style={{ color: C.slate }}><MapPin size={11} /> {d.drop}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill status={d.status} />
                    {d.status !== "Delivered" && (
                      <ActionBtn tone="orange" icon={ChevronRight} onClick={() => advanceStatus(i)}>
                        {d.status === "Picked Up" ? "Start Trip" : "Mark Delivered"}
                      </ActionBtn>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {tab === "profile" && (
          <div className="flex flex-col gap-5">
            <Card>
              <SectionTitle>Verification Status</SectionTitle>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Aadhaar Card", done: true },
                  { label: "Driving Licence", done: true },
                  { label: "Vehicle RC", done: true },
                  { label: "Bank Account", done: false },
                ].map((doc) => (
                  <div key={doc.label} className="flex items-center justify-between p-3 rounded-xl" style={{ background: C.bg }}>
                    <span className="text-sm font-medium">{doc.label}</span>
                    <Pill status={doc.done ? "Verified" : "Pending"} />
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <SectionTitle>Army Priority Deliveries</SectionTitle>
              <p className="text-sm mb-3" style={{ color: C.ink }}>
                Orders marked with the <SevaRibbon /> tag come from Army households in Babina Cantonment and are prioritised for faster dispatch. Completing them boosts your Seva Score and unlocks priority order access.
              </p>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= ROOT: role switcher ================= */

export default function BabinaConnectDashboards() {
  const [role, setRole] = useState("admin");
  const roles = [
    { key: "admin", label: "Admin", icon: ShieldCheck, color: C.orange },
    { key: "seller", label: "Seller", icon: ShoppingBag, color: C.green },
    { key: "delivery", label: "Delivery Partner", icon: Truck, color: C.orange },
  ];
  return (
    <div className="min-h-screen font-body" style={{ background: C.bg }}>
      <FontImport />
      <div className="flex items-center gap-2 p-3 border-b overflow-x-auto" style={{ borderColor: C.border, background: C.card }}>
        {roles.map((r) => {
          const Icon = r.icon;
          const active = role === r.key;
          return (
            <button
              key={r.key}
              onClick={() => setRole(r.key)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold font-body whitespace-nowrap transition-colors"
              style={{ background: active ? r.color : "transparent", color: active ? "#fff" : C.ink, border: active ? "none" : `1px solid ${C.border}` }}
            >
              <Icon size={14} /> {r.label}
            </button>
          );
        })}
      </div>
      {role === "admin" && <AdminPanel />}
      {role === "seller" && <SellerPanel />}
      {role === "delivery" && <DeliveryPanel />}
    </div>
  );
}
