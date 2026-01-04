// บังคับรันโค้ดทันทีที่โหลดหน้า
(function() {
    const initSearch = () => {
        console.log("Search System Initializing..."); // เช็คใน Console ว่าโค้ดทำงานไหม

        const searchInput = document.getElementById('searchInput');
        const memberList = document.getElementById('memberList');
        // ดึงการ์ดทั้งหมดที่มีอยู่ในหน้าเว็บขณะนั้น
        const cards = document.querySelectorAll('.member-card');

        if (!searchInput) {
            console.error("หาช่อง SearchInput ไม่เจอ!");
            return;
        }

        searchInput.addEventListener('input', function(e) {
            const term = e.target.value.toLowerCase().trim();
            console.log("Searching for:", term); // ดูว่าเราพิมพ์อะไรลงไป

            cards.forEach(card => {
                const name = card.querySelector('h3').textContent.toLowerCase();
                
                if (name.includes(term)) {
                    // บังคับให้แสดงผล และเคลียร์ Style ที่อาจจะขัดขวาง
                    card.setAttribute('style', 'display: flex !important; opacity: 1 !important; visibility: visible !important;');
                } else {
                    // บังคับให้ซ่อน
                    card.setAttribute('style', 'display: none !important;');
                }
            });
        });
    };

    // รันฟังก์ชัน
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSearch);
    } else {
        initSearch();
    }
})();