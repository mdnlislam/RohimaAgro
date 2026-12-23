"use client";

import Script from "next/script";
import { site } from "@/config/site";

// উইজেটের পপআপ ৬৪০px উঁচু, তাই ছোট স্ক্রিনে উপরের অংশ কেটে যায়।
// নিচের ২০০px (বাটন) ও উপরের ৮৮px (হেডার) বাদ দিয়ে উচ্চতা ঠিক করা হলো। মোবাইলে ফুল-স্ক্রিনই থাকে।
// নিচের কোণে Netlify-র লোগো বসে, তাই বাটন ১২৮px উপরে (WhatsAppFloat-এর bottom-32 এর সমান)।
const panelCss = `
.cn-launcher {
  bottom: 128px !important;
}
@media (min-width: 641px) {
  .cn-panel {
    bottom: 200px !important;
    height: min(560px, calc(100dvh - 288px)) !important;
    max-height: none !important;
  }
}`;

function fitPanel() {
  const root = document.querySelector("cn-widget")?.shadowRoot;
  if (!root || root.querySelector("#rohima-panel-fit")) return;
  const style = document.createElement("style");
  style.id = "rohima-panel-fit";
  style.textContent = panelCss;
  root.appendChild(style);
}

// ChatNinjas মেসেজিং উইজেট — রং ও লেখা ChatNinjas ড্যাশবোর্ড থেকে বদলানো যায়
export default function ChatWidget() {
  return (
    <Script
      id="chatninjas-widget"
      src="https://chatninjas.netlify.app/widget/v1/cn.js"
      data-bot-id={site.chatBotId}
      strategy="lazyOnload"
      onReady={fitPanel}
    />
  );
}
