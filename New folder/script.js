// انتظر حتى يتم تحميل محتوى الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function() {
    
        // العثور على الزر الأساسي وإعطاء تفاعل تجريبي
        const firstBtn = document.querySelector('.btn');
        if(firstBtn){
            firstBtn.addEventListener('click', function(event){
                alert('مرحباً بك! هذا تفاعل بسيط تم بناؤه باستخدام JavaScript.');
            });
        }

        // Side drawer (hamburger) behavior
        const hamburger = document.querySelector('.nav-hamburger');
        const drawer = document.querySelector('.side-drawer');
        const overlay = document.querySelector('.drawer-overlay');
        const drawerClose = document.querySelector('.drawer-close');

        function openDrawer(){
            if(drawer && overlay){
                drawer.classList.add('open');
                drawer.setAttribute('aria-hidden','false');
                overlay.classList.add('show');
                overlay.hidden = false;
            }
        }

        function closeDrawer(){
            if(drawer && overlay){
                drawer.classList.remove('open');
                drawer.setAttribute('aria-hidden','true');
                overlay.classList.remove('show');
                // hide after transition
                setTimeout(()=> overlay.hidden = true, 220);
            }
        }

        if(hamburger){
            hamburger.addEventListener('click', function(e){
                const isOpen = drawer && drawer.classList.contains('open');
                if(isOpen) closeDrawer(); else openDrawer();
            });
        }

        if(overlay){ overlay.addEventListener('click', closeDrawer); }
        if(drawerClose){ drawerClose.addEventListener('click', closeDrawer); }
        // close with ESC
        document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeDrawer(); });
});