// script.js pour le site CitéSolidaire Rennes

document.addEventListener('DOMContentLoaded', function() {
    // Fonctions communes à toutes les pages
    
    // Gestion du menu mobile (si nécessaire)
    setupMobileMenu();
    
    // Animation des cartes au scroll
    setupScrollAnimations();
    
    // Fonctions spécifiques à certaines pages
    if (document.querySelector('.event-filters')) {
        setupEventFilters();
    }
    
    if (document.getElementById('volunteer-form')) {
        setupVolunteerForm();
    }
    
    if (document.getElementById('donation-form')) {
        setupDonationForm();
    }
    
    if (document.getElementById('story-form')) {
        setupStoryForm();
    }
});

// Configuration du menu mobile
function setupMobileMenu() {
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰ Menu';
    menuToggle.style.display = 'none';
    
    const nav = document.querySelector('nav');
    if (nav) {
        nav.parentNode.insertBefore(menuToggle, nav);
        
        // Vérification de la taille de l'écran
        function checkScreenSize() {
            if (window.innerWidth <= 768) {
                menuToggle.style.display = 'block';
                nav.style.display = 'none';
            } else {
                menuToggle.style.display = 'none';
                nav.style.display = 'block';
            }
        }
        
        // Écouteur d'événement pour le bouton menu
        menuToggle.addEventListener('click', function() {
            if (nav.style.display === 'none' || !nav.style.display) {
                nav.style.display = 'block';
                menuToggle.innerHTML = '✕ Fermer';
            } else {
                nav.style.display = 'none';
                menuToggle.innerHTML = '☰ Menu';
            }
        });
        
        // Vérification initiale et au redimensionnement
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
    }
}

// Animation des éléments au scroll
function setupScrollAnimations() {
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.action-card, .testimonial-card, .event-card, .way');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initialisation des styles pour l'animation
    const animatedElements = document.querySelectorAll('.action-card, .testimonial-card, .event-card, .way');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Déclenchement initial et au scroll
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
}

// Filtrage des événements
function setupEventFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const eventCards = document.querySelectorAll('.event-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filtrer les cartes d'événements
            eventCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Gestion du formulaire de bénévolat
function setupVolunteerForm() {
    const form = document.getElementById('volunteer-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validation simple
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        let isValid = true;
        
        if (!name.value.trim()) {
            showError(name, 'Veuillez entrer votre nom');
            isValid = false;
        }
        
        if (!email.value.trim() || !validateEmail(email.value)) {
            showError(email, 'Veuillez entrer une adresse email valide');
            isValid = false;
        }
        
        if (isValid) {
            // Envoyer le formulaire (simulation)
            showSuccessMessage('Merci pour votre inscription ! Nous vous contacterons bientôt.');
            form.reset();
        }
    });
}

// Gestion du formulaire de don
function setupDonationForm() {
    const form = document.getElementById('donation-form');
    const amountInput = document.getElementById('amount');
    
    // Suggestions de montants
    const amountSuggestions = [10, 30, 50, 100];
    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'amount-suggestions';
    
    amountSuggestions.forEach(amount => {
        const suggestion = document.createElement('button');
        suggestion.type = 'button';
        suggestion.className = 'amount-suggestion';
        suggestion.textContent = `${amount}€`;
        suggestion.addEventListener('click', function() {
            amountInput.value = amount;
        });
        suggestionsContainer.appendChild(suggestion);
    });
    
    amountInput.parentNode.appendChild(suggestionsContainer);
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validation
        const amount = document.getElementById('amount');
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        let isValid = true;
        
        if (!amount.value || parseFloat(amount.value) <= 0) {
            showError(amount, 'Veuillez entrer un montant valide');
            isValid = false;
        }
        
        if (!name.value.trim()) {
            showError(name, 'Veuillez entrer votre nom');
            isValid = false;
        }
        
        if (!email.value.trim() || !validateEmail(email.value)) {
            showError(email, 'Veuillez entrer une adresse email valide');
            isValid = false;
        }
        
        if (isValid) {
            // Simulation d'envoi de don
            showSuccessMessage(`Merci pour votre don de ${amount.value}€ ! Un email de confirmation vous a été envoyé.`);
            form.reset();
        }
    });
}

// Gestion du formulaire de témoignage
function setupStoryForm() {
    const form = document.getElementById('story-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validation
        const storyText = document.getElementById('story-text');
        const consent = document.getElementById('story-consent');
        let isValid = true;
        
        if (!storyText.value.trim()) {
            showError(storyText, 'Veuillez partager votre témoignage');
            isValid = false;
        }
        
        if (!consent.checked) {
            showError(consent, 'Vous devez accepter la publication de votre témoignage');
            isValid = false;
        }
        
        if (isValid) {
            showSuccessMessage('Merci pour votre témoignage ! Il sera publié après modération.');
            form.reset();
        }
    });
}

// Fonction de validation d'email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Affichage des erreurs de formulaire
function showError(input, message) {
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;
    
    // Supprimer les erreurs existantes
    let error = formGroup.querySelector('.error-message');
    if (!error) {
        error = document.createElement('div');
        error.className = 'error-message';
        formGroup.appendChild(error);
    }
    
    error.textContent = message;
    input.style.borderColor = '#ff6b6b';
    
    // Supprimer l'erreur après correction
    input.addEventListener('input', function() {
        error.textContent = '';
        input.style.borderColor = '#ddd';
    }, { once: true });
}

// Affichage des messages de succès
function showSuccessMessage(message) {
    // Supprimer les messages existants
    const existingMessages = document.querySelectorAll('.success-message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.textContent = message;
    
    // Style du message
    messageDiv.style.padding = '1rem';
    messageDiv.style.backgroundColor = '#4caf50';
    messageDiv.style.color = 'white';
    messageDiv.style.borderRadius = '4px';
    messageDiv.style.margin = '1rem 0';
    messageDiv.style.textAlign = 'center';
    messageDiv.style.animation = 'fadeIn 0.5s ease';
    
    // Ajouter le message au début du formulaire ou de la section
    const form = document.querySelector('form') || document.querySelector('section');
    form.insertBefore(messageDiv, form.firstChild);
    
    // Disparaître après 5 secondes
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => messageDiv.remove(), 500);
    }, 5000);
}

// Ajout des animations CSS via JavaScript
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(-20px); }
        }
        
        .amount-suggestions {
            display: flex;
            gap: 0.5rem;
            margin: 0.5rem 0;
            flex-wrap: wrap;
        }
        
        .amount-suggestion {
            background: #f0f0f0;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 4px;
            cursor: pointer;
            transition: background 0.3s ease;
        }
        
        .amount-suggestion:hover {
            background: #e0e0e0;
        }
        
        .error-message {
            color: #ff6b6b;
            font-size: 0.8rem;
            margin-top: 0.25rem;
        }
    `;
    document.head.appendChild(style);
}

// Ajouter les styles d'animation au chargement
addAnimationStyles();

// Galerie photo lightbox
function setupGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item, .event-gallery img');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.tagName === 'IMG' ? this.src : this.querySelector('img').src;
            const caption = this.tagName === 'IMG' ? this.alt : this.querySelector('.gallery-caption').textContent;
            
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="close-lightbox">&times;</span>
                    <img src="${imgSrc}" alt="${caption}">
                    <div class="lightbox-caption">${caption}</div>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            
            const closeBtn = lightbox.querySelector('.close-lightbox');
            closeBtn.addEventListener('click', () => {
                lightbox.remove();
            });
            
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.remove();
                }
            });
        });
    });
}

// Ajoutez cette ligne dans DOMContentLoaded
setupGalleryLightbox();