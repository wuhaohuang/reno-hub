// 多语言配置
const i18n = {
    // 当前语言
    currentLang: 'zh',

    // 中文语言包
    zh: {
        // 导航
        logo: '华美建筑装饰',
        'nav.home': '首页',
        'nav.about': '关于我们',
        'nav.services': '服务项目',
        'nav.projects': '案例展示',
        'nav.contact': '联系我们',

        // Hero
        'hero.title1': '打造您的理想空间',
        'hero.subtitle1': '专业团队，精湛工艺，为您创造完美的居住与工作环境',
        'hero.cta': '立即咨询',
        'hero.title2': '15年专注建筑装饰',
        'hero.subtitle2': '500+成功案例，200+满意客户，品质值得信赖',
        'hero.cta2': '查看案例',
        'hero.title3': '一站式装修服务',
        'hero.subtitle3': '从设计到施工，从软装到验收，全程无忧',
        'hero.cta3': '了解服务',

        // 关于我们
        'about.title': '关于我们',
        'about.subtitle': '专业团队，用心服务每一位客户',
        'about.heading': '华美建筑装饰',
        'about.desc1': '华美建筑装饰成立于2009年，是一家专业从事住宅、商业空间、办公环境设计与施工的综合性装饰公司。',
        'about.desc2': '我们拥有经验丰富的设计团队和施工团队，秉承"品质第一、客户至上"的服务理念，为每一位客户打造理想的空间环境。',
        'about.desc3': '多年来，我们完成了500多个装修项目，服务了200多位客户，赢得了良好的口碑和信任。',
        'about.imageAlt': '公司形象',

        // 统计数据
        'stats.projects': '项目案例',
        'stats.years': '年行业经验',
        'stats.clients': '合作客户',
        'stats.team': '专业团队',

        // 服务项目
        'services.title': '服务项目',
        'services.subtitle': '全方位的装饰装修解决方案',
        'services.residential.title': '住宅装修',
        'services.residential.desc': '为您的家打造温馨舒适的居住环境，从毛坯到精装一站式服务。',
        'services.commercial.title': '商业空间',
        'services.commercial.desc': '店铺、餐厅、商场等商业空间设计装修，提升品牌形象与客户体验。',
        'services.office.title': '办公环境',
        'services.office.desc': '打造高效、舒适的办公空间，提升员工工作效率与企业形象。',
        'services.landscape.title': '室外景观',
        'services.landscape.desc': '庭院、花园、露台等室外空间设计与施工，打造自然美景。',
        'services.interior.title': '软装设计',
        'services.interior.desc': '家具、窗帘、饰品等软装搭配，为空间增添个性与品位。',
        'services.renovation.title': '旧房翻新',
        'services.renovation.desc': '老房改造、二手房翻新，让旧居焕发新生，提升居住品质。',

        // 案例展示
        'projects.title': '案例展示',
        'projects.subtitle': '精选项目案例，展示我们的专业实力',
        'projects.project1.title': '现代简约住宅',
        'projects.project1.desc': '120平米三室两厅，北欧简约风格',
        'projects.project2.title': '高端餐厅设计',
        'projects.project2.desc': '200平米中式餐厅，传统与现代融合',
        'projects.project3.title': '科技办公室',
        'projects.project3.desc': '500平米互联网公司，开放协作空间',
        'projects.project4.title': '别墅庭院',
        'projects.project4.desc': '300平米私家花园，日式禅意设计',
        'projects.project5.title': '轻奢公寓',
        'projects.project5.desc': '90平米两居室，现代轻奢风格',
        'projects.project6.title': '精品酒店',
        'projects.project6.desc': '80间客房商务酒店，简约商务风',

        // 联系我们
        'contact.title': '联系我们',
        'contact.subtitle': '期待与您的合作，为您打造理想空间',
        'contact.addressLabel': '公司地址',
        'contact.address': '北京市朝阳区建国路88号现代城A座1208室',
        'contact.phoneLabel': '联系电话',
        'contact.emailLabel': '电子邮箱',
        'contact.hoursLabel': '营业时间',
        'contact.hours': '周一至周六 9:00 - 18:00',
        'contact.form.name': '姓名',
        'contact.form.phone': '电话',
        'contact.form.email': '邮箱',
        'contact.form.message': '留言',
        'contact.form.submit': '提交咨询',

        // 页脚
        'footer.tagline': '专业建筑装饰，品质生活之选',
        'footer.rights': '保留所有权利'
    },

    // 英文语言包
    en: {
        // Navigation
        logo: 'Huamei Decoration',
        'nav.home': 'Home',
        'nav.about': 'About Us',
        'nav.services': 'Services',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',

        // Hero
        'hero.title1': 'Create Your Ideal Space',
        'hero.subtitle1': 'Professional team, exquisite craftsmanship, creating perfect living and working environments for you',
        'hero.cta': 'Contact Us',
        'hero.title2': '15 Years of Excellence',
        'hero.subtitle2': '500+ successful projects, 200+ satisfied clients, quality you can trust',
        'hero.cta2': 'View Projects',
        'hero.title3': 'One-Stop Renovation Service',
        'hero.subtitle3': 'From design to construction, from furnishing to inspection, worry-free throughout',
        'hero.cta3': 'Our Services',

        // About
        'about.title': 'About Us',
        'about.subtitle': 'Professional team, dedicated service for every client',
        'about.heading': 'Huamei Decoration',
        'about.desc1': 'Huamei Decoration was established in 2009, specializing in residential, commercial, and office space design and construction.',
        'about.desc2': 'We have an experienced design and construction team, adhering to the service philosophy of "Quality First, Customer First", creating ideal spaces for every client.',
        'about.desc3': 'Over the years, we have completed more than 500 renovation projects and served over 200 clients, earning a strong reputation and trust.',
        'about.imageAlt': 'Company Image',

        // Stats
        'stats.projects': 'Projects',
        'stats.years': 'Years Experience',
        'stats.clients': 'Clients',
        'stats.team': 'Team Members',

        // Services
        'services.title': 'Our Services',
        'services.subtitle': 'Comprehensive decoration and renovation solutions',
        'services.residential.title': 'Residential Renovation',
        'services.residential.desc': 'Creating warm and comfortable living environments for your home, from rough to fully furnished.',
        'services.commercial.title': 'Commercial Space',
        'services.commercial.desc': 'Design and renovation for shops, restaurants, malls, enhancing brand image and customer experience.',
        'services.office.title': 'Office Design',
        'services.office.desc': 'Creating efficient and comfortable office spaces to boost employee productivity and corporate image.',
        'services.landscape.title': 'Outdoor Landscape',
        'services.landscape.desc': 'Design and construction of courtyards, gardens, and terraces, creating natural beauty.',
        'services.interior.title': 'Interior Styling',
        'services.interior.desc': 'Furniture, curtains, and accessories styling to add personality and taste to your space.',
        'services.renovation.title': 'Home Renovation',
        'services.renovation.desc': 'Old house renovation and second-hand house refurbishment, bringing new life to old homes.',

        // Projects
        'projects.title': 'Our Projects',
        'projects.subtitle': 'Selected project cases showcasing our professional expertise',
        'projects.project1.title': 'Modern Minimalist Home',
        'projects.project1.desc': '120 sqm, 3-bedroom, Nordic minimalist style',
        'projects.project2.title': 'Premium Restaurant',
        'projects.project2.desc': '200 sqm Chinese restaurant, fusion of traditional and modern',
        'projects.project3.title': 'Tech Office',
        'projects.project3.desc': '500 sqm internet company, open collaborative space',
        'projects.project4.title': 'Villa Garden',
        'projects.project4.desc': '300 sqm private garden, Japanese Zen design',
        'projects.project5.title': 'Luxury Apartment',
        'projects.project5.desc': '90 sqm 2-bedroom, modern luxury style',
        'projects.project6.title': 'Boutique Hotel',
        'projects.project6.desc': '80 rooms business hotel, simple business style',

        // Contact
        'contact.title': 'Contact Us',
        'contact.subtitle': 'Looking forward to working with you to create your ideal space',
        'contact.addressLabel': 'Address',
        'contact.address': 'Room 1208, Tower A, Modern City, No. 88 Jianguo Road, Chaoyang District, Beijing',
        'contact.phoneLabel': 'Phone',
        'contact.emailLabel': 'Email',
        'contact.hoursLabel': 'Business Hours',
        'contact.hours': 'Mon - Sat 9:00 - 18:00',
        'contact.form.name': 'Name',
        'contact.form.phone': 'Phone',
        'contact.form.email': 'Email',
        'contact.form.message': 'Message',
        'contact.form.submit': 'Submit Inquiry',

        // Footer
        'footer.tagline': 'Professional decoration, quality life',
        'footer.rights': 'All rights reserved'
    },

    // 获取文本
    t(key) {
        return this[this.currentLang][key] || key;
    },

    // 切换语言
    toggleLang() {
        this.currentLang = this.currentLang === 'zh' ? 'en' : 'zh';
        this.updatePage();
        this.saveLang();
        return this.currentLang;
    },

    // 设置语言
    setLang(lang) {
        if (this[lang]) {
            this.currentLang = lang;
            this.updatePage();
            this.saveLang();
        }
    },

    // 更新页面文本
    updatePage() {
        // 更新所有带有 data-i18n 属性的元素
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const text = this.t(key);
            if (text) {
                el.textContent = text;
            }
        });

        // 更新 HTML lang 属性
        document.documentElement.lang = this.currentLang === 'zh' ? 'zh-CN' : 'en';

        // 更新语言按钮显示
        const langBtn = document.querySelector('.lang-current');
        if (langBtn) {
            langBtn.textContent = this.currentLang === 'zh' ? 'EN' : '中文';
        }
    },

    // 保存语言偏好
    saveLang() {
        localStorage.setItem('preferredLang', this.currentLang);
    },

    // 加载语言偏好
    loadLang() {
        const saved = localStorage.getItem('preferredLang');
        if (saved && this[saved]) {
            this.currentLang = saved;
        }
        this.updatePage();
    }
};
