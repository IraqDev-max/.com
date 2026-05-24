const reveals = document.querySelectorAll(".reveal");

// SCROLL ANIMATION (محسن)
window.addEventListener("scroll", () => {
reveals.forEach(el => {
const top = el.getBoundingClientRect().top;

if (top < window.innerHeight - 100) {
el.classList.add("active");
}
});
});

// DARK MODE
document.getElementById("darkToggle").onclick = () => {
document.body.classList.toggle("dark");
};

// WHATSAPP FORM (محسن)
document.getElementById("form").addEventListener("submit", function (e) {
e.preventDefault();

let name = document.getElementById("name").value.trim();
let type = document.getElementById("type").value.trim();
let msg = document.getElementById("msg").value.trim();

// تحقق من الإدخال
if (!name || !type || !msg) {
alert("يرجى ملء جميع الحقول");
return;
}

// ⚠️ غيّر هذا الرقم لرقمك الحقيقي
let phone = "9647812173899";

let text =
`مرحباً، اسمي: ${name}%0Aنوع المشروع: ${type}%0Aالتفاصيل: ${msg}`;

let url = `https://wa.me/${phone}?text=${text}`;

window.open(url, "_blank");

// تفريغ الحقول بعد الإرسال
document.getElementById("form").reset();
});