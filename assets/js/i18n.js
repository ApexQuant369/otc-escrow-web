const I18N = {
  id: {
    nav_home:'Beranda',nav_how:'Cara Kerja',nav_security:'Keamanan',nav_faq:'FAQ',login:'Masuk',register:'Daftar',
    hero_badge:'Aman • Transparan • Terpercaya',hero_title:'Escrow OTC yang Aman untuk Semua Pengguna',hero_desc:'Lakukan transaksi OTC crypto dengan alur escrow yang jelas. Dana ditahan sampai kedua pihak menyelesaikan transaksi.',hero_start:'Mulai Sekarang',hero_learn:'Pelajari Cara Kerja',
    safe:'Aman',safe_desc:'Dana ditahan di escrow',transparent:'Transparan',transparent_desc:'Status transaksi real-time',support:'Dispute Support',support_desc:'Dukungan jika terjadi masalah',simple:'Mudah Digunakan',simple_desc:'Proses sederhana',
    dashboard:'Dashboard',create_order:'Buat Order',my_orders:'Order Saya',history:'Riwayat',profile:'Profil',security:'Keamanan',market:'Pasar OTC',dispute:'Dispute',ledger:'Ledger',settings:'Pengaturan',users:'Pengguna',logout:'Keluar'
  },
  en: {
    nav_home:'Home',nav_how:'How It Works',nav_security:'Security',nav_faq:'FAQ',login:'Login',register:'Register',
    hero_badge:'Secure • Transparent • Trusted',hero_title:'Secure OTC Escrow for Every User',hero_desc:'Trade crypto OTC with a clear escrow flow. Funds stay on hold until both parties complete the transaction.',hero_start:'Get Started',hero_learn:'How It Works',
    safe:'Secure',safe_desc:'Funds held in escrow',transparent:'Transparent',transparent_desc:'Real-time transaction status',support:'Dispute Support',support_desc:'Help when problems occur',simple:'Easy to Use',simple_desc:'Simple process',
    dashboard:'Dashboard',create_order:'Create Order',my_orders:'My Orders',history:'History',profile:'Profile',security:'Security',market:'OTC Market',dispute:'Dispute',ledger:'Ledger',settings:'Settings',users:'Users',logout:'Logout'
  }
};
function setLang(lang){localStorage.setItem('lang',lang);document.documentElement.lang=lang;document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(I18N[lang]?.[k]) el.textContent=I18N[lang][k]});document.querySelectorAll('.lang-switch').forEach(s=>s.value=lang)}
document.addEventListener('DOMContentLoaded',()=>{const lang=localStorage.getItem('lang')||'id';setLang(lang);document.querySelectorAll('.lang-switch').forEach(s=>s.addEventListener('change',e=>setLang(e.target.value)))})
