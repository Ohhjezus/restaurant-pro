"use client";

import { groupedHours } from "@/components/VisitBlock";
import { restaurant } from "@/data/restaurant";
import { useLang, useT, type Lang } from "@/i18n";

type QA = [q: string, a: string];
type Group = { title: string; items: QA[] };

// {phone} {last} {max} {hours} are filled in below.
const FAQ: Record<Lang, Group[]> = {
  en: [
    { title: "Booking & orders", items: [
      ["How do I book a table?", "Tap “Chat & book” and tell our assistant the day, time and number of guests, in any language. It checks our hours and confirms in seconds. You can also call {phone}."],
      ["How late can I book?", "Online bookings close {last} minutes before closing time. For a later table, just call us."],
      ["We're a big group. Can we book online?", "Online bookings are for up to {max} guests. For bigger groups or private dining, call us and we'll arrange it."],
      ["Can I order food before I arrive?", "Yes. Tick the dishes on the menu (or tap a dish to choose the spice level) and confirm with your booking time. Your food is prepared for when you sit down."],
      ["Can I cancel or change my order?", "Yes. Open My orders from the menu (☰). Cancelling is free until 30 minutes before your booking."],
    ] },
    { title: "Food & allergies", items: [
      ["Do you have vegetarian dishes?", "Yes, look for 🌿 on the menu or use the Veg only filter. Many other dishes can be made without meat. Just ask."],
      ["I have a food allergy. What should I do?", "Every dish lists its ingredients, and before you order we show the allergens in your order. Tell us about your allergy and the kitchen will leave it out or suggest a safe swap. Our kitchen handles peanuts, shellfish, fish, egg, soy and gluten, so traces are possible."],
      ["Can I choose how spicy my food is?", "Of course. Every savoury dish can be made Not spicy, Mild, Medium or Thai hot. Slide the spice bar when you pre-order, or tell your server."],
      ["Do you have food for kids?", "Yes, there's a kids menu, and mild dishes such as fried rice, satay and fish & chips are popular with children."],
    ] },
    { title: "Your visit", items: [
      ["What are your opening hours?", "{hours}"],
      ["Is there parking?", "Yes, free parking behind the restaurant."],
      ["Can I get a sea-view table?", "Ask for one when you book. We'll do our best, but sea-view tables can't be guaranteed."],
      ["How can I pay?", "At the restaurant by card or Thai QR (PromptPay). Pre-orders can be paid at the restaurant."],
      ["Do your staff speak English?", "Yes, and our online assistant answers 24/7 in English, Thai, Chinese, Russian and many more languages."],
    ] },
  ],
  th: [
    { title: "Booking & orders", items: [
      ["จองโต๊ะยังไง?", "แตะ “แชทและจอง” แล้วบอกผู้ช่วยว่าวันไหน กี่โมง กี่ท่าน เป็นภาษาอะไรก็ได้ ระบบจะเช็กเวลาเปิดและยืนยันในไม่กี่วินาที หรือโทร {phone}"],
      ["จองได้ถึงกี่โมง?", "จองออนไลน์ได้ถึง {last} นาทีก่อนปิดร้าน ถ้าต้องการโต๊ะช่วงหลังจากนั้น โทรหาเราได้เลย"],
      ["มาเป็นกลุ่มใหญ่ จองออนไลน์ได้ไหม?", "จองออนไลน์ได้สูงสุด {max} ท่าน กลุ่มใหญ่กว่านั้นหรือจัดเลี้ยงส่วนตัว โทรหาเรา เราจัดให้ได้"],
      ["สั่งอาหารก่อนมาถึงได้ไหม?", "ได้ ติ๊กเลือกเมนู (หรือแตะเมนูเพื่อเลือกระดับความเผ็ด) แล้วยืนยันพร้อมเวลาจอง อาหารจะพร้อมเสิร์ฟเมื่อคุณมาถึง"],
      ["ยกเลิกหรือแก้ไขออเดอร์ได้ไหม?", "ได้ เปิด “ออเดอร์ของฉัน” จากเมนู (☰) ยกเลิกฟรีถึง 30 นาทีก่อนเวลาจอง"],
    ] },
    { title: "Food & allergies", items: [
      ["มีอาหารมังสวิรัติไหม?", "มี ดูสัญลักษณ์ 🌿 ในเมนูหรือใช้ตัวกรอง “มังสวิรัติเท่านั้น” เมนูอื่นหลายอย่างก็ทำแบบไม่ใส่เนื้อได้ แค่บอกเรา"],
      ["แพ้อาหาร ควรทำอย่างไร?", "ทุกเมนูแสดงส่วนผสม และก่อนสั่งเราจะแสดงสารก่อภูมิแพ้ในออเดอร์ของคุณ แจ้งเราเรื่องอาการแพ้ ครัวจะไม่ใส่หรือแนะนำเมนูทดแทนที่ปลอดภัย ครัวของเรามีถั่วลิสง กุ้งปู ปลา ไข่ ถั่วเหลือง และกลูเตน จึงอาจมีปนเปื้อนได้"],
      ["เลือกความเผ็ดได้ไหม?", "ได้แน่นอน อาหารคาวทุกจานเลือกได้ ไม่เผ็ด เผ็ดน้อย เผ็ดกลาง หรือเผ็ดแบบไทย เลื่อนแถบความเผ็ดตอนสั่ง หรือบอกพนักงาน"],
      ["มีอาหารสำหรับเด็กไหม?", "มีเมนูเด็ก และเมนูไม่เผ็ดอย่างข้าวผัด สะเต๊ะ และฟิชแอนด์ชิปส์เป็นที่ชื่นชอบของเด็กๆ"],
    ] },
    { title: "Your visit", items: [
      ["ร้านเปิดกี่โมง?", "{hours}"],
      ["มีที่จอดรถไหม?", "มี ที่จอดรถฟรีหลังร้าน"],
      ["ขอโต๊ะวิวทะเลได้ไหม?", "ขอได้ตอนจอง เราจะพยายามจัดให้ แต่ไม่สามารถรับประกันได้"],
      ["ชำระเงินอย่างไร?", "ที่ร้านด้วยบัตรหรือ QR พร้อมเพย์ ออเดอร์ล่วงหน้าจ่ายที่ร้านได้"],
      ["พนักงานพูดภาษาอังกฤษได้ไหม?", "ได้ และผู้ช่วยออนไลน์ของเราตอบตลอด 24 ชม. ทั้งไทย อังกฤษ จีน รัสเซีย และอีกหลายภาษา"],
    ] },
  ],
  zh: [
    { title: "Booking & orders", items: [
      ["如何预订餐位？", "点击“聊天预订”，用任何语言告诉助手日期、时间和人数。它会核对营业时间并在几秒内确认。也可以致电 {phone}。"],
      ["最晚可以预订到几点？", "在线预订截至打烊前 {last} 分钟。如需更晚的餐位，请直接致电。"],
      ["我们人比较多，可以在线预订吗？", "在线预订最多 {max} 位。更大的团体或包场，请致电我们安排。"],
      ["可以在到店前点餐吗？", "可以。在菜单中勾选菜品（或点击菜品选择辣度），并与订位时间一起确认。您入座时菜品即可上桌。"],
      ["可以取消或修改订单吗？", "可以。从菜单（☰）打开“我的订单”。订位前 30 分钟内可免费取消。"],
    ] },
    { title: "Food & allergies", items: [
      ["有素食吗？", "有，请留意菜单上的 🌿 或使用“仅素食”筛选。很多其他菜品也可以做成无肉版，告诉我们即可。"],
      ["我有食物过敏，该怎么办？", "每道菜都列出了配料，下单前我们会显示订单中的过敏原。请告诉我们您的过敏情况，厨房会去掉或推荐安全的替代。我们的厨房处理花生、甲壳类、鱼、鸡蛋、大豆和麸质，可能有微量残留。"],
      ["可以选择辣度吗？", "当然。所有咸味菜品都可选择不辣、微辣、中辣或泰式特辣。预点时拖动辣度条，或告诉服务员。"],
      ["有儿童餐吗？", "有儿童菜单，炒饭、沙爹和炸鱼薯条等不辣的菜也很受孩子们欢迎。"],
    ] },
    { title: "Your visit", items: [
      ["营业时间是？", "{hours}"],
      ["有停车位吗？", "有，餐厅后方免费停车。"],
      ["可以要海景座位吗？", "预订时请提出，我们会尽力安排，但无法保证。"],
      ["如何付款？", "到店可刷卡或扫泰国二维码（PromptPay）。预点的菜品可到店付款。"],
      ["员工会说英语吗？", "会，我们的在线助手还能 24 小时用中文、英文、泰文、俄文等多种语言回复。"],
    ] },
  ],
  ru: [
    { title: "Booking & orders", items: [
      ["Как забронировать столик?", "Нажмите «Чат и бронь» и напишите ассистенту день, время и число гостей — на любом языке. Он проверит часы работы и подтвердит за секунды. Можно и позвонить: {phone}."],
      ["До какого времени можно бронировать?", "Онлайн-бронь закрывается за {last} минут до закрытия. Если нужен столик позже — позвоните нам."],
      ["Нас много. Можно забронировать онлайн?", "Онлайн можно забронировать до {max} гостей. Для больших групп и частных мероприятий позвоните — всё организуем."],
      ["Можно заказать еду заранее?", "Да. Отметьте блюда в меню (или нажмите на блюдо, чтобы выбрать остроту) и подтвердите вместе со временем брони. Блюда будут готовы к вашему приходу."],
      ["Можно отменить или изменить заказ?", "Да. Откройте «Мои заказы» в меню (☰). Отмена бесплатна до 30 минут до брони."],
    ] },
    { title: "Food & allergies", items: [
      ["Есть вегетарианские блюда?", "Да, ищите 🌿 в меню или включите фильтр «Только вегетарианское». Многие другие блюда можно приготовить без мяса — просто попросите."],
      ["У меня пищевая аллергия. Что делать?", "У каждого блюда указан состав, а перед заказом мы показываем аллергены в вашем заказе. Сообщите нам об аллергии — кухня уберёт ингредиент или предложит безопасную замену. На кухне используются арахис, ракообразные, рыба, яйца, соя и глютен, поэтому возможны следы."],
      ["Можно выбрать остроту?", "Конечно. Любое несладкое блюдо можно сделать: не остро, слабо, средне или по-тайски остро. Передвиньте ползунок при предзаказе или скажите официанту."],
      ["Есть блюда для детей?", "Да, есть детское меню, а неострые блюда — жареный рис, сатэ и фиш-энд-чипс — дети очень любят."],
    ] },
    { title: "Your visit", items: [
      ["Часы работы?", "{hours}"],
      ["Есть парковка?", "Да, бесплатная парковка за рестораном."],
      ["Можно столик с видом на море?", "Попросите при бронировании. Мы постараемся, но гарантировать не можем."],
      ["Как можно оплатить?", "В ресторане картой или по тайскому QR (PromptPay). Предзаказ можно оплатить в ресторане."],
      ["Персонал говорит по-английски?", "Да, а наш онлайн-ассистент отвечает 24/7 на русском, английском, тайском, китайском и многих других языках."],
    ] },
  ],
};

export function FaqList() {
  const { lang } = useLang();
  const t = useT();
  const hours = groupedHours().map((g) => `${g.days.split(" – ").map((d) => t(d)).join(" – ")}: ${t(g.label)}`).join(" · ");
  const fill = (s: string) => s.replace("{phone}", restaurant.phone).replace("{last}", String(restaurant.lastBookingBeforeCloseMin)).replace("{max}", String(restaurant.maxOnlineGuests)).replace("{hours}", hours);
  return (
    <>
      {FAQ[lang].map((g) => (
        <div key={g.title} className="mt-10 first:mt-0">
          <h2 className="font-display text-3xl font-semibold">{t(g.title)}</h2>
          <div className="mt-4 divide-y divide-sand-200 rounded-3xl bg-card ring-1 ring-sand-200">
            {g.items.map(([q, a]) => (
              <details key={q} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {q}
                  <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand-100 text-lg transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-600">{fill(a)}</p>
              </details>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
