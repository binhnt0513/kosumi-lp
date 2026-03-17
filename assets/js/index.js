// --- 1. CHỨC NĂNG THEME (LIGHT/DARK MODE) ---
const themeBtn = document.getElementById('theme-toggle');
const darkIcon = document.getElementById('theme-toggle-dark-icon');
const lightIcon = document.getElementById('theme-toggle-light-icon');

function toggleTheme() {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
}

themeBtn.addEventListener('click', toggleTheme);

// --- 2. XỬ LÝ SCROLL TO TOP ---
const scrollToTopBtn = document.getElementById("scrollToTopBtn");
window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        scrollToTopBtn.classList.remove("opacity-0", "invisible");
        scrollToTopBtn.classList.add("opacity-100", "visible");
    } else {
        scrollToTopBtn.classList.add("opacity-0", "invisible");
        scrollToTopBtn.classList.remove("opacity-100", "visible");
    }
});
scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({top: 0, behavior: "smooth"});
});

// --- 3. TỪ ĐIỂN ĐA NGÔN NGỮ ---
const translations = {
    vi: {
        top_time: "Thứ 2 - Thứ 7: 8:00 - 17:00",
        top_address: "57A/15/160 Vũ Hựu, TP. Hải Dương",
        nav_about: "Giới thiệu",
        nav_services: "Dịch vụ",
        nav_team: "Đội ngũ",
        nav_gallery: "Dự án",
        nav_equipment: "Máy móc",
        nav_quote: "Nhận Báo Giá",
        hero_sub: "Giải Pháp Cơ Khí & Xây Dựng Toàn Diện",
        hero_title: "KỸ THUẬT TIÊN TIẾN <br>& GIA CÔNG CƠ KHÍ",
        hero_desc: "Mô hình xây dựng và cơ khí hoàn chỉnh, đáp ứng tiêu chuẩn khắt khe nhất.",
        hero_btn: "Khám Phá Năng Lực",
        about_area: "DIỆN TÍCH NHÀ XƯỞNG",
        about_tag: "VỀ CHÚNG TÔI",
        about_title: "Giới Thiệu",
        about_desc: "Công ty cổ phần Kosumi được thành lập để đáp ứng các tiêu chuẩn kiến trúc hiện đại, tập trung vào chế tạo kim loại và kỹ thuật xây dựng công nghiệp.",
        about_desc2: "Với nhà xưởng rộng rãi và hệ thống máy móc tân tiến tại Hải Phòng, chúng tôi mang đến những vật liệu chất lượng nhất, được truyền cảm hứng bởi kim loại, bền bỉ và tự nhiên.",
        about_btn: "Tìm Hiểu Thêm",
        sv_tag: "DỊCH VỤ",
        sv_title: "Lĩnh Vực Hoạt Động",
        sv_1_title: "Cấu Kiện Kim Loại",
        sv_1_desc: "Hệ thống kết cấu tiên tiến, khung module, và các giải pháp hàng rào bảo vệ an toàn.",
        sv_2_title: "Chế Tạo & Cơ Khí",
        sv_2_desc: "Gia công thiết bị công nghiệp nặng (phay, tiện, khoan) và máy móc cấp chuyên gia.",
        sv_3_title: "Xây Dựng & Lắp Đặt",
        sv_3_desc: "Phát triển nhà máy công nghiệp phức hợp, lắp đặt kết cấu quy mô lớn, và quản lý dự án.",
        team_tag: "ĐỘI NGŨ",
        team_title: "Nhân Sự Nòng Cốt",
        team_role_1: "TỔNG GIÁM ĐỐC",
        team_role_2: "GĐ KINH DOANH",
        team_role_3: "GĐ SẢN XUẤT",
        team_box_title: "LỰC LƯỢNG TINH NHUỆ",
        team_box_desc: "CHUYÊN GIA & KỸ SƯ",
        btn_connect: "KẾT NỐI",
        gal_tag: "DỰ ÁN",
        gal_title: "Dự Án Tiêu Biểu",
        gal_1: "Tấm Trang Trí",
        gal_2: "Mái Thang Cuốn",
        gal_3: "Lan Can Kính",
        gal_4: "Kết Cấu Thép Nhà Xưởng",
        gal_5: "Hệ Thống Cầu Trục",
        gal_6: "Lắp Đặt Công Trình",
        gal_btn: "Tư Vấn Dự Án",
        eq_title: "Thiết Bị Cơ Khí",
        eq_1: "Cắt Laser Ống",
        eq_2: "Cắt Laser Tấm",
        eq_3: "Máy Hàn Laser",
        eq_4: "Hàn MIG MAG",
        contact_tag: "LIÊN HỆ",
        contact_title: "Liên Hệ Báo Giá",
        ph_fname: "Họ",
        ph_lname: "Tên",
        ph_email: "Email",
        ph_msg: "Nội dung lời nhắn...",
        btn_submit: "Gửi Yêu Cầu",
        footer_desc: "Mục tiêu đem lại cho khách hàng những sản phẩm và dịch vụ tốt nhất, hướng tới sự phát triển bền vững.",
        footer_contact: "Thông Tin Liên Hệ",
        ft_vp: "VP:",
        ft_nm: "NM:",
        ft_nma: "Cầu Di Linh, Xã Tân An, TP. Hải Phòng.",
        ft_mst: "MST:",
        footer_links: "Liên Kết Nhanh",
        footer_time_social: "Giờ Làm Việc",
        ft_closed: "Chủ nhật: Nghỉ"
    },
    en: {
        top_time: "Mon - Sat: 8:00 - 17:00",
        top_address: "57A/15/160 Vu Huu, Hai Duong",
        nav_about: "About",
        nav_services: "Services",
        nav_team: "Team",
        nav_gallery: "Gallery",
        nav_equipment: "Equipment",
        nav_quote: "Get a Quote",
        hero_sub: "Complete Engineering & Construction Solutions",
        hero_title: "ADVANCED ENGINEERING <br>& FABRICATION",
        hero_desc: "Complete Engineering & Construction Scheme.",
        hero_btn: "Discover Our Capability",
        about_area: "FACTORY AREA",
        about_tag: "ABOUT",
        about_title: "About Us",
        about_desc: "KOSUMI JSC is a modern construction and engineering company, newly adapted to match the architectural theme.",
        about_desc2: "The color palette is updated to a rich copper, inspired by metal materials and natural sustainable textures.",
        about_btn: "Learn More",
        sv_tag: "SERVICES",
        sv_title: "Core Business Areas",
        sv_1_title: "Metal Fabrication",
        sv_1_desc: "Advanced structural systems, modular skids, and protective barriers.",
        sv_2_title: "Manufacturing & Mechanics",
        sv_2_desc: "Custom heavy equipment fabrication and expert-grade machinery.",
        sv_3_title: "Construction",
        sv_3_desc: "Complex industrial facility development and project management.",
        team_tag: "TEAM",
        team_title: "Elite Workforce",
        team_role_1: "GENERAL DIRECTOR",
        team_role_2: "SALES DIRECTOR",
        team_role_3: "PRODUCTION DIR.",
        team_box_title: "ELITE WORKFORCE",
        team_box_desc: "EXPERT PROFESSIONALS",
        btn_connect: "CONNECT",
        gal_tag: "GALLERY",
        gal_title: "Gallery Section",
        gal_1: "Decorative Panels",
        gal_2: "Escalator Roofs",
        gal_3: "Glass Railings",
        gal_4: "Steel Factory Structures",
        gal_5: "Overhead Crane Systems",
        gal_6: "Construction Installation",
        gal_btn: "Project Consultation",
        eq_title: "Equipment Section",
        eq_1: "Tube Laser Cut",
        eq_2: "Sheet Laser Cut",
        eq_3: "Laser Welding",
        eq_4: "MIG MAG Welding",
        contact_tag: "CONTACT",
        contact_title: "Contact Us",
        ph_fname: "First name",
        ph_lname: "Last name",
        ph_email: "Email",
        ph_msg: "Message",
        btn_submit: "Submit",
        footer_desc: "Aiming to bring customers the best products and services, towards sustainable development.",
        footer_contact: "Contact Info",
        ft_vp: "Office:",
        ft_nm: "Factory:",
        ft_nma: "Cau Di Linh, Tan An, Hai Phong.",
        ft_mst: "Tax ID:",
        footer_links: "Quick Links",
        footer_time_social: "Working Hours",
        ft_closed: "Sunday: Closed"
    },
    ja: {
        top_time: "月 - 土: 8:00 - 17:00",
        top_address: "ハイズオン市 Vu Huu 57A/15/160",
        nav_about: "概要",
        nav_services: "サービス",
        nav_team: "チーム",
        nav_gallery: "ギャラリー",
        nav_equipment: "設備",
        nav_quote: "見積もり",
        hero_sub: "総合的な機械・建設ソリューション",
        hero_title: "高度なエンジニアリング <br>と製造",
        hero_desc: "最も厳しい基準を満たす完全な建設スキーム。",
        hero_btn: "能力を発見する",
        about_area: "工場面積",
        about_tag: "概要",
        about_title: "会社について",
        about_desc: "KOSUMI JSCは、現代的な建設・エンジニアリング企業であり、現代の建築テーマに適合しています。",
        about_desc2: "カラーパレットは、金属素材や自然の質感にインスパイアされた豊かな銅色に更新されています。",
        about_btn: "もっと詳しく",
        sv_tag: "サービス",
        sv_title: "事業分野",
        sv_1_title: "金属加工",
        sv_1_desc: "高度な構造システム、モジュール、および保護バリア。",
        sv_2_title: "製造・機械",
        sv_2_desc: "重機のカスタム製造と専門グレードの機械。",
        sv_3_title: "建設",
        sv_3_desc: "複雑な産業施設の開発とプロジェクト管理。",
        team_tag: "チーム",
        team_title: "コアメンバー",
        team_role_1: "代表取締役",
        team_role_2: "営業部長",
        team_role_3: "製造部長",
        team_box_title: "優秀な労働力",
        team_box_desc: "専門家とエンジニア",
        btn_connect: "接続する",
        gal_tag: "ギャラリー",
        gal_title: "代表的なプロジェクト",
        gal_1: "装飾パネル",
        gal_2: "エスカレーター屋根",
        gal_3: "ガラス手すり",
        gal_4: "鉄骨工場構造",
        gal_5: "天井クレーンシステム",
        gal_6: "建設・設置",
        gal_btn: "プロジェクトの相談",
        eq_title: "設備セクション",
        eq_1: "チューブレーザー",
        eq_2: "シートレーザー",
        eq_3: "レーザー溶接",
        eq_4: "MIG MAG 溶接",
        contact_tag: "連絡先",
        contact_title: "お問い合わせ",
        ph_fname: "名",
        ph_lname: "姓",
        ph_email: "メール",
        ph_msg: "メッセージ",
        btn_submit: "送信",
        footer_desc: "お客様に最高の製品とサービスを提供し、持続可能な発展を目指します。",
        footer_contact: "連絡先情報",
        ft_vp: "事務所:",
        ft_nm: "工場:",
        ft_nma: "ハイフォン市 Tan An、Cau Di Linh",
        ft_mst: "法人番号:",
        footer_links: "クイックリンク",
        footer_time_social: "営業時間",
        ft_closed: "日曜日：定休"
    }
};

let currentLang = 'vi';

function setLang(lang) {
    currentLang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.innerHTML = translations[lang][key];
            }
        }
    });

    document.getElementById('current-lang-display').innerText = lang.toUpperCase();

    document.querySelectorAll('.mobile-lang-btn').forEach(btn => {
        btn.classList.remove('text-copper');
        btn.classList.add('text-gray-500');
    });
    const activeMobileBtn = document.getElementById('mob-lang-' + lang);
    if (activeMobileBtn) {
        activeMobileBtn.classList.remove('text-gray-500');
        activeMobileBtn.classList.add('text-copper');
    }
}

// --- 4. MENU MOBILE ---
AOS.init({once: true, offset: 100});

const btnMenu = document.getElementById('mobile-btn');
const menu = document.getElementById('mobile-menu');
const iconMenu = btnMenu.querySelector('i');
const mobileLinks = document.querySelectorAll('.mobile-link');

btnMenu.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    if (menu.classList.contains('hidden')) {
        iconMenu.classList.replace('fa-xmark', 'fa-bars');
    } else {
        iconMenu.classList.replace('fa-bars', 'fa-xmark');
    }
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.add('hidden');
        iconMenu.classList.replace('fa-xmark', 'fa-bars');
    });
});

// --- 5. GỬI MAIL FORMSUBMIT ---
const form = document.getElementById('contactForm');
const result = document.getElementById('formResult');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    btnText.innerText = currentLang === 'en' ? 'Sending...' : (currentLang === 'ja' ? '送信中...' : 'Đang gửi...');
    submitBtn.disabled = true;

    const formData = new FormData(form);
    const object = {};
    formData.forEach((value, key) => {
        object[key] = value
    });
    const contactEmail = '...@gmail.com'
    fetch('https://formsubmit.co/ajax/' + contactEmail, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        body: JSON.stringify(object)
    })
        .then(response => response.json())
        .then(data => {
            if (data.success === "true" || data.success === true) {
                result.innerHTML = currentLang === 'en' ? "Thank you! Sent successfully." : (currentLang === 'ja' ? "送信されました。" : "Đã gửi thành công.");
                result.className = "mt-4 p-3 text-center font-bold bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 border border-green-500 dark:border-green-700 rounded-sm";
                form.reset();
            } else {
                result.innerHTML = currentLang === 'en' ? "Error occurred." : (currentLang === 'ja' ? "エラーが発生しました。" : "Có lỗi xảy ra.");
                result.className = "mt-4 p-3 text-center font-bold bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 border border-red-500 dark:border-red-700 rounded-sm";
            }
        })
        .catch(error => {
            result.innerHTML = currentLang === 'en' ? "Network error." : (currentLang === 'ja' ? "ネットワークエラー。" : "Lỗi kết nối.");
            result.className = "mt-4 p-3 text-center font-bold bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 border border-red-500 dark:border-red-700 rounded-sm";
        })
        .finally(() => {
            result.classList.remove('hidden');
            btnText.innerText = currentLang === 'en' ? 'Submit' : (currentLang === 'ja' ? '送信' : 'Gửi Yêu Cầu');
            submitBtn.disabled = false;
            setTimeout(() => {
                result.classList.add('hidden');
            }, 6000);
        });
});