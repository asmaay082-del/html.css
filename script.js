document.addEventListener('DOMContentLoaded', () => {
    // الحصول على العناصر
    let menu = document.querySelector('#menu-btn');
    let navbar = document.querySelector('.navbar');

    // وظيفة تفعيل زر القائمة (Menu Button)
    menu.onclick = () => {
        menu.classList.toggle('fa-times'); // تغيير أيقونة الـ burger إلى علامة X
        navbar.classList.toggle('active'); // إظهار أو إخفاء القائمة
    }

    // إخفاء القائمة عند التمرير (Scrolling)
    window.onscroll = () => {
        menu.classList.remove('fa-times');
        navbar.classList.remove('active');

        // إضافة تأثير الظل للـ Header عند التمرير
        if(window.scrollY > 0){
            document.querySelector('.header').classList.add('active-shadow');
        }else{
            document.querySelector('.header').classList.remove('active-shadow');
        }
    }
});