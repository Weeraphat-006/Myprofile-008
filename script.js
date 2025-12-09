// เพิ่มเอฟเฟกต์เมื่อโหลดหน้า
document.addEventListener('DOMContentLoaded', function() {
    const profileCard = document.querySelector('.profile-card');
    
    // แสดงการ์ดด้วยเอฟเฟกต์
    setTimeout(() => {
        profileCard.classList.add('show');
    }, 100);
    
    // เพิ่มเอฟเฟกต์เมื่อคลิกที่ปุ่มติดต่อ
    const contactBtn = document.querySelector('.contact-btn');
    contactBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // เอฟเฟกต์การกดปุ่ม
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
            
            // ในเว็บจริงจะนำไปยังลิงก์ที่กำหนด
            // สำหรับตัวอย่างนี้ เราจะแสดงข้อความแจ้งเตือน
            alert('ระบบส่งอีเมลจะทำงานในเว็บไซต์จริง\nอีเมล: somchai.j@example.com');
        }, 200);
    });
    
    // เพิ่มเอฟเฟกต์เมื่อโฮเวอร์ที่ไอคอนโซเชียล
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // ฟังก์ชันสำหรับเปลี่ยนสีธีม (ตัวอย่างเพิ่มเติม)
    function changeTheme(color) {
        const root = document.documentElement;
        
        if (color === 'purple') {
            root.style.setProperty('--primary-gradient', 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)');
        } else if (color === 'green') {
            root.style.setProperty('--primary-gradient', 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)');
        } else if (color === 'orange') {
            root.style.setProperty('--primary-gradient', 'linear-gradient(135deg, #f46b45 0%, #eea849 100%)');
        }
    }
    
    // ตัวอย่างการใช้งานเปลี่ยนธีม (สามารถเพิ่มปุ่มใน HTML เพื่อเรียกใช้ฟังก์ชันนี้)
    // changeTheme('green');
});