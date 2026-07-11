
document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. Mobile Navigation Menu Toggle
  // ==========================================================================

  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      mainNav.classList.toggle('open');
      
      if (!isExpanded) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
    

    const navLinks = mainNav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }


  // ==========================================================================
  // 2. Product Data & Catalog Filter
  // ==========================================================================
  
  const products = {
    '1': {
      title: 'Oak Wood Stool',
      price: '₹980',
      category: 'Furniture',
      image: 'assets/images/oak-stool.jpg',
      alt: 'Minimalist solid white oak stool with three tapered legs on a grey floor',
      desc: 'Crafted with minimalist sensibilities, this tripod stool showcases the clean lines and beautiful grain of premium European White Oak. Perfectly balanced and multi-functional, it serves as a seat, small side table, or plant stand.',
      specs: {
        'Materials': 'FSC-Certified European White Oak',
        'Dimensions': '45cm H x 30cm Diameter',
        'Finish': 'Natural Organic Linseed Oil',
        'Origin': 'Handcrafted in Portland, USA',
        'Eco-Impact': '100% biodegradable wood, zero-VOC finish'
      }
    },
    '2': {
      title: 'Brass Pendant Lamp',
      price: '₹820',
      category: 'Lighting',
      image: 'assets/images/brass-lamp.jpg',
      alt: 'Spun brass pendant light fixture hanging from kitchen ceiling with glowing warm light bulb',
      desc: 'Illuminate your space with a warm, soothing amber glow. This pendant light is hand-spun from recycled sheet brass, displaying unique micro-textures from the artisan\'s lathe. Includes a natural cotton cord housing.',
      specs: {
        'Materials': '100% Recycled Spun Brass, Raw Organic Cotton Cord',
        'Dimensions': '25cm Diameter x 18cm H (1.5m cord length)',
        'Bulb Socket': 'Standard E26, Max 60W (LED recommended)',
        'Origin': 'Co-crafted in Oaxaca, Mexico',
        'Eco-Impact': 'Made using recycled metals, plastic-free cord'
      }
    },
    '3': {
      title: 'Terracotta Clay Vase',
      price: '₹450',
      category: 'Accessories',
      image: 'assets/images/clay-vase.jpg',
      alt: 'Terracotta clay flower vase holding wildflowers sitting on a floating stone shelf',
      desc: 'Each terracotta vase is hand-thrown on a traditional potter\'s wheel, leaving natural organic striations. The exterior is left unglazed to highlight the rich mineral textures of natural earthenware clay, while the interior is sealed for holding water.',
      specs: {
        'Materials': 'Local Red Earthenware Clay',
        'Dimensions': '22cm H x 14cm at widest point',
        'Finish': 'Raw textured exterior, watertight food-safe interior seal',
        'Origin': 'Thrown in Asheville, NC, USA',
        'Eco-Impact': 'Locally dug clay, low-firing temperature process'
      }
    },
    '4': {
      title: 'Linen Cushion Cover',
      price: '₹650',
      category: 'Accessories',
      image: 'assets/images/linen-cushion.jpg',
      alt: 'Beige textured organic linen cushion resting on a light wood armchair',
      desc: 'Woven from organic Belgian flax, this cushion cover offers unparalleled breathability and tactile luxury. Pre-washed for exceptional softness, it features a heavy-weight weave and is colored entirely with natural indigo and oak gall dyes.',
      specs: {
        'Materials': '100% Organic Belgian Flax Linen',
        'Dimensions': '50cm x 50cm square',
        'Closure': 'Concealed metal zipper',
        'Origin': 'Woven in Ghent, Belgium',
        'Eco-Impact': 'Rain-fed flax crop, non-toxic botanical dyes'
      }
    },
    '5': {
      title: 'Woven Rattan Basket',
      price: '₹990',
      category: 'Accessories',
      image: 'assets/images/rattan-basket.jpg',
      alt: 'Circular hand-woven rattan storage basket holding knitted throws next to a floor plant',
      desc: 'A robust storage basket designed to organize blankets, logs, or children\'s toys. Hand-braided by master weavers using wild-harvested rattan vines, it is both lightweight and structurally resilient, bringing rustic charm to any corner.',
      specs: {
        'Materials': 'Wild-harvested Rattan Core & Peel',
        'Dimensions': '38cm H x 35cm Diameter',
        'Features': 'Integrated woven carry handles',
        'Origin': 'Hand-braided in Ubud, Indonesia',
        'Eco-Impact': '100% renewable vines, completely biodegradable'
      }
    }
  };

  const filterButtons = document.querySelectorAll('.filter-tab');
  const productGrid = document.getElementById('product-grid');
  
  if (filterButtons && productGrid) {
    const productCards = productGrid.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        filterButtons.forEach(btn => {
          btn.classList.remove('active');
          btn.setAttribute('aria-selected', 'false');
        });

        button.classList.add('active');
        button.setAttribute('aria-selected', 'true');

        const filterValue = button.getAttribute('data-filter');

        productCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');
          
          if (filterValue === 'all' || cardCategory === filterValue) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }


  // ==========================================================================
  // 3. Product Detail Modal Window
  // ==========================================================================
  const modal = document.getElementById('detail-modal');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');
  const viewDetailsButtons = document.querySelectorAll('.btn-view-details');
  let lastActiveElement = null; 

  const openModal = (productId) => {
    const product = products[productId];
    if (!product || !modal || !modalContent) return;

    lastActiveElement = document.activeElement;

    let specsHtml = '';
    for (const [key, value] of Object.entries(product.specs)) {
      specsHtml += `
        <li>
          <span>${key}</span>
          <span>${value}</span>
        </li>
      `;
    }

    modalContent.innerHTML = `
      <article class="modal-product-details">
        <div class="modal-product-img-wrapper">
          <img src="${product.image}" alt="${product.alt}">
        </div>
        <div class="modal-product-info">
          <span class="product-category">${product.category}</span>
          <h2>${product.title}</h2>
          <span class="product-price">${product.price}</span>
          <p>${product.desc}</p>
          
          <div class="modal-product-specs">
            <h4>Specifications</h4>
            <ul>
              ${specsHtml}
            </ul>
          </div>
          
          <a href="#contact" class="btn btn-primary modal-cta-btn" id="modal-cta">Book Styling Consultation</a>
        </div>
      </article>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; 

    modalClose.focus();

    const modalCta = document.getElementById('modal-cta');
    if (modalCta) {
      modalCta.addEventListener('click', () => {
        closeModal();
      });
    }
  };

  const closeModal = () => {
    if (!modal) return;
    
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; 

    if (lastActiveElement) {
      lastActiveElement.focus();
    }
  };

  viewDetailsButtons.forEach(button => {
    button.addEventListener('click', () => {
      const productId = button.getAttribute('data-id');
      openModal(productId);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  const modalOverlay = modal ? modal.querySelector('.modal-overlay') : null;
  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });


  // ==========================================================================
  // 4. Form Validation & Submission
  // ==========================================================================
  const form = document.getElementById('consultation-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    const nameInput = document.getElementById('user-name');
    const emailInput = document.getElementById('user-email');
    const serviceSelect = document.getElementById('service-type');
    const messageInput = document.getElementById('user-message');

    const validateEmail = (email) => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email.trim());
    };

    const showError = (inputElement, errorElementId, message) => {
      const group = inputElement.closest('.form-group');
      const errorMsg = document.getElementById(errorElementId);
      
      inputElement.classList.add('invalid');
      if (group) group.classList.add('has-error');
      if (errorMsg) {
        errorMsg.textContent = message;
      }
    };

    const clearError = (inputElement, errorElementId) => {
      const group = inputElement.closest('.form-group');
      const errorMsg = document.getElementById(errorElementId);
      
      inputElement.classList.remove('invalid');
      if (group) group.classList.remove('has-error');
      if (errorMsg) {
        errorMsg.textContent = '';
      }
    };

    nameInput.addEventListener('blur', () => {
      if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'name-error', 'Please enter your full name (at least 2 characters).');
      } else {
        clearError(nameInput, 'name-error');
      }
    });

    emailInput.addEventListener('blur', () => {
      if (!validateEmail(emailInput.value)) {
        showError(emailInput, 'email-error', 'Please enter a valid email address (e.g. name@example.com).');
      } else {
        clearError(emailInput, 'email-error');
      }
    });

    serviceSelect.addEventListener('blur', () => {
      if (serviceSelect.value === '') {
        showError(serviceSelect, 'service-error', 'Please select a design consultation category.');
      } else {
        clearError(serviceSelect, 'service-error');
      }
    });

    messageInput.addEventListener('blur', () => {
      if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'message-error', 'Please tell us more about your space (minimum 10 characters).');
      } else {
        clearError(messageInput, 'message-error');
      }
    });

    // Form Submit Event Handler
    form.addEventListener('submit', (event) => {
      event.preventDefault(); 

      let isValid = true;

      if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'name-error', 'Please enter your full name (at least 2 characters).');
        isValid = false;
      } else {
        clearError(nameInput, 'name-error');
      }

      if (!validateEmail(emailInput.value)) {
        showError(emailInput, 'email-error', 'Please enter a valid email address.');
        isValid = false;
      } else {
        clearError(emailInput, 'email-error');
      }

      if (serviceSelect.value === '') {
        showError(serviceSelect, 'service-error', 'Please select a design consultation category.');
        isValid = false;
      } else {
        clearError(serviceSelect, 'service-error');
      }

      if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'message-error', 'Please tell us more about your space (minimum 10 characters).');
        isValid = false;
      } else {
        clearError(messageInput, 'message-error');
      }

      if (isValid && formSuccess) {
        formSuccess.style.display = 'flex';
        formSuccess.setAttribute('aria-hidden', 'false');
      
        form.reset();
        
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
});
