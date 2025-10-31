// بيانات التطبيق
const appData = {
    currentSystem: 'commercial',
    theme: 'light',
    user: {
        name: 'حبيب القدسي',
        role: 'مدير إدارة التشفير والتكويد الطبي',
        avatar: 'person'
    },
    systems: {
        commercial: {
            title: 'النظام التجاري',
            subtitle: 'أبو مياز للتجارة والاستيراد',
            icon: 'business',
            color: '#1a5276'
        },
        educational: {
            title: 'النظام التعليمي',
            subtitle: 'جامعة المنصورة',
            icon: 'school',
            color: '#27ae60'
        },
        medical: {
            title: 'النظام الطبي',
            subtitle: 'مستشفى الطلبة',
            icon: 'medical_services',
            color: '#e74c3c'
        },
        offers: {
            title: 'عروض أبو مياز',
            subtitle: 'عروض حصرية للمستشفيات الشريكة',
            icon: 'local_offer',
            color: '#f39c12'
        }
    }
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupServiceWorker();
});

async function initializeApp() {
    // محاكاة وقت التحميل
    await simulateLoading();
    
    // إخفاء شاشة التحميل
    document.getElementById('splash-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    
    // تحميل الإعدادات
    loadSettings();
    
    // تعيين النظام الافتراضي
    changeSystem('commercial');
}

function simulateLoading() {
    return new Promise(resolve => {
        setTimeout(resolve, 2000);
    });
}

function loadSettings() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        appData.theme = savedTheme;
        applyTheme();
    }
}

function applyTheme() {
    document.body.setAttribute('data-theme', appData.theme);
    const themeIcon = document.getElementById('theme-icon');
    themeIcon.textContent = appData.theme === 'dark' ? 'light_mode' : 'dark_mode';
}

function toggleTheme() {
    appData.theme = appData.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', appData.theme);
    applyTheme();
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

function changeSystem(systemId) {
    // تحديث النظام الحالي
    appData.currentSystem = systemId;
    
    // تحديث الواجهة
    updateHeader();
    updateNavigation();
    showSystemContent(systemId);
    
    // إغلاق القائمة الجانبية على الجوال
    if (window.innerWidth <= 768) {
        toggleSidebar();
    }
}

function updateHeader() {
    const system = appData.systems[appData.currentSystem];
    document.getElementById('header-icon').textContent = system.icon;
    document.getElementById('header-title').textContent = system.title;
    document.getElementById('header-subtitle').textContent = system.subtitle;
}

function updateNavigation() {
    // إزالة النشاط من جميع العناصر
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // إضافة النشاط للعنصر الحالي
    document.querySelector(`[onclick="changeSystem('${appData.currentSystem}')"]`).classList.add('active');
}

function showSystemContent(systemId) {
    // إخفاء جميع المحتويات
    document.querySelectorAll('.system-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // إظهار المحتوى الحالي
    document.getElementById(systemId).classList.add('active');
}

function openModule(moduleName) {
    const systemName = appData.systems[appData.currentSystem].title;
    showNotification(`جاري فتح ${moduleName} في ${systemName}`);
    
    // هنا يمكن إضافة منطق فتح الوحدة المحددة
    switch(moduleName) {
        case 'invoices':
            // فتح وحدة الفواتير
            break;
        case 'inventory':
            // فتح وحدة المخزون
            break;
        case 'customers':
            // فتح وحدة العملاء
            break;
        case 'sales':
            // فتح وحدة المبيعات
            break;
    }
}

function showNotifications() {
    showNotification('عرض الإشعارات', 'info');
}

function showNotification(message, type = 'success') {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="material-icons">${type === 'error' ? 'error' : type === 'warning' ? 'warning' : 'info'}</i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="material-icons">close</i>
        </button>
    `;
    
    // إضافة الأنماط
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 20px;
        background: var(--surface);
        color: var(--text-primary);
        padding: 1rem;
        border-radius: 8px;
        box-shadow: var(--shadow);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        min-width: 300px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    // إضافة إلى الجسم
    document.body.appendChild(notification);
    
    // إزالة تلقائية بعد 5 ثواني
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// إعداد Service Worker للتطبيق التقدمي
async function setupServiceWorker() {
    if ('serviceWorker' in navigator) {
        try {
            await navigator.serviceWorker.register('/sw.js');
            console.log('Service Worker registered successfully');
        } catch (error) {
            console.log('Service Worker registration failed:', error);
        }
    }
}

// دعم وضع عدم الاتصال
window.addEventListener('online', () => {
    showNotification('تم استعادة الاتصال بالإنترنت', 'success');
});

window.addEventListener('offline', () => {
    showNotification('أنت غير متصل بالإنترنت', 'warning');
});

// إدارة حالة الشبكة
function updateNetworkStatus() {
    if (!navigator.onLine) {
        showNotification('التطبيق يعمل في وضع عدم الاتصال', 'info');
    }
}

// تهيئة حالة الشبكة
updateNetworkStatus();

// إضافة أنماط للرسوم المتحركة
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        padding: 4px;
        border-radius: 50%;
    }
    
    .notification-close:hover {
        background: rgba(0, 0, 0, 0.1);
    }
`;
document.head.appendChild(style);