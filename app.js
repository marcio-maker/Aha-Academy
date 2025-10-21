// app.js - Aha! Academy Mobile App - Versão Completa
class AhaApp {
    constructor() {
        this.currentScreen = 'home';
        this.carouselInterval = null;
        this.currentCarouselIndex = 0;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadContent();
        this.initializeComponents();
        this.initializeCarousel();
        this.hideLoading();
    }

    setupEventListeners() {
        // Menu toggle
        document.getElementById('menuToggle').addEventListener('click', () => this.toggleSidebar());
        document.getElementById('closeSidebar').addEventListener('click', () => this.toggleSidebar());
        document.getElementById('sidebarOverlay').addEventListener('click', () => this.toggleSidebar());

        // Navigation
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const screen = item.getAttribute('data-screen');
                this.navigateTo(screen);
                this.toggleSidebar(false);
            });
        });

        // Quick access navigation
        document.querySelectorAll('[data-navigate]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const screen = link.getAttribute('data-navigate');
                this.navigateTo(screen);
            });
        });

        // Course filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.filterCourses(btn.getAttribute('data-filter'));
            });
        });

        // Contact form
        document.getElementById('contact-form').addEventListener('submit', (e) => this.handleContactSubmit(e));

        // Carousel controls
        const carousel = document.getElementById('hero-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', () => this.pauseCarousel());
            carousel.addEventListener('mouseleave', () => this.startCarousel());
        }
    }

    // Carousel Functions
    initializeCarousel() {
        this.carouselItems = document.querySelectorAll('.carousel-item');
        this.carouselDots = document.querySelectorAll('.carousel-dot');
        
        if (this.carouselItems.length > 0) {
            this.showCarouselItem(0);
            this.startCarousel();
        }
    }

    showCarouselItem(index) {
        this.carouselItems.forEach(item => item.classList.remove('active'));
        this.carouselDots.forEach(dot => dot.classList.remove('active'));
        
        this.carouselItems[index].classList.add('active');
        this.carouselDots[index].classList.add('active');
        this.currentCarouselIndex = index;
    }

    nextCarousel() {
        let nextIndex = (this.currentCarouselIndex + 1) % this.carouselItems.length;
        this.showCarouselItem(nextIndex);
    }

    startCarousel() {
        this.stopCarousel();
        this.carouselInterval = setInterval(() => this.nextCarousel(), 5000);
    }

    pauseCarousel() {
        this.stopCarousel();
    }

    stopCarousel() {
        if (this.carouselInterval) {
            clearInterval(this.carouselInterval);
            this.carouselInterval = null;
        }
    }

    toggleSidebar(show) {
        const sidebar = document.getElementById('appSidebar');
        const overlay = document.getElementById('sidebarOverlay');
        
        if (typeof show === 'undefined') {
            show = !sidebar.classList.contains('active');
        }

        if (show) {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    navigateTo(screen) {
        // Update active menu item
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-screen') === screen) {
                item.classList.add('active');
            }
        });

        // Hide all screens
        document.querySelectorAll('.app-screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        const targetScreen = document.getElementById(`${screen}-screen`);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screen;
            
            // Scroll to top
            targetScreen.scrollTop = 0;
            
            // Update browser history
            history.pushState({ screen }, '', `#${screen}`);
        }
    }

    loadContent() {
        this.loadCourses();
        this.loadPlans();
        this.loadTestimonials();
        this.loadPlatformModules();
        this.initializeStats();
    }

    loadCourses() {
        const courses = [
            {
                id: 1,
                title: "Liderança Consciente",
                category: "lideranca",
                description: "Desenvolva habilidades de liderança com base em autoconhecimento e inteligência emocional.",
                price: "R$ 297",
                free: false,
                image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 2,
                title: "Comunicação Não Violenta",
                category: "desenvolvimento",
                description: "Aprenda a se comunicar de forma autêntica e empática em todos os contextos.",
                price: "R$ 197",
                free: false,
                image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 3,
                title: "Gestão de Mudanças",
                category: "empresarial",
                description: "Estratégias para liderar processos de transformação organizacional.",
                price: "R$ 347",
                free: false,
                image: "https://images.unsplash.com/photo-1552664688-cf412ec27db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 4,
                title: "Introdução à Teoria U",
                category: "lideranca",
                description: "Fundamentos da metodologia para inovação e liderança sistêmica.",
                price: "Gratuito",
                free: true,
                image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 5,
                title: "Desenvolvimento de Equipes",
                category: "empresarial",
                description: "Técnicas para construir times de alta performance e colaboração.",
                price: "R$ 247",
                free: false,
                image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            },
            {
                id: 6,
                title: "Mindfulness no Trabalho",
                category: "desenvolvimento",
                description: "Pratique atenção plena para melhorar foco e reduzir estresse.",
                price: "Gratuito",
                free: true,
                image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            }
        ];

        const container = document.getElementById('cursos-container');
        container.innerHTML = courses.map(course => `
            <div class="curso-card" data-category="${course.category}">
                <div class="curso-image">
                    <img src="${course.image}" alt="${course.title}" loading="lazy">
                    ${course.free ? '<div class="curso-badge gratuito">Gratuito</div>' : ''}
                </div>
                <div class="curso-content">
                    <div class="curso-category">${this.getCategoryName(course.category)}</div>
                    <h3 class="curso-title">${course.title}</h3>
                    <p class="curso-description">${course.description}</p>
                    <div class="curso-meta">
                        <span class="curso-price ${course.free ? 'curso-free' : ''}">${course.price}</span>
                        <span class="curso-duration"><i class="fas fa-clock"></i> 8h</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    getCategoryName(category) {
        const categories = {
            'lideranca': 'Liderança',
            'desenvolvimento': 'Desenvolvimento Pessoal',
            'empresarial': 'Empresarial',
            'gratuito': 'Gratuito'
        };
        return categories[category] || category;
    }

    filterCourses(filter) {
        const courses = document.querySelectorAll('.curso-card');
        courses.forEach(course => {
            if (filter === 'all' || course.getAttribute('data-category') === filter) {
                course.style.display = 'block';
            } else {
                course.style.display = 'none';
            }
        });
    }

    loadPlans() {
        const plans = [
            {
                name: "Básico",
                price: "R$ 97",
                period: "por mês",
                features: [
                    "Acesso a 5 cursos",
                    "Certificados digitais",
                    "Comunidade online",
                    "Suporte por email"
                ],
                featured: false
            },
            {
                name: "Premium",
                price: "R$ 197",
                period: "por mês",
                features: [
                    "Acesso a todos os cursos",
                    "Certificados digitais",
                    "Comunidade online",
                    "Suporte prioritário",
                    "Mentorias em grupo",
                    "Conteúdo exclusivo"
                ],
                featured: true
            },
            {
                name: "Empresarial",
                price: "Sob consulta",
                period: "personalizado",
                features: [
                    "Acesso ilimitado para equipe",
                    "Dashboard administrativo",
                    "Relatórios de progresso",
                    "Consultoria personalizada",
                    "Treinamentos in company"
                ],
                featured: false
            }
        ];

        const container = document.getElementById('planos-container');
        container.innerHTML = plans.map(plan => `
            <div class="plano-card ${plan.featured ? 'featured' : ''}">
                <div class="plano-header">
                    <h3 class="plano-name">${plan.name}</h3>
                    <div class="plano-price">${plan.price}</div>
                    <div class="plano-period">${plan.period}</div>
                </div>
                <ul class="plano-features">
                    ${plan.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                </ul>
                <button class="btn ${plan.featured ? 'btn-premium' : 'btn-success'} btn-block">
                    Começar Agora
                </button>
            </div>
        `).join('');
    }

    loadTestimonials() {
        const testimonials = [
            {
                text: "A Aha! Academy transformou minha forma de liderar. As metodologias são práticas e aplicáveis no dia a dia.",
                author: "Maria Silva",
                role: "Gerente de Projetos",
                company: "Tech Solutions",
                avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
            },
            {
                text: "Os cursos de comunicação não violenta melhoraram significativamente meus relacionamentos profissionais e pessoais.",
                author: "João Santos",
                role: "Coordenador",
                company: "Educa Brasil",
                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
            },
            {
                text: "Implementamos os treinamentos em toda a empresa e os resultados em engajamento foram impressionantes.",
                author: "Ana Costa",
                role: "Diretora de RH",
                company: "Inova Corp",
                avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
            }
        ];

        const container = document.getElementById('testimonials-container');
        container.innerHTML = testimonials.map(testimonial => `
            <div class="testimonial-card">
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="testimonial-author">
                    <div class="author-avatar">
                        <img src="${testimonial.avatar}" alt="${testimonial.author}">
                    </div>
                    <div class="author-info">
                        <h4>${testimonial.author}</h4>
                        <p>${testimonial.role} - ${testimonial.company}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    loadPlatformModules() {
        const modules = [
            {
                title: "Módulo 1: Fundamentos",
                lessons: [
                    { 
                        title: "Introdução à Liderança Consciente", 
                        duration: "15min", 
                        video: "https://www.youtube.com/embed/6C_-ICGrcPU",
                        description: "Conceitos fundamentais da liderança consciente e seus impactos na gestão de equipes."
                    },
                    { 
                        title: "Autoconhecimento e Liderança", 
                        duration: "20min", 
                        video: "https://www.youtube.com/embed/6C_-ICGrcPU",
                        description: "Como o autoconhecimento é a base para uma liderança eficaz e transformadora."
                    }
                ]
            },
            {
                title: "Módulo 2: Práticas",
                lessons: [
                    { 
                        title: "Escuta Ativa", 
                        duration: "18min", 
                        video: "https://www.youtube.com/embed/6C_-ICGrcPU",
                        description: "Técnicas para desenvolver a escuta ativa e melhorar a comunicação com a equipe."
                    },
                    { 
                        title: "Feedback Construtivo", 
                        duration: "22min", 
                        video: "https://www.youtube.com/embed/6C_-ICGrcPU",
                        description: "Como dar e receber feedback de maneira construtiva e produtiva."
                    }
                ]
            },
            {
                title: "Módulo 3: Aplicação",
                lessons: [
                    { 
                        title: "Comunicação Empática", 
                        duration: "25min", 
                        video: "https://www.youtube.com/embed/6C_-ICGrcPU",
                        description: "Desenvolvendo a empatia na comunicação para criar conexões mais autênticas."
                    },
                    { 
                        title: "Resolução de Conflitos", 
                        duration: "20min", 
                        video: "https://www.youtube.com/embed/6C_-ICGrcPU",
                        description: "Estratégias para mediar e resolver conflitos de forma pacífica e eficaz."
                    },
                    { 
                        title: "Liderança em Tempos de Mudança", 
                        duration: "30min", 
                        video: "https://www.youtube.com/embed/6C_-ICGrcPU",
                        description: "Como liderar equipes durante processos de transformação e adaptação."
                    }
                ]
            }
        ];

        const container = document.getElementById('module-list');
        container.innerHTML = modules.map(module => `
            <li class="module-section">
                <div class="module-title">${module.title}</div>
                <ul>
                    ${module.lessons.map((lesson, index) => `
                        <li class="module-item" data-video="${lesson.video}" data-description="${lesson.description}">
                            <div class="module-title">${lesson.title}</div>
                            <div class="module-duration">${lesson.duration}</div>
                        </li>
                    `).join('')}
                </ul>
            </li>
        `).join('');

        // Add lesson click handlers
        document.querySelectorAll('.module-item').forEach(item => {
            item.addEventListener('click', () => {
                document.querySelectorAll('.module-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                
                const title = item.querySelector('.module-title').textContent;
                const video = item.getAttribute('data-video');
                const description = item.getAttribute('data-description');
                this.showLesson(title, video, description);
            });
        });

        // Auto-select first lesson
        const firstLesson = document.querySelector('.module-item');
        if (firstLesson) {
            firstLesson.click();
        }
    }

    showLesson(title, videoUrl, description) {
        document.getElementById('video-placeholder').style.display = 'none';
        document.getElementById('video-player').style.display = 'block';
        document.getElementById('lesson-actions').style.display = 'flex';
        
        // Update YouTube video
        const videoContainer = document.getElementById('youtube-video');
        videoContainer.innerHTML = `
            <iframe 
                src="${videoUrl}" 
                title="${title}"
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        `;
        
        document.getElementById('lesson-title').textContent = title;
        document.getElementById('lesson-description').textContent = description;
    }

    initializeStats() {
        // Animate counting numbers
        const counters = document.querySelectorAll('[data-count]');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 16);
        });
    }

    async handleContactSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Simulate form submission
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Show success message
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        
        // Reset form
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }

    initializeComponents() {
        // Handle browser back/forward
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.screen) {
                this.navigateTo(e.state.screen);
            }
        });

        // Initialize plan buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.plano-card .btn')) {
                this.navigateTo('planos');
            }
        });
    }

    hideLoading() {
        const loading = document.getElementById('loading');
        setTimeout(() => {
            loading.style.opacity = '0';
            setTimeout(() => {
                loading.style.display = 'none';
            }, 500);
        }, 1000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AhaApp();
});

// Service Worker registration for PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}