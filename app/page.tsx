
"use client";

import { useState } from "react";

const menu = [
  { name: "فول سوداني", price: 12, category: "الفطور" },
  { name: "طعمية", price: 12, category: "الفطور" },
  { name: "بيض", price: 8, category: "الفطور" },
  { name: "عدس", price: 12, category: "الفطور" },
  { name: "فول بالجبنة", price: 15, category: "الفطور" },
  { name: "كسرة وملاح", price: 15, category: "الأكلات السودانية" },
  { name: "قراصة", price: 14, category: "الأكلات السودانية" },
  { name: "عصيدة وتقلية", price: 22, category: "الأكلات السودانية" },
  { name: "ملاح ويكة", price: 14, category: "الأكلات السودانية" },
  { name: "نعيمية", price: 14, category: "الأكلات السودانية" },
  { name: "شية", price: 30, category: "المشاوي" },
  { name: "كباب", price: 28, category: "المشاوي" },
  { name: "فراخ مشوية", price: 25, category: "المشاوي" },
  { name: "كبدة", price: 17, category: "المشاوي" },
  { name: "شاي", price: 3, category: "المشروبات" },
  { name: "قهوة سودانية", price: 5, category: "المشروبات" },
  { name: "كركديه", price: 10, category: "المشروبات" },
  { name: "ليمون", price: 8, category: "المشروبات" },
];

export default function Home() {
  const [cart, setCart] = useState<any[]>([]);
  const [kind, setKind] = useState("محلي");
  const [language, setLanguage] = useState("ar");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  function addItem(item: any) {
    setCart((old) => {
      const found = old.find((x) => x.name === item.name);
      if (found) {
        return old.map((x) =>
          x.name === item.name ? { ...x, qty: x.qty + 1 } : x
        );
      }
      return [...old, { ...item, qty: 1 }];
    });
  }

  return (
    <main dir={language === "ar" ? "rtl" : "ltr"}>
      <header>
        <div>
          <h1>{language === "ar" ? "مطعمي السوداني" : "My Sudanese Restaurant"}</h1>
          <p>Restaurant Management System</p>
        </div>
        <button onClick={() => setLanguage(language === "ar" ? "en" : "ar")}>
          {language === "ar" ? "English" : "العربية"}
        </button>
      </header>

      <section className="stats">
        <div><span>المبيعات اليوم</span><strong>0.00 ر.ق</strong></div>
        <div><span>الطلبات</span><strong>0</strong></div>
        <div><span>أصناف المنيو</span><strong>18</strong></div>
      </section>

      <section className="layout">
        <div className="menu">
          <h2>{language === "ar" ? "قائمة الطعام" : "Menu"}</h2>
          {["الفطور", "الأكلات السودانية", "المشاوي", "المشروبات"].map(
            (category) => (
              <div key={category}>
                <h3>{category}</h3>
                <div className="items">
                  {menu.filter((item) => item.category === category).map(
                    (item) => (
                      <button className="food" key={item.name}
                        onClick={() => addItem(item)}>
                        <strong>{item.name}</strong>
                        <span>{item.price} ر.ق ＋</span>
                      </button>
                    )
                  )}
                </div>
              </div>
            )
          )}
        </div>

        <aside>
          <h2>الفاتورة الحالية</h2>
          <label>نوع الطلب</label>
          <select value={kind} onChange={(e) => setKind(e.target.value)}>
            <option>محلي</option>
            <option>سفري</option>
            <option>توصيل</option>
          </select>

          {cart.map((item) => (
            <div className="cart-item" key={item.name}>
              <span>{item.name} × {item.qty}</span>
              <strong>{item.price * item.qty} ر.ق</strong>
              <button onClick={() =>
                setCart(cart.filter((x) => x.name !== item.name))}>
                حذف
              </button>
            </div>
          ))}

          <h2>الإجمالي: {total.toFixed(2)} ر.ق</h2>
          <button className="clear" onClick={() => setCart([])}>
            فاتورة جديدة
          </button>
        </aside>
      </section>
    </main>
  );
}
