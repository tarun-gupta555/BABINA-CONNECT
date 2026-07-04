import React, { useState } from "react";
import {
  MapPin, Search, ShoppingCart, ChevronLeft, Plus, Minus, Star, Clock,
  UtensilsCrossed, Pill, ShoppingBasket, Gift, Car, Bike, ChevronRight,
  Phone, LogOut, User, CheckCircle2, Package, Truck, Home as HomeIcon,
  Award, IndianRupee, Wallet, Banknote, FileUp, X, ChevronDown
} from "lucide-react";

/* ---------------------------------------------------------
   BABINA CONNECT — Customer app (Home / Services / Cart / Checkout / Tracking)
   Same token system as the dashboards, for visual continuity:
     bg #FFF9F2  card #FFFFFF  orange #FF7A30  green #1F7A4D
     ink #2B2118  slate #8A7D6E  border #F0E1CE  amber #F0A93D  red #D64545
   Fonts: Baloo 2 (display) / Inter (body) / JetBrains Mono (amounts, IDs)
--------------------------------------------------------- */

const C = {
  bg: "#FFF9F2", card: "#FFFFFF", orange: "#FF7A30", orangeD: "#E05F17",
  green: "#1F7A4D", greenL: "#E7F5EC", ink: "#2B2118", slate: "#8A7D6E",
  border: "#F0E1CE", amber: "#F0A93D", amberL: "#FDF1DD", red: "#D64545", redL: "#FBEAEA",
};

const FontImport = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap');
    .font-display{font-family:'Baloo 2',sans-serif;} .font-body{font-family:'Inter',sans-serif;} .font-mono{font-family:'JetBrains Mono',monospace;}
  `}</style>
);

/* ---------------- Mock data ---------------- */
const services = [
  { key: "food", label: "Food", labelHi: "खाना", icon: UtensilsCrossed, color: C.orange },
  { key: "medicine", label: "Medicine", labelHi: "दवाई", icon: Pill, color: C.green },
  { key: "grocery", label: "Grocery", labelHi: "किराना", icon: ShoppingBasket, color: C.orange },
  { key: "gifts", label: "Gifts", labelHi: "गिफ्ट्स", icon: Gift, color: C.green },
  { key: "cab", label: "Cab", labelHi: "कैब", icon: Car, color: C.orange },
  { key: "bike", label: "Bike Ride", labelHi: "बाइक", icon: Bike, color: C.green },
];

const vendorsByService = {
  food: [
    { id: "v1", name: "Shree Balaji Bhojnalay", rating: 4.5, time: "25-30 min", tag: "Pure Veg" },
    { id: "v2", name: "Cantt Chinese Corner", rating: 4.2, time: "30-35 min", tag: "Chinese" },
    { id: "v3", name: "Babina Chai & Nashta", rating: 4.6, time: "15-20 min", tag: "Snacks" },
  ],
  grocery: [
    { id: "v4", name: "Sharma Kirana Store", rating: 4.7, time: "20 min", tag: "Daily Essentials" },
    { id: "v5", name: "Babina Super Bazaar", rating: 4.3, time: "25 min", tag: "Grocery" },
  ],
  medicine: [
    { id: "v6", name: "Jhansi Medico (Babina)", rating: 4.8, time: "20 min", tag: "Verified Pharmacy", verified: true },
    { id: "v7", name: "Cantt Road Pharmacy", rating: 4.4, time: "25 min", tag: "Verified Pharmacy", verified: true },
  ],
  gifts: [
    { id: "v8", name: "Cantt Gift Gallery", rating: 4.5, time: "40 min", tag: "Gifts & Flowers" },
  ],
};

const menuByVendor = {
  v1: [
    { id: "p1", name: "Paneer Butter Masala", price: 180, veg: true },
    { id: "p2", name: "Veg Biryani (Half)", price: 140, veg: true },
    { id: "p3", name: "Tandoori Roti", price: 20, veg: true },
    { id: "p4", name: "Masala Papad", price: 40, veg: true },
  ],
  v2: [
    { id: "p5", name: "Veg Manchurian", price: 150, veg: true },
    { id: "p6", name: "Chicken Fried Rice", price: 190, veg: false },
  ],
  v3: [
    { id: "p7", name: "Aloo Paratha", price: 60, veg: true },
    { id: "p8", name: "Masala Chai", price: 15, veg: true },
  ],
  v4: [
    { id: "p9", name: "Atta 5kg", price: 220, veg: true },
    { id: "p10", name: "Toor Dal 1kg", price: 140, veg: true },
    { id: "p11", name: "Amul Milk 1L", price: 60, veg: true },
  ],
  v5: [
    { id: "p12", name: "Basmati Rice 5kg", price: 380, veg: true },
    { id: "p13", name: "Sunflower Oil 1L", price: 150, veg: true },
  ],
  v6: [
    { id: "p14", name: "Paracetamol Strip", price: 25, veg: true },
    { id: "p15", name: "Prescription Medicine (upload required)", price: 0, veg: true, needsRx: true },
  ],
  v7: [
    { id: "p16", name: "Vitamin C Tablets", price: 90, veg: true },
    { id: "p17", name: "Prescription Medicine (upload required)", price: 0, veg: true, needsRx: true },
  ],
  v8: [
    { id: "p18", name: "Rose Bouquet", price: 349, veg: true },
    { id: "p19", name: "Chocolate Hamper", price: 599, veg: true },
  ],
};

/* ---------------- Small pieces ---------------- */

function ServiceIcon({ svc, active, onClick }) {
  const Icon = svc.icon;
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1.5 shrink-0 font-body">
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform active:scale-95"
        style={{ background: svc.color + "1A", border: active ? `2px solid ${svc.color}` : "2px solid transparent" }}>
        <Icon size={24} style={{ color: svc.color }} />
      </div>
      <span className="text-xs font-semibold" style={{ color: C.ink }}>{svc.label}</span>
      <span className="text-[10px]" style={{ color: C.slate }}>{svc.labelHi}</span>
    </button>
  );
}

function VendorCard({ v, onClick }) {
  return (
    <button onClick={onClick} className="w-full text-left rounded-2xl p-3.5 flex items-center gap-3 font-body transition-transform active:scale-[0.98]"
      style={{ background: C.card, border: `1px solid ${C.border}` }}>
      <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.greenL }}>
        <UtensilsCrossed size={20} style={{ color: C.green }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-sm truncate" style={{ color: C.ink }}>{v.name}</span>
          {v.verified && <CheckCircle2 size={14} style={{ color: C.green }} />}
        </div>
        <div className="text-xs mt-0.5" style={{ color: C.slate }}>{v.tag}</div>
        <div className="flex items-center gap-3 mt-1 text-xs" style={{ color: C.slate }}>
          <span className="flex items-center gap-0.5" style={{ color: C.amber }}><Star size={12} fill={C.amber} /> {v.rating}</span>
          <span className="flex items-center gap-0.5"><Clock size={12} /> {v.time}</span>
        </div>
      </div>
      <ChevronRight size={18} style={{ color: C.slate }} />
    </button>
  );
}

function Stepper({ status }) {
  const steps = ["Placed", "Preparing", "On the way", "Delivered"];
  const idx = steps.indexOf(status);
  return (
    <div className="flex items-center justify-between px-2">
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-body"
              style={{ background: i <= idx ? C.green : C.border, color: i <= idx ? "#fff" : C.slate }}>
              <CheckCircle2 size={16} />
            </div>
            <span className="text-[10px] font-body font-medium text-center" style={{ color: i <= idx ? C.ink : C.slate }}>{s}</span>
          </div>
          {i < steps.length - 1 && <div className="flex-1 h-0.5 mx-1 mb-4" style={{ background: i < idx ? C.green : C.border }} />}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ---------------- Top Nav ---------------- */

function TopNav({ user, onLogout, onLoginClick, cartCount, goCart, goHome }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="sticky top-0 z-20 font-body" style={{ background: C.card, borderBottom: `1px solid ${C.border}` }}>
      <div className="flex items-center justify-between px-4 py-3 gap-3">
        <button onClick={goHome} className="font-display font-bold text-lg shrink-0" style={{ color: C.orange }}>
          Babina Connect
        </button>
        <div className="hidden sm:flex items-center gap-1 text-xs px-2.5 py-1 rounded-full" style={{ background: C.greenL, color: C.green }}>
          <MapPin size={13} /> Babina, UP — 284401
        </div>
        <div className="flex items-center gap-3 ml-auto">
          <button onClick={goCart} className="relative w-9 h-9 rounded-full flex items-center justify-center" style={{ background: C.bg }}>
            <ShoppingCart size={17} style={{ color: C.ink }} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] flex items-center justify-center text-white font-bold"
                style={{ background: C.orange }}>{cartCount}</span>
            )}
          </button>
          {user ? (
            <div className="relative">
              <button onClick={() => setMenuOpen(m => !m)} className="flex items-center gap-1.5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-xs text-white" style={{ background: C.green }}>
                  {user.name.split(" ").map(n => n[0]).slice(0,2).join("")}
                </div>
                <ChevronDown size={14} style={{ color: C.slate }} />
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-11 w-44 rounded-xl shadow-lg py-1.5 z-30" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                  <div className="px-3 py-2 text-sm font-semibold" style={{ color: C.ink }}>{user.name}</div>
                  <div className="px-3 pb-2 text-xs" style={{ color: C.slate }}>{user.phone}</div>
                  <button onClick={() => { setMenuOpen(false); onLogout(); }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-left" style={{ color: C.red }}>
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={onLoginClick} className="px-3.5 py-1.5 rounded-full text-sm font-semibold text-white" style={{ background: C.orange }}>
              Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Login screen ---------------- */

function LoginScreen({ onLogin, onBack }) {
  const [stage, setStage] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  return (
    <div className="max-w-sm mx-auto p-6 font-body">
      <button onClick={onBack} className="flex items-center gap-1 text-sm mb-6" style={{ color: C.slate }}>
        <ChevronLeft size={16} /> Back
      </button>
      <div className="font-display font-bold text-2xl mb-1" style={{ color: C.ink }}>Welcome to Babina Connect</div>
      <div className="text-sm mb-6" style={{ color: C.slate }}>Har Zarurat, Ek App Par!</div>

      {stage === "phone" ? (
        <>
          <label className="text-xs font-semibold mb-1.5 block" style={{ color: C.slate }}>Mobile Number</label>
          <div className="flex items-center gap-2 rounded-xl px-3 py-2.5 mb-4" style={{ border: `1px solid ${C.border}` }}>
            <Phone size={16} style={{ color: C.slate }} />
            <input value={phone} onChange={e => setPhone(e.target.value)} maxLength={10} placeholder="98765 43210"
              className="flex-1 outline-none text-sm font-mono" />
          </div>
          <button disabled={phone.length < 10} onClick={() => setStage("otp")}
            className="w-full py-3 rounded-xl font-semibold text-white disabled:opacity-40"
            style={{ background: C.orange }}>
            Send OTP
          </button>
        </>
      ) : (
        <>
          <label className="text-xs font-semibold mb-1.5 block" style={{ color: C.slate }}>Enter OTP sent to {phone}</label>
          <input value={otp} onChange={e => setOtp(e.target.value)} maxLength={4} placeholder="••••"
            className="w-full text-center tracking-[0.5em] text-xl rounded-xl px-3 py-3 mb-4 font-mono outline-none"
            style={{ border: `1px solid ${C.border}` }} />
          <button disabled={otp.length < 4} onClick={() => onLogin({ name: "Rakesh Yadav", phone })}
            className="w-full py-3 rounded-xl font-semibold text-white disabled:opacity-40"
            style={{ background: C.green }}>
            Verify & Continue
          </button>
        </>
      )}
      <div className="mt-6 p-3 rounded-xl flex items-center gap-2 text-xs" style={{ background: C.greenL, color: C.green }}>
        <Award size={16} /> Army personnel — mark your profile for priority delivery after login.
      </div>
    </div>
  );
}

/* ---------------- Home ---------------- */

function HomeScreen({ goService }) {
  const [search, setSearch] = useState("");
  return (
    <div className="pb-6">
      <div className="p-4">
        <div className="flex items-center gap-2 rounded-2xl px-4 py-3 mb-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <Search size={17} style={{ color: C.slate }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Restaurant, dawai, grocery khojein..."
            className="flex-1 outline-none text-sm font-body" />
        </div>

        <div className="rounded-2xl p-4 mb-5 relative overflow-hidden" style={{ background: `linear-gradient(120deg, ${C.orange}, ${C.orangeD})` }}>
          <div className="relative z-10">
            <div className="text-white font-display font-bold text-lg">Har Zarurat, Ek App Par!</div>
            <div className="text-white/90 text-xs mt-1 font-body">First order pe ₹50 off — code BABINA50</div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-2 px-1">
          <Award size={15} style={{ color: C.green }} />
          <span className="text-xs font-semibold font-body" style={{ color: C.green }}>Proud to Serve Our Army — priority delivery for Cantt families</span>
        </div>
      </div>

      <div className="px-4 mb-5">
        <div className="font-display font-semibold text-base mb-3" style={{ color: C.ink }}>Services</div>
        <div className="flex gap-4 overflow-x-auto pb-1 -mx-1 px-1">
          {services.map(s => <ServiceIcon key={s.key} svc={s} onClick={() => goService(s.key)} />)}
        </div>
      </div>

      <div className="px-4">
        <div className="font-display font-semibold text-base mb-3" style={{ color: C.ink }}>Popular Near You</div>
        <div className="flex flex-col gap-2.5">
          {vendorsByService.food.slice(0, 2).map(v => (
            <VendorCard key={v.id} v={v} onClick={() => goService("food", v.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Service listing ---------------- */

function ServiceListScreen({ serviceKey, onBack, goVendor }) {
  const svc = services.find(s => s.key === serviceKey);
  const list = vendorsByService[serviceKey] || [];
  return (
    <div className="p-4 font-body">
      <div className="flex items-center gap-2 mb-4">
        <button onClick={onBack}><ChevronLeft size={20} style={{ color: C.ink }} /></button>
        <div>
          <div className="font-display font-bold text-lg" style={{ color: C.ink }}>{svc?.label} <span className="text-sm font-body font-normal" style={{ color: C.slate }}>· {svc?.labelHi}</span></div>
        </div>
      </div>
      {serviceKey === "medicine" && (
        <div className="mb-4 p-3 rounded-xl flex items-center gap-2 text-xs font-medium" style={{ background: C.greenL, color: C.green }}>
          <CheckCircle2 size={15} /> Only verified, licensed pharmacies. Prescription upload required for scheduled medicines.
        </div>
      )}
      {list.length === 0 ? (
        <div className="text-sm text-center py-10" style={{ color: C.slate }}>Coming soon in your area.</div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {list.map(v => <VendorCard key={v.id} v={v} onClick={() => goVendor(v.id)} />)}
        </div>
      )}
    </div>
  );
}

/* ---------------- Product / menu detail ---------------- */

function VendorDetailScreen({ vendorId, serviceKey, onBack, cart, setCart, onRxUpload }) {
  const vendor = Object.values(vendorsByService).flat().find(v => v.id === vendorId);
  const items = menuByVendor[vendorId] || [];

  const qtyOf = (id) => cart.find(c => c.id === id)?.qty || 0;
  const changeQty = (item, delta) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (!existing && delta > 0) return [...prev, { ...item, qty: 1, vendorId, vendorName: vendor.name }];
      if (existing) {
        const newQty = existing.qty + delta;
        if (newQty <= 0) return prev.filter(c => c.id !== item.id);
        return prev.map(c => c.id === item.id ? { ...c, qty: newQty } : c);
      }
      return prev;
    });
  };

  return (
    <div className="p-4 font-body">
      <div className="flex items-center gap-2 mb-4">
        <button onClick={onBack}><ChevronLeft size={20} style={{ color: C.ink }} /></button>
        <div>
          <div className="font-display font-bold text-lg" style={{ color: C.ink }}>{vendor?.name}</div>
          <div className="text-xs flex items-center gap-3" style={{ color: C.slate }}>
            <span className="flex items-center gap-0.5" style={{ color: C.amber }}><Star size={12} fill={C.amber} /> {vendor?.rating}</span>
            <span className="flex items-center gap-0.5"><Clock size={12} /> {vendor?.time}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        {items.map(it => (
          <div key={it.id} className="rounded-2xl p-3.5 flex items-center justify-between" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex-1 min-w-0 pr-3">
              <div className="text-sm font-semibold" style={{ color: C.ink }}>{it.name}</div>
              {it.needsRx ? (
                <button onClick={() => onRxUpload(it.name)} className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: C.amberL, color: C.amber }}>
                  <FileUp size={12} /> Upload prescription
                </button>
              ) : (
                <div className="text-sm font-mono mt-0.5" style={{ color: C.slate }}>₹{it.price}</div>
              )}
            </div>
            {!it.needsRx && (
              qtyOf(it.id) === 0 ? (
                <button onClick={() => changeQty(it, 1)} className="px-3.5 py-1.5 rounded-lg text-xs font-bold" style={{ background: C.greenL, color: C.green }}>ADD</button>
              ) : (
                <div className="flex items-center gap-2.5 rounded-lg px-1.5 py-1" style={{ background: C.greenL }}>
                  <button onClick={() => changeQty(it, -1)}><Minus size={14} style={{ color: C.green }} /></button>
                  <span className="text-sm font-bold font-mono" style={{ color: C.green }}>{qtyOf(it.id)}</span>
                  <button onClick={() => changeQty(it, 1)}><Plus size={14} style={{ color: C.green }} /></button>
                </div>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Cart & Checkout ---------------- */

function CartScreen({ cart, setCart, onBack, onCheckout, armyPriority, setArmyPriority }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const changeQty = (id, delta) => setCart(prev => prev.map(c => c.id === id ? { ...c, qty: c.qty + delta } : c).filter(c => c.qty > 0));

  if (cart.length === 0) {
    return (
      <div className="p-4 font-body">
        <div className="flex items-center gap-2 mb-4">
          <button onClick={onBack}><ChevronLeft size={20} /></button>
          <div className="font-display font-bold text-lg">Your Cart</div>
        </div>
        <div className="text-center py-16">
          <ShoppingCart size={40} className="mx-auto mb-3" style={{ color: C.border }} />
          <div className="text-sm" style={{ color: C.slate }}>Cart khaali hai. Kuch order karein!</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 font-body pb-28">
      <div className="flex items-center gap-2 mb-4">
        <button onClick={onBack}><ChevronLeft size={20} /></button>
        <div className="font-display font-bold text-lg">Your Cart</div>
      </div>
      <div className="text-xs mb-3" style={{ color: C.slate }}>From {cart[0]?.vendorName}</div>
      <div className="flex flex-col gap-2.5 mb-5">
        {cart.map(it => (
          <div key={it.id} className="rounded-2xl p-3.5 flex items-center justify-between" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div>
              <div className="text-sm font-semibold">{it.name}</div>
              <div className="text-xs font-mono" style={{ color: C.slate }}>₹{it.price} each</div>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg px-1.5 py-1" style={{ background: C.greenL }}>
              <button onClick={() => changeQty(it.id, -1)}><Minus size={14} style={{ color: C.green }} /></button>
              <span className="text-sm font-bold font-mono" style={{ color: C.green }}>{it.qty}</span>
              <button onClick={() => changeQty(it.id, 1)}><Plus size={14} style={{ color: C.green }} /></button>
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => setArmyPriority(a => !a)}
        className="w-full flex items-center justify-between p-3.5 rounded-2xl mb-5"
        style={{ background: armyPriority ? C.green : C.greenL }}>
        <span className="flex items-center gap-2 text-sm font-semibold" style={{ color: armyPriority ? "#fff" : C.green }}>
          <Award size={16} /> Army Priority Delivery
        </span>
        <div className="w-9 h-5 rounded-full flex items-center px-0.5" style={{ background: armyPriority ? "#fff" : C.green }}>
          <div className="w-4 h-4 rounded-full transition-transform" style={{ background: armyPriority ? C.green : "#fff", transform: armyPriority ? "translateX(16px)" : "translateX(0)" }} />
        </div>
      </button>

      <div className="fixed bottom-0 left-0 right-0 p-4" style={{ background: C.card, borderTop: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-between mb-3 text-sm font-body">
          <span style={{ color: C.slate }}>Total</span>
          <span className="font-mono font-bold text-lg" style={{ color: C.ink }}>₹{total}</span>
        </div>
        <button onClick={onCheckout} className="w-full py-3 rounded-xl font-semibold text-white" style={{ background: C.orange }}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

function CheckoutScreen({ total, onBack, onPlaceOrder }) {
  const [payment, setPayment] = useState("upi");
  const [address, setAddress] = useState("");
  return (
    <div className="p-4 font-body pb-28">
      <div className="flex items-center gap-2 mb-4">
        <button onClick={onBack}><ChevronLeft size={20} /></button>
        <div className="font-display font-bold text-lg">Checkout</div>
      </div>
      <label className="text-xs font-semibold mb-1.5 block" style={{ color: C.slate }}>Delivery Address</label>
      <textarea value={address} onChange={e => setAddress(e.target.value)} rows={2} placeholder="House no, street, Babina, UP 284401"
        className="w-full rounded-xl px-3 py-2.5 mb-5 text-sm outline-none" style={{ border: `1px solid ${C.border}` }} />

      <label className="text-xs font-semibold mb-2 block" style={{ color: C.slate }}>Payment Method</label>
      <div className="flex flex-col gap-2 mb-6">
        <button onClick={() => setPayment("upi")} className="flex items-center gap-3 p-3 rounded-xl" style={{ border: `2px solid ${payment === "upi" ? C.orange : C.border}` }}>
          <Wallet size={17} style={{ color: C.orange }} /> <span className="text-sm font-semibold">UPI</span>
        </button>
        <button onClick={() => setPayment("cod")} className="flex items-center gap-3 p-3 rounded-xl" style={{ border: `2px solid ${payment === "cod" ? C.orange : C.border}` }}>
          <Banknote size={17} style={{ color: C.green }} /> <span className="text-sm font-semibold">Cash on Delivery</span>
        </button>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4" style={{ background: C.card, borderTop: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-between mb-3 text-sm">
          <span style={{ color: C.slate }}>Payable</span>
          <span className="font-mono font-bold text-lg flex items-center gap-1"><IndianRupee size={15} />{total}</span>
        </div>
        <button disabled={!address} onClick={onPlaceOrder} className="w-full py-3 rounded-xl font-semibold text-white disabled:opacity-40" style={{ background: C.green }}>
          Place Order
        </button>
      </div>
    </div>
  );
}

/* ---------------- Order tracking ---------------- */

function TrackingScreen({ orderId, status, onBack, goHome }) {
  return (
    <div className="p-4 font-body">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={onBack}><ChevronLeft size={20} /></button>
        <div className="font-display font-bold text-lg">Order Tracking</div>
      </div>
      <div className="rounded-2xl p-5 mb-5" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div className="text-xs font-mono mb-1" style={{ color: C.slate }}>{orderId}</div>
        <div className="font-display font-bold text-lg mb-5" style={{ color: C.ink }}>
          {status === "Delivered" ? "Delivered! Khaana khush hokar khayein 🎉" : "Your order is on its way"}
        </div>
        <Stepper status={status} />
      </div>
      <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: C.greenL }}>
        <Truck size={20} style={{ color: C.green }} />
        <div className="text-sm font-medium" style={{ color: C.green }}>Delivery partner: Manoj A. · Bike BC-D-0417</div>
      </div>
      {status === "Delivered" && (
        <button onClick={goHome} className="w-full py-3 rounded-xl font-semibold text-white mt-6" style={{ background: C.orange }}>
          Back to Home
        </button>
      )}
    </div>
  );
}

/* ================= ROOT APP ================= */

export default function BabinaConnectApp() {
  const [screen, setScreen] = useState("home");
  const [user, setUser] = useState(null);
  const [activeService, setActiveService] = useState(null);
  const [activeVendor, setActiveVendor] = useState(null);
  const [cart, setCart] = useState([]);
  const [armyPriority, setArmyPriority] = useState(false);
  const [orderStatus, setOrderStatus] = useState("Placed");
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const goHome = () => setScreen("home");
  const goService = (key, vendorId) => {
    setActiveService(key);
    if (vendorId) { setActiveVendor(vendorId); setScreen("vendor"); }
    else setScreen("service");
  };
  const goVendor = (vendorId) => { setActiveVendor(vendorId); setScreen("vendor"); };
  const goCart = () => setScreen("cart");
  const goCheckout = () => setScreen("checkout");
  const placeOrder = () => { setOrderStatus("Placed"); setScreen("tracking"); setCart([]); };

  // simple auto-advance for tracking demo
  React.useEffect(() => {
    if (screen !== "tracking") return;
    const seq = ["Placed", "Preparing", "On the way", "Delivered"];
    let i = seq.indexOf(orderStatus);
    if (i >= seq.length - 1) return;
    const t = setTimeout(() => setOrderStatus(seq[i + 1]), 2500);
    return () => clearTimeout(t);
  }, [screen, orderStatus]);

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="min-h-screen font-body" style={{ background: C.bg }}>
      <FontImport />
      {screen !== "login" && (
        <TopNav
          user={user}
          onLogout={() => { setUser(null); goHome(); }}
          onLoginClick={() => setScreen("login")}
          cartCount={cartCount}
          goCart={goCart}
          goHome={goHome}
        />
      )}

      <div className="max-w-md mx-auto">
        {screen === "login" && (
          <LoginScreen onBack={goHome} onLogin={(u) => { setUser(u); goHome(); }} />
        )}
        {screen === "home" && <HomeScreen goService={goService} />}
        {screen === "service" && (
          <ServiceListScreen serviceKey={activeService} onBack={goHome} goVendor={goVendor} />
        )}
        {screen === "vendor" && (
          <VendorDetailScreen
            vendorId={activeVendor}
            serviceKey={activeService}
            onBack={() => setScreen(activeService ? "service" : "home")}
            cart={cart}
            setCart={setCart}
            onRxUpload={() => alert("Prescription upload flow — wire to your Firebase Storage / multer endpoint.")}
          />
        )}
        {screen === "cart" && (
          <CartScreen
            cart={cart} setCart={setCart}
            onBack={() => setScreen(activeVendor ? "vendor" : "home")}
            onCheckout={() => { if (!user) { setScreen("login"); } else { goCheckout(); } }}
            armyPriority={armyPriority} setArmyPriority={setArmyPriority}
          />
        )}
        {screen === "checkout" && (
          <CheckoutScreen total={total} onBack={goCart} onPlaceOrder={placeOrder} />
        )}
        {screen === "tracking" && (
          <TrackingScreen orderId="BC-10312" status={orderStatus} onBack={goHome} goHome={goHome} />
        )}
      </div>
    </div>
  );
}
