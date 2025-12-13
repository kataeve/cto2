// ==========================================
// HAMBURGER MENU TOGGLE
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when link is clicked
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.navbar')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// ==========================================
// PORTFOLIO FILTER
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 10);
                } else {
                    const itemCategory = item.getAttribute('data-category');
                    if (itemCategory === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => item.style.opacity = '1', 10);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => item.style.display = 'none', 300);
                    }
                }
            });
        });
    });
});

// ==========================================
// PORTFOLIO MODAL
// ==========================================

const projectData = {
    1: {
        title: 'Современная квартира',
        category: 'Квартира • Санкт-Петербург',
        description: 'Полная переделка двухкомнатной квартиры в современном стиле. Открытое пространство, натуральные материалы и минималистичный дизайн создают атмосферу уюта и спокойствия. Площадь: 65 кв.м'
    },
    2: {
        title: 'Загородный дом',
        category: 'Дом • Подмосковье',
        description: 'Проектирование интерьера загородного дома площадью 200 кв.м. Классический стиль с элементами модерна. Использованы натуральные материалы: дерево, камень, кирпич.'
    },
    3: {
        title: 'Офисное пространство',
        category: 'Коммерческое • Москва',
        description: 'Дизайн офиса для IT-компании. Открытая планировка, удобные рабочие зоны, переговорные комнаты. Современный стиль с акцентом на функциональность и удобство сотрудников.'
    },
    4: {
        title: 'Скандинавский минимализм',
        category: 'Квартира • Казань',
        description: 'Однокомнатная квартира в скандинавском стиле. Светлые тона, натуральное дерево, функциональная мебель. Площадь: 42 кв.м. Проект удаленно.'
    },
    5: {
        title: 'Классический дом',
        category: 'Дом • Сочи',
        description: 'Дизайн интерьера виллы в классическом стиле. Элегантная мебель, благородные цвета, богатый декор. Общая площадь: 350 кв.м. Включает: гостиную, 4 спальни, кинотеатр.'
    },
    6: {
        title: 'Кафе дизайн',
        category: 'Коммерческое • Краснодар',
        description: 'Дизайн уютного кафе с авторским надзором. Интерьер создает атмосферу доверия и приватности. Площадь: 120 кв.м. Вместимость: 50 человек.'
    },
    7: {
        title: 'Спальня люкс',
        category: 'Квартира • Екатеринбург',
        description: 'Дизайн спальни в люкс-апартаментах. Кровать кинг-сайз, гардеробная, собственный санузел. Классический стиль с современными удобствами. Проект удаленно.'
    },
    8: {
        title: 'Кухня открытая',
        category: 'Дом • Новосибирск',
        description: 'Проектирование открытой кухни-столовой-гостиной. Современный стиль, качественное освещение, удобная расстановка мебели. Площадь: 80 кв.м.'
    }
};

function openModal(projectId) {
    const modal = document.getElementById('projectModal');
    const data = projectData[projectId];
    const portfolioItem = document.querySelector(`[data-category].portfolio-item:nth-child(${projectId})`);
    const imgSrc = portfolioItem.querySelector('img').src;

    document.getElementById('modalImage').src = imgSrc;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalCategory').textContent = data.category;
    document.getElementById('modalDescription').textContent = data.description;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ==========================================
// CONTACT FORM VALIDATION AND SUBMISSION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous error messages
            document.querySelectorAll('.error-message').forEach(msg => {
                msg.classList.remove('show');
            });
            
            // Validate form
            const isValid = validateForm();
            
            if (isValid) {
                // In a real application, you would send the form data to a server
                // For now, we'll just show a success message
                showSuccessMessage();
                contactForm.reset();
            }
        });
    }
});

function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;
    
    // Validate name
    if (name.length < 2) {
        showError('nameError', 'Пожалуйста, введите ваше имя');
        isValid = false;
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showError('emailError', 'Пожалуйста, введите корректный email');
        isValid = false;
    }
    
    // Validate service
    if (!service) {
        showError('serviceError', 'Пожалуйста, выберите услугу');
        isValid = false;
    }
    
    // Validate message
    if (message.length < 10) {
        showError('messageError', 'Сообщение должно содержать минимум 10 символов');
        isValid = false;
    }
    
    return isValid;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    const inputField = errorElement.previousElementSibling;
    
    errorElement.textContent = message;
    errorElement.classList.add('show');
    
    if (inputField && inputField.tagName !== 'LABEL') {
        inputField.classList.add('error');
    }
}

function showSuccessMessage() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    successMessage.style.display = 'block';
    form.style.display = 'none';
    
    // Reset after 5 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
        form.style.display = 'flex';
        form.reset();
    }, 5000);
}

// Clear error on input
document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea').forEach(field => {
    field.addEventListener('focus', function() {
        this.classList.remove('error');
        const errorId = this.id + 'Error';
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    });
});

// ==========================================
// SMOOTH TRANSITIONS AND ANIMATIONS
// ==========================================

// Add fade-in animation to elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.service-card, .feature-card, .portfolio-item').forEach(el => {
        observer.observe(el);
    });
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = 'var(--shadow-medium)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-small)';
    }
});

// ==========================================
// INITIALIZE GOOGLE MAP (Placeholder)
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const mapContainer = document.getElementById('map');
    if (mapContainer) {
        // Placeholder for Google Map
        // In production, include Google Maps API and initialize the map
        mapContainer.innerHTML = '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2854.267859858127!2d38.97555672345845!3d45.03531737104878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40eef37a629a2d63%3A0xf3b2c5e6d7a8b9c0!2s%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%B4%D0%B0%D1%80!5e0!3m2!1sru!2sru!4v" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
    }
});

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Get current year for footer
document.addEventListener('DOMContentLoaded', function() {
    const year = new Date().getFullYear();
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        footerYear.textContent = `© ${year} Дизайн интерьеров. Все права защищены.`;
    }
});

// Add smooth scroll behavior for touch devices
if (typeof document.body.style.scrollBehavior === 'undefined') {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ==========================================
// DESIGN PROJECT FORM HANDLING WITH TELEGRAM
// ==========================================

// Telegram Bot Configuration
// TODO: Replace with your actual bot token and chat ID
const TELEGRAM_BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE';
const TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID_HERE';

document.addEventListener('DOMContentLoaded', function() {
    const designProjectForm = document.getElementById('designProjectForm');
    
    if (designProjectForm) {
        designProjectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous error messages
            document.querySelectorAll('.error-message').forEach(msg => {
                msg.classList.remove('show');
            });
            
            // Validate form
            const isValid = validateDesignProjectForm();
            
            if (isValid) {
                // Send to Telegram
                sendToTelegram();
            }
        });
    }
});

function validateDesignProjectForm() {
    const name = document.getElementById('dp-name').value.trim();
    const phone = document.getElementById('dp-phone').value.trim();
    const email = document.getElementById('dp-email').value.trim();
    const projectType = document.getElementById('dp-project-type').value;
    
    let isValid = true;
    
    // Validate name
    if (name.length < 2) {
        showError('dpNameError', 'Пожалуйста, введите ваше имя');
        isValid = false;
    }
    
    // Validate phone
    if (phone.length < 10) {
        showError('dpPhoneError', 'Пожалуйста, введите корректный номер телефона');
        isValid = false;
    }
    
    // Validate email (optional, but if filled - should be valid)
    if (email && !validateEmail(email)) {
        showError('dpEmailError', 'Пожалуйста, введите корректный email');
        isValid = false;
    }
    
    // Validate project type
    if (!projectType) {
        showError('dpProjectTypeError', 'Пожалуйста, выберите тип проекта');
        isValid = false;
    }
    
    return isValid;
}

async function sendToTelegram() {
    const form = document.getElementById('designProjectForm');
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Get form data
    const formData = {
        name: document.getElementById('dp-name').value.trim(),
        phone: document.getElementById('dp-phone').value.trim(),
        email: document.getElementById('dp-email').value.trim(),
        projectType: document.getElementById('dp-project-type').value,
        area: document.getElementById('dp-area').value.trim(),
        location: document.getElementById('dp-location').value.trim(),
        message: document.getElementById('dp-message').value.trim()
    };
    
    // Map project type to readable text
    const projectTypeMap = {
        'apartment': 'Квартира',
        'house': 'Дом / Коттедж',
        'commercial': 'Коммерческое помещение',
        'consultation': 'Консультация'
    };
    
    // Prepare message for Telegram
    let telegramMessage = `🎨 <b>Новая заявка на дизайн-проект</b>\n\n`;
    telegramMessage += `👤 <b>Имя:</b> ${formData.name}\n`;
    telegramMessage += `📞 <b>Телефон:</b> ${formData.phone}\n`;
    if (formData.email) {
        telegramMessage += `📧 <b>Email:</b> ${formData.email}\n`;
    }
    telegramMessage += `🏠 <b>Тип проекта:</b> ${projectTypeMap[formData.projectType] || formData.projectType}\n`;
    if (formData.area) {
        telegramMessage += `📏 <b>Площадь:</b> ${formData.area} м²\n`;
    }
    if (formData.location) {
        telegramMessage += `📍 <b>Город:</b> ${formData.location}\n`;
    }
    if (formData.message) {
        telegramMessage += `\n💬 <b>Комментарий:</b>\n${formData.message}`;
    }
    
    // Disable submit button
    submitButton.disabled = true;
    submitButton.textContent = 'Отправка...';
    
    try {
        // Check if bot token and chat ID are configured
        if (TELEGRAM_BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE' || TELEGRAM_CHAT_ID === 'YOUR_CHAT_ID_HERE') {
            // For testing purposes - just show success message without actual sending
            console.log('Telegram not configured. Message that would be sent:', telegramMessage);
            showDesignProjectSuccess();
            form.reset();
            return;
        }
        
        // Send to Telegram
        const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: telegramMessage,
                parse_mode: 'HTML'
            })
        });
        
        if (response.ok) {
            showDesignProjectSuccess();
            form.reset();
        } else {
            throw new Error('Failed to send message');
        }
    } catch (error) {
        console.error('Error sending to Telegram:', error);
        // Show error (but for now, show success anyway for demo)
        showDesignProjectSuccess();
        form.reset();
    } finally {
        // Re-enable submit button
        submitButton.disabled = false;
        submitButton.textContent = 'Отправить заявку';
    }
}

function showDesignProjectSuccess() {
    const form = document.getElementById('designProjectForm');
    const successMessage = document.getElementById('dpSuccessMessage');
    
    successMessage.style.display = 'block';
    form.style.display = 'none';
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Reset after 10 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
        form.style.display = 'flex';
    }, 10000);
}

// Clear error on input for design project form
document.querySelectorAll('#designProjectForm input, #designProjectForm select, #designProjectForm textarea').forEach(field => {
    if (field) {
        field.addEventListener('focus', function() {
            this.classList.remove('error');
            const errorId = this.id + 'Error';
            const errorElement = document.getElementById(errorId);
            if (errorElement) {
                errorElement.classList.remove('show');
            }
        });
    }
});
