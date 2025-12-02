// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll with offset for fixed header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    }

    lastScroll = currentScroll;
});


// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Fecha todos os itens
        faqItems.forEach(faq => {
            faq.classList.remove('active');
        });
        
        // Abre apenas o item clicado (se não estava ativo)
        if (!isActive) {
            item.classList.add('active');
        }
    });
});


// Contact Form
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        let isValid = true;
        
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('has-error');
        });
        
        if (formData.name.trim().length < 3) {
            showError('name', 'Nome deve ter pelo menos 3 caracteres');
            isValid = false;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showError('email', 'E-mail inválido');
            isValid = false;
        }
        
        if (!formData.subject) {
            showError('subject', 'Selecione um assunto');
            isValid = false;
        }
        
        if (formData.message.trim().length < 10) {
            showError('message', 'Mensagem deve ter pelo menos 10 caracteres');
            isValid = false;
        }
        
        if (isValid) {
            showSuccessMessage();
            console.log('Formulário enviado:', formData);
            contactForm.reset();
            alert(`Obrigado, ${formData.name}! Sua mensagem foi enviada.`);
        }
    });
    
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    
    field.classList.add('error');
    formGroup.classList.add('has-error');
    
    let errorMsg = formGroup.querySelector('.error-message');
    if (!errorMsg) {
        errorMsg = document.createElement('span');
        errorMsg.className = 'error-message';
        formGroup.appendChild(errorMsg);
    }
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
}

function validateField(field) {
    const formGroup = field.closest('.form-group');
    const errorMsg = formGroup.querySelector('.error-message');
    
    let isValid = true;
    let message = '';
    
    if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
        message = 'Este campo é obrigatório';
    } else if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            message = 'E-mail inválido';
        }
    } else if (field.id === 'name' && field.value.trim().length < 3) {
        isValid = false;
        message = 'Nome deve ter pelo menos 3 caracteres';
    } else if (field.id === 'message' && field.value.trim().length < 10) {
        isValid = false;
        message = 'Mensagem deve ter pelo menos 10 caracteres';
    }
    
    if (!isValid) {
        field.classList.add('error');
        formGroup.classList.add('has-error');
        if (errorMsg) {
            errorMsg.textContent = message;
            errorMsg.style.display = 'block';
        }
    } else {
        field.classList.remove('error');
        formGroup.classList.remove('has-error');
        if (errorMsg) {
            errorMsg.style.display = 'none';
        }
    }
    
    return isValid;
}

function showSuccessMessage() {
    const formWrapper = document.querySelector('.contact-form-wrapper');
    
    let successMsg = formWrapper.querySelector('.form-success-message');
    if (!successMsg) {
        successMsg = document.createElement('div');
        successMsg.className = 'form-success-message';
        successMsg.textContent = 'Mensagem enviada com sucesso!';
        formWrapper.insertBefore(successMsg, contactForm);
    }
    
    successMsg.classList.add('show');
    
    setTimeout(() => {
        successMsg.classList.remove('show');
    }, 5000);
}


// Phone mask
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 11) {
            value = value.slice(0, 11);
        }
        
        if (value.length > 6) {
            value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
        } else if (value.length > 2) {
            value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
        } else if (value.length > 0) {
            value = value.replace(/(\d{0,2})/, '($1');
        }
        
        e.target.value = value;
    });
}


// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    if (email) {
        alert(`Obrigado por se inscrever! Você receberá novidades em: ${email}`);
        newsletterForm.reset();
    }
});


// Intersection Observer animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

const animateElements = document.querySelectorAll('.coffee-item, .insight-card, .menu-item, .gallery-item, .store-item'); // Adicionado .store-item
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});


// Parallax Hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});


// Coffee ripple
const coffeeItems = document.querySelectorAll('.coffee-item');

coffeeItems.forEach(item => {
    item.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});


// Gallery lightbox
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.classList.add('lightbox');
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${img.src}" alt="${img.alt}">
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            lightbox.classList.add('active');
        }, 10);
        
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.addEventListener('click', () => {
            closeLightbox(lightbox);
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox(lightbox);
            }
        });
    });
});

function closeLightbox(lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
        lightbox.remove();
    }, 300);
}


// Lightbox Styles (mantido, pois foi adicionado dinamicamente no original)
const lightboxStyles = document.createElement('style');
lightboxStyles.textContent = `
    .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .lightbox.active {
        opacity: 1;
    }
    
    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
    }
    
    .lightbox-content img {
        max-width: 100%;
        max-height: 90vh;
        object-fit: contain;
        border-radius: 10px;
    }
    
    .lightbox-close {
        position: absolute;
        top: -40px;
        right: 0;
        font-size: 40px;
        color: white;
        cursor: pointer;
        transition: transform 0.3s ease;
    }
    
    .lightbox-close:hover {
        transform: scale(1.2);
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(127, 169, 155, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(lightboxStyles);


// Section reveal
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

const sectionsList = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

sectionsList.forEach(section => {
    sectionObserver.observe(section);
});


// Active nav link
window.addEventListener('scroll', () => {
    let current = '';
    sectionsList.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});


// Add active link style
const activeLinkStyle = document.createElement('style');
activeLinkStyle.textContent = `
    .nav-menu a.active {
        color: var(--accent-color);
        position: relative;
    }
    
    .nav-menu a.active::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 0;
        width: 100%;
        height: 2px;
        background: var(--accent-color);
    }
`;
document.head.appendChild(activeLinkStyle);

// ----------------------------------------------------------------
// NOVO: Lógica da Loja e Carrinho de Compras
// ----------------------------------------------------------------

let cart = [];

const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout-button');
const emptyCartMessage = document.querySelector('.empty-cart-message');

// Função para formatar o preço
function formatPrice(price) {
    return `R$ ${parseFloat(price).toFixed(2).replace('.', ',')}`;
}

// Função para renderizar o carrinho
function renderCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        checkoutButton.disabled = true;
    } else {
        emptyCartMessage.style.display = 'none';
        checkoutButton.disabled = false;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const cartItemDiv = document.createElement('div');
            cartItemDiv.classList.add('cart-item');
            cartItemDiv.innerHTML = `
                <div class="cart-item-info">
                    <span>${item.name}</span>
                    <span>${item.quantity} x ${formatPrice(item.price)}</span>
                </div>
                <div class="cart-item-actions">
                    <button class="decrease-quantity" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-quantity" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">&times;</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItemDiv);
        });
    }

    cartTotalElement.textContent = formatPrice(total);
    
    // Adiciona listeners para os botões do carrinho
    document.querySelectorAll('.increase-quantity').forEach(button => {
        button.addEventListener('click', increaseQuantity);
    });
    document.querySelectorAll('.decrease-quantity').forEach(button => {
        button.addEventListener('click', decreaseQuantity);
    });
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', removeItem);
    });
}

// Função para adicionar item ao carrinho
function addToCart(event) {
    const clickedElement = event.target;
    
    // O elemento clicado deve ser o .price, e o pai dele é o .menu-item-header, e o pai deste é o .menu-item
    const itemElement = clickedElement.closest('.menu-item');
    
    // Adicionando uma verificação de segurança caso o elemento não seja encontrado
    if (!itemElement) {
        console.error('Elemento .menu-item não encontrado para o elemento clicado.');
        return;
    }
    
    const id = itemElement.dataset.id;
    const name = itemElement.dataset.name;
    const price = parseFloat(itemElement.dataset.price);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    
    renderCart();
    alert(`${name} adicionado ao carrinho!`);
}

// Função para aumentar a quantidade
function increaseQuantity(event) {
    const id = event.target.dataset.id;
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += 1;
        renderCart();
    }
}

// Função para diminuir a quantidade
function decreaseQuantity(event) {
    const id = event.target.dataset.id;
    const itemIndex = cart.findIndex(i => i.id === id);
    
    if (itemIndex !== -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1;
        } else {
            cart.splice(itemIndex, 1); // Remove se a quantidade for 1
        }
        renderCart();
    }
}

// Função para remover item
function removeItem(event) {
    const id = event.target.dataset.id;
    const itemIndex = cart.findIndex(i => i.id === id);
    
    if (itemIndex !== -1) {
        cart.splice(itemIndex, 1);
        renderCart();
    }
}

// Event listeners para os itens do Menu
// Usando delegação de eventos no container do menu para acionar ao clicar no preço
const menuSection = document.getElementById('menu');
if (menuSection) {
    menuSection.addEventListener('click', (event) => {
        // Verifica se o clique foi no elemento de preço
        if (event.target.classList.contains('price')) {
            addToCart(event);
        }
    });
}

// Event listener para o botão "Finalizar Compra"
checkoutButton.addEventListener('click', () => {
    if (cart.length > 0) {
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        alert(`Finalizando compra. Total a pagar: ${formatPrice(total)}. (Esta é uma simulação)`);
        cart = []; // Limpa o carrinho após a "compra"
        renderCart();
    }
});

// Inicializa o carrinho ao carregar a página
document.addEventListener('DOMContentLoaded', renderCart);

console.log('La Belle Coffee - script carregado com Loja e Carrinho!');
