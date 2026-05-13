// ============================
// NEMONA LETA WEBSITE JAVASCRIPT
// ============================

// Sample Properties Database
const properties = [
    {
        id: 1,
        name: 'ቦሌ አፓርታማ',
        type: 'apartment',
        location: 'ቦሌ',
        price: 25000,
        bedrooms: 2,
        bathrooms: 1,
        area: 85,
        description: 'ሰፊ እና ዘመናዊ አፓርታማ ምድብ ሁለት 침실ና ሳሎን ጋር',
        icon: 'fas fa-home'
    },
    {
        id: 2,
        name: 'ካሳንቺስ ቪላ',
        type: 'villa',
        location: 'ካሳንቺስ',
        price: 55000,
        bedrooms: 3,
        bathrooms: 2,
        area: 150,
        description: 'ምርጥ ቪላ ለቢሮ ወይም ለቤት ከኦዲዩ ወለል ጋር',
        icon: 'fas fa-building'
    },
    {
        id: 3,
        name: 'ኔፎ ሊስት አፓርታማ',
        type: 'apartment',
        location: 'ኔፎ',
        price: 32000,
        bedrooms: 2,
        bathrooms: 2,
        area: 95,
        description: 'ከበለስ አህድ ጣዖት ያላት አፓርታማ',
        icon: 'fas fa-home'
    },
    {
        id: 4,
        name: 'ያርቦ ቢሮ',
        type: 'office',
        location: 'ያርቦ',
        price: 45000,
        bedrooms: 0,
        bathrooms: 2,
        area: 120,
        description: 'ለመጠምጠም ሥራ ተስተካክሎ የተሰናጨ ቢሮ',
        icon: 'fas fa-briefcase'
    },
    {
        id: 5,
        name: 'ራስ ባጃጅ መሬት',
        type: 'land',
        location: 'ራስ ባጃጅ',
        price: 75000,
        bedrooms: 0,
        bathrooms: 0,
        area: 500,
        description: 'ሰፊ መሬት አዲስ ወለድ ይሠራ',
        icon: 'fas fa-tree'
    },
    {
        id: 6,
        name: 'አያ ጀንስ ጆንካ ቪላ',
        type: 'villa',
        location: 'አያ ጀንስ',
        price: 65000,
        bedrooms: 4,
        bathrooms: 3,
        area: 180,
        description: 'ከድጋፍ የሚሰጥ የግንባታ ቪላ',
        icon: 'fas fa-building'
    },
    {
        id: 7,
        name: 'ጭራ አንዴ አፓርታማ',
        type: 'apartment',
        location: 'ጭራ',
        price: 28000,
        bedrooms: 1,
        bathrooms: 1,
        area: 65,
        description: 'ትንሽ ነገር ግን ምቹ አፓርታማ',
        icon: 'fas fa-home'
    },
    {
        id: 8,
        name: 'ሶዴ ልስት ቢሮ',
        type: 'office',
        location: 'ሶዴ',
        price: 50000,
        bedrooms: 0,
        bathrooms: 3,
        area: 140,
        description: 'ከናቴገኗት ቢሮ በተሻለ አቤታ',
        icon: 'fas fa-briefcase'
    }
];

// ============================
// INITIALIZATION
// ============================

document.addEventListener('DOMContentLoaded', function() {
    renderProperties(properties);
    setupEventListeners();
});

// ============================
// RENDER PROPERTIES
// ============================

function renderProperties(propertiesToRender) {
    const propertiesGrid = document.getElementById('propertiesGrid');
    
    if (propertiesToRender.length === 0) {
        propertiesGrid.innerHTML = '<div class="no-results">ምንም ቤቶች አልተገኙም. እባክዎ ሙያተኛ ምክር ይጠይቁ.</div>';
        return;
    }

    propertiesGrid.innerHTML = propertiesToRender.map(property => `
        <div class="property-card">
            <div class="property-image">
                <i class="${property.icon}"></i>
                <span class="property-type-badge">${getPropertyTypeLabel(property.type)}</span>
            </div>
            <div class="property-content">
                <h3>${property.name}</h3>
                <div class="property-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${property.location}</span>
                </div>
                <p class="property-description">${property.description}</p>
                
                <div class="property-specs">
                    ${property.bedrooms > 0 ? `<div class="property-spec"><i class="fas fa-bed"></i>${property.bedrooms}</div>` : ''}
                    ${property.bathrooms > 0 ? `<div class="property-spec"><i class="fas fa-bath"></i>${property.bathrooms}</div>` : ''}
                    <div class="property-spec"><i class="fas fa-expand"></i>${property.area}m²</div>
                </div>
                
                <div class="property-price">
                    ${property.price.toLocaleString()} ETB
                    <div class="property-price-small">ወር</div>
                </div>
                
                <div class="property-buttons">
                    <button class="contact-btn" onclick="contactProperty(${property.id})">ଯୋଗାଯୋଗ</button>
                    <button class="whatsapp-btn" onclick="whatsappProperty(${property.id})" title="WhatsApp">
                        <i class="fab fa-whatsapp"></i> WhatsApp
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================
// FILTER & SEARCH FUNCTIONS
// ============================

function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const priceFilter = document.getElementById('priceFilter');
    const typeFilter = document.getElementById('typeFilter');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const form = document.getElementById('websiteForm');

    // Search and filter listeners
    searchInput.addEventListener('input', filterProperties);
    priceFilter.addEventListener('change', filterProperties);
    typeFilter.addEventListener('change', filterProperties);

    // Hamburger menu
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when link clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Form submission
    form.addEventListener('submit', handleFormSubmit);
}

function filterProperties() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const priceRange = document.getElementById('priceFilter').value;
    const propertyType = document.getElementById('typeFilter').value;

    const filtered = properties.filter(property => {
        // Search filter
        const matchesSearch = property.name.toLowerCase().includes(searchQuery) ||
                             property.location.toLowerCase().includes(searchQuery) ||
                             property.description.toLowerCase().includes(searchQuery);

        // Price filter
        let matchesPrice = true;
        if (priceRange) {
            const [min, max] = priceRange.split('-').map(Number);
            matchesPrice = property.price >= min && property.price <= max;
        }

        // Type filter
        const matchesType = !propertyType || property.type === propertyType;

        return matchesSearch && matchesPrice && matchesType;
    });

    renderProperties(filtered);
}

// ============================
// CONTACT FUNCTIONS
// ============================

function contactProperty(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    const phone = '251913445026';
    const message = `ሰላም! ${property.name} (${property.location}) ስለ ያለ ችግር ሙያተኛ ምክር ይፈልጋለሁ።`;
    
    // Phone call
    window.location.href = `tel:+${phone}`;
}

function whatsappProperty(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    const phone = '251917648933';
    const message = encodeURIComponent(`ሰላም! ${property.name} (${property.location}, ${property.price} ETB/ወር) ስለ ያለ ችግር ፈልጋለሁ።`);
    
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

// ============================
// FORM VALIDATION
// ============================

function handleFormSubmit(e) {
    e.preventDefault();

    // Get form values
    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const propertyType = document.getElementById('propertyType').value;
    const location = document.getElementById('location').value.trim();
    const price = document.getElementById('price').value;
    const description = document.getElementById('description').value.trim();

    // Clear previous errors
    clearErrors();

    // Validate
    let isValid = true;

    if (fullName.length < 3) {
        showError('nameError', 'ስምዎ ቢያንስ 3 ፈርሪት መሆን አለበት');
        isValid = false;
    }

    if (!isValidPhone(phone)) {
        showError('phoneError', 'ስልክ ቁጥር ትክክል አይደለም');
        isValid = false;
    }

    if (description.length < 10) {
        showError('descError', 'ገለጻ ቢያንስ 10 ፈርሪት መሆን አለበት');
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Show success message
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = '✓ መረጃዎ በተሳካ ሁኔታ ተላክሎ ነው! ቀጥሎ ግንኙነት እንፍጠር።';
    formMessage.className = 'form-message success';

    // Reset form
    setTimeout(() => {
        document.getElementById('websiteForm').reset();
        formMessage.textContent = '';
        formMessage.className = '';
    }, 3000);

    // Log data (in real app, send to backend)
    console.log({
        fullName,
        phone,
        email,
        propertyType,
        location,
        price,
        description,
        timestamp: new Date().toLocaleString('am-ET')
    });
}

function isValidPhone(phone) {
    const phoneRegex = /^[0-9+\-\s()]+$/;
    return phoneRegex.test(phone) && phone.length >= 9;
}

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.classList.add('show');
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
        el.classList.remove('show');
    });
}

// ============================
// UTILITY FUNCTIONS
// ============================

function getPropertyTypeLabel(type) {
    const labels = {
        'apartment': 'አፓርታማ',
        'villa': 'ቪላ',
        'office': 'ቢሮ',
        'land': 'መሬት'
    };
    return labels[type] || type;
}

// Smooth scroll behavior (already in CSS, but ensure compatibility)
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
    } else {
        navbar.style.boxShadow = 'var(--shadow)';
    }
});