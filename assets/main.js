// Main Javascript for TempleBliss Properties

// 0. Sticky nav state on scroll (solid background + ink wordmark)
(function () {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('nav--scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// 1. Mobile Menu Toggles
(function () {
  const hamburger = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('navMobileMenu');
  const closeBtn   = document.getElementById('navMobileClose');

  if (hamburger && mobileMenu && closeBtn) {
    const openMenu  = () => { mobileMenu.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const closeMenu = () => { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; };

    hamburger.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    mobileMenu.querySelectorAll('.nav__mobile-link, .nav__mobile-cta').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  }
})();

// 2. Scroll Reveal Animations
(function () {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();

// Close modal when clicking background overlay
document.addEventListener('click', function(e) {
  const eduModal = document.getElementById('eduModal');
  if (e.target === eduModal) {
    closeEduModal();
  }
});

// Esc key to close all modals
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeEduModal();
  }
});

// 4. Consumer Education Guides
const eduContent = {
  redflags: {
    title: "Real Estate Red Flags to Watch For",
    html: `
      <p style="margin-bottom:15px;">Before buying property in Coimbatore, always keep an eye out for these critical red flags. If you encounter any of them, step back and perform independent checks.</p>
      <ul style="padding-left:20px; margin-bottom:20px; display:flex; flex-direction:column; gap:12px;">
        <li><strong>Extreme Underpricing:</strong> A property priced 30% or more below the going market rate is a major warning sign. It often suggests hidden litigation, multiple ownership claims, or agricultural land sold as residential layout without approvals.</li>
        <li><strong>Pressure for Cash Token Advances:</strong> Unverified brokers often demand large cash advances (₹2 Lakhs - ₹5 Lakhs) "to block the deal immediately" before showing parent documents. Never pay anything without an initial title review and signed receipt.</li>
        <li><strong>No RERA/DTCP Approval Registration:</strong> For new layouts and apartments, developers must register with TNRERA (Tamil Nadu Real Estate Regulatory Authority) and get DTCP planning approvals. If they claim "approvals are in progress," do not sign.</li>
        <li><strong>Power of Attorney (POA) Scams:</strong> Be extremely cautious if the seller is a POA holder and not the registered owner. Verify if the POA is registered, still valid (not revoked), and if the principal owner is alive.</li>
      </ul>
      <p style="font-weight:600; color:var(--gold);">Gokul Prasad's Advice: "If a deal feels like a lottery, it's probably a trap. Trust verified documentation over sweet-talking brokers."</p>
    `
  },
  checklist: {
    title: "Buyer Document Verification Checklist",
    html: `
      <p style="margin-bottom:15px;">Ensure your legal advisor reviews these documents in sequence before paying advance token money:</p>
      <ol style="padding-left:20px; margin-bottom:20px; display:flex; flex-direction:column; gap:12px;">
        <li><strong>Parent Documents (30-Year History):</strong> Trace the ownership chain back at least 30 years. All sale deeds, gift deeds, or partition deeds must show clear, legal handovers.</li>
        <li><strong>Double Encumbrance Certificate (EC):</strong> Obtain a computerized EC for the last 30 years. Verify if there are existing bank mortgages, court attachments, or active lease agreements on the property.</li>
        <li><strong>Patta & Chitta (Revenue Records):</strong> Verify that the land survey numbers are updated in the online Tamil Nadu Land Records portal (e-Services) and the Patta is registered under the current seller's name.</li>
        <li><strong>Approved Layout Drawing:</strong> Compare the site plan on the ground with the DTCP or local LPA approved layout map. Confirm the roads and public utility spaces match exactly.</li>
        <li><strong>Land Classification:</strong> Ensure the land classification certificate confirms it is a residential/commercial zone, or has valid conversion orders if it was originally agricultural land.</li>
      </ol>
      <p style="font-weight:600; color:var(--accent);">Pro Tip: TempleBliss Properties provides complete verification files for all properties showcased on our platform.</p>
    `
  },
  buyerrights: {
    title: "Your Legal Rights as a Property Buyer",
    html: `
      <p style="margin-bottom:15px;">As a consumer purchasing real estate in Tamil Nadu, you are protected by strong legal acts. Know your rights:</p>
      <ul style="padding-left:20px; margin-bottom:20px; display:flex; flex-direction:column; gap:12px;">
        <li><strong>Right to Legal Documents:</strong> You have a full legal right to inspect and make photocopies of all title deeds, layout approvals, and tax receipts before committing. A seller cannot deny this.</li>
        <li><strong>Right to RERA Protections:</strong> Under RERA guidelines, if a builder delays the handover of your villa or apartment beyond the date promised in the builder-buyer agreement, you have the right to claim a full refund with interest or monthly compensation.</li>
        <li><strong>Right to Match Approved Plans:</strong> A developer cannot change the sanctioned building plan, common amenities, or carpet area without the explicit consent of two-thirds of the buyers.</li>
        <li><strong>Speedy Grievance Redressal:</strong> In case of fraud or breach of terms, buyers can file complaints online on the TNRERA web portal for rapid legal arbitration without entering lengthy civil lawsuits.</li>
      </ul>
      <p style="font-weight:600; color:var(--gold);">"Protecting your hard-earned wealth starts with knowing the law. Never let anyone rush you into waiving your rights." — Gokul Prasad</p>
    `
  }
};

function openEduModal(type) {
  const modal = document.getElementById('eduModal');
  const titleEl = document.getElementById('eduModalTitle');
  const contentEl = document.getElementById('eduModalContent');

  if (!modal || !titleEl || !contentEl || !eduContent[type]) return;

  titleEl.textContent = eduContent[type].title;
  contentEl.innerHTML = eduContent[type].html;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeEduModal() {
  const modal = document.getElementById('eduModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// 5. Interactive Properties Filtering (Only on properties.html)
document.addEventListener('DOMContentLoaded', function() {
  const grid = document.getElementById('propertiesGrid');
  if (!grid) return; // Exit if not on properties.html page

  const locationCheckboxes = document.querySelectorAll('input[name="location"]');
  const typeCheckboxes = document.querySelectorAll('input[name="type"]');
  const statusCheckboxes = document.querySelectorAll('input[name="status"]');
  const priceSelect = document.getElementById('priceRangeSelect');
  const activeTagsContainer = document.getElementById('activeTagsContainer');
  const noResults = document.getElementById('noResults');

  // Sidebar and header Reset buttons
  const resetBtn = document.getElementById('sidebarClearBtn');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');

  // Trigger filtering on any input changes
  locationCheckboxes.forEach(cb => cb.addEventListener('change', updateFilters));
  typeCheckboxes.forEach(cb => cb.addEventListener('change', updateFilters));
  statusCheckboxes.forEach(cb => cb.addEventListener('change', updateFilters));
  if (priceSelect) priceSelect.addEventListener('change', updateFilters);

  if (resetBtn) resetBtn.addEventListener('click', clearAllFilters);
  if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', clearAllFilters);

  // Parse URL Parameters (e.g. properties.html?location=Jothipuram)
  parseURLParams();

  function parseURLParams() {
    const params = new URLSearchParams(window.location.search);
    const locationParam = params.get('location');
    const typeParam = params.get('type');
    const budgetParam = params.get('budget');

    if (locationParam) {
      locationCheckboxes.forEach(cb => {
        // Match Jothipuram or Veerapandi (case-insensitive substring)
        if (cb.value.toLowerCase().includes(locationParam.toLowerCase()) || 
            locationParam.toLowerCase().includes(cb.value.toLowerCase())) {
          cb.checked = true;
        }
      });
    }

    if (typeParam) {
      typeCheckboxes.forEach(cb => {
        if (cb.value === typeParam) {
          cb.checked = true;
        }
      });
    }

    if (budgetParam && priceSelect) {
      priceSelect.value = budgetParam;
    }

    updateFilters();
  }

  function updateFilters() {
    // 1. Collect selected values
    const selectedLocations = Array.from(locationCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
    const selectedTypes = Array.from(typeCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
    const selectedStatus = Array.from(statusCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
    const maxPrice = priceSelect ? priceSelect.value : 'any';

    const cards = grid.querySelectorAll('.property-card');
    let visibleCount = 0;

    cards.forEach(card => {
      const cardLocation = card.getAttribute('data-location');
      const cardType = card.getAttribute('data-type');
      const cardStatus = card.getAttribute('data-status');
      const cardPrice = parseInt(card.getAttribute('data-price'), 10);

      // Filtering criteria
      const matchesLocation = selectedLocations.length === 0 || selectedLocations.includes(cardLocation);
      
      // For types, support matching values
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(cardType);
      
      const matchesStatus = selectedStatus.length === 0 || selectedStatus.includes(cardStatus);
      
      let matchesPrice = true;
      if (maxPrice !== 'any') {
        const limit = parseInt(maxPrice, 10);
        matchesPrice = cardPrice <= limit;
      }

      // Show or hide card based on results
      if (matchesLocation && matchesType && matchesStatus && matchesPrice) {
        card.style.display = 'flex';
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.style.display = 'none';
        card.classList.add('hidden');
      }
    });

    // 2. Toggle empty results state
    if (visibleCount === 0) {
      grid.style.display = 'none';
      noResults.style.display = 'block';
    } else {
      grid.style.display = 'grid';
      noResults.style.display = 'none';
    }

    // 3. Render filter tags
    renderFilterTags(selectedLocations, selectedTypes, selectedStatus, maxPrice);
  }

  function renderFilterTags(locations, types, status, maxPrice) {
    // Clear old tags except the label and "Clear All" button
    const oldTags = activeTagsContainer.querySelectorAll('.filter-tag');
    oldTags.forEach(tag => tag.remove());

    const hasFilters = locations.length > 0 || types.length > 0 || status.length > 0 || maxPrice !== 'any';

    if (hasFilters) {
      activeTagsContainer.style.display = 'flex';
      
      // Inject Location Tags
      locations.forEach(loc => {
        createTag(loc, 'location', loc);
      });

      // Inject Type Tags
      types.forEach(type => {
        let label = type;
        if (type === '2bhk_3bhk') label = '2BHK & 3BHK';
        if (type === '1bhk') label = '1BHK';
        if (type === 'plot') label = 'Plot';
        if (type === 'agricultural') label = 'Agricultural';
        if (type === 'rental') label = 'Rental';
        if (type === 'commercial') label = 'Commercial';
        createTag(label, 'type', type);
      });

      // Inject Status Tags
      status.forEach(st => {
        const label = st === 'ready' ? 'Ready' : 'Upcoming';
        createTag(label, 'status', st);
      });

      // Inject Price Tag
      if (maxPrice !== 'any') {
        const label = maxPrice === '100' ? 'Under ₹1 Crore' : `Under ₹${maxPrice} Lakhs`;
        createTag(label, 'priceRange', maxPrice);
      }
    } else {
      activeTagsContainer.style.display = 'none';
    }
  }

  function createTag(text, filterType, filterValue) {
    const tag = document.createElement('div');
    tag.className = 'filter-tag';
    tag.innerHTML = `
      <span>${text}</span>
      <span class="filter-tag__close" data-type="${filterType}" data-value="${filterValue}">&times;</span>
    `;

    // Add click event to tag close button
    tag.querySelector('.filter-tag__close').addEventListener('click', function() {
      const type = this.getAttribute('data-type');
      const val = this.getAttribute('data-value');

      if (type === 'location') {
        const cb = Array.from(locationCheckboxes).find(c => c.value === val);
        if (cb) cb.checked = false;
      } else if (type === 'type') {
        const cb = Array.from(typeCheckboxes).find(c => c.value === val);
        if (cb) cb.checked = false;
      } else if (type === 'status') {
        const cb = Array.from(statusCheckboxes).find(c => c.value === val);
        if (cb) cb.checked = false;
      } else if (type === 'priceRange') {
        if (priceSelect) priceSelect.value = 'any';
      }

      updateFilters();
    });

    // Insert tag before the "Clear All" button
    activeTagsContainer.insertBefore(tag, clearFiltersBtn);
  }

  function clearAllFilters() {
    locationCheckboxes.forEach(cb => cb.checked = false);
    typeCheckboxes.forEach(cb => cb.checked = false);
    statusCheckboxes.forEach(cb => cb.checked = false);
    if (priceSelect) priceSelect.value = 'any';
    updateFilters();
  }
});

// 6. Pre-fill Contact Form from URL Parameters (Only on contact.html)
(function() {
  const form = document.querySelector('form[name="enquiry"]');
  if (!form) return;
  const params = new URLSearchParams(window.location.search);
  const typeParam = params.get('type');
  const locParam = params.get('location');
  const propParam = params.get('property');

  if (typeParam) {
    const typeSelect = document.getElementById('property_type');
    if (typeSelect) {
      const option = Array.from(typeSelect.options).find(opt => opt.value === typeParam);
      if (option) typeSelect.value = typeParam;
    }
  }

  if (locParam) {
    const locSelect = document.getElementById('location_pref');
    if (locSelect) {
      const option = Array.from(locSelect.options).find(opt => opt.value === locParam.toLowerCase());
      if (option) locSelect.value = locParam.toLowerCase();
    }
  }

  if (propParam) {
    const msgTextArea = document.getElementById('message');
    if (msgTextArea) {
      msgTextArea.value = `I am interested in learning more about the property: "${propParam}". Please share the verified details and photos.`;
    }
  }
})();

// 7. Homepage Search Widget Tab & Submit Handling
(function() {
  const searchWidget = document.querySelector('.search-widget');
  if (!searchWidget) return;

  const tabs = searchWidget.querySelectorAll('.search-widget__tab');
  const tabInput = document.getElementById('searchTabInput');
  const form = document.getElementById('searchForm');
  const typeSelect = document.getElementById('searchType');
  const budgetSelect = document.getElementById('searchBudget');

  // Define options per tab for a dynamic, premium experience
  const optionsMap = {
    buy: [
      { value: '', text: 'Any Type' },
      { value: '1bhk', text: '1BHK Home' },
      { value: '2bhk_3bhk', text: 'Villa / Family Home' },
      { value: 'plot', text: 'Plot' },
      { value: 'commercial', text: 'Commercial Space' },
      { value: 'agricultural', text: 'Agricultural Land' }
    ],
    rent: [
      { value: '', text: 'Any Rental' },
      { value: 'rental', text: 'Rental Property' },
      { value: 'commercial', text: 'Commercial Space' }
    ],
    plots: [
      { value: '', text: 'Any Plot/Land' },
      { value: 'plot', text: 'Residential Plot' },
      { value: 'agricultural', text: 'Agricultural Land' }
    ]
  };

  const updateTypeOptions = (tabVal) => {
    if (!typeSelect || !optionsMap[tabVal]) return;
    
    // Clear old options
    typeSelect.innerHTML = '';
    
    // Add new options
    optionsMap[tabVal].forEach(opt => {
      const option = document.createElement('option');
      option.value = opt.value;
      option.textContent = opt.text;
      typeSelect.appendChild(option);
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle active tab state
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const tabVal = tab.getAttribute('data-tab');
      if (tabInput) tabInput.value = tabVal;

      // Update type options dynamically
      updateTypeOptions(tabVal);
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const location = document.getElementById('searchLocation').value;
      const type = typeSelect ? typeSelect.value : '';
      const budget = budgetSelect ? budgetSelect.value : '';
      const tab = tabInput ? tabInput.value : 'buy';

      // Build search query params
      const queryParams = new URLSearchParams();
      if (location) queryParams.set('location', location);
      
      // Handle type defaulting if empty based on selected tab
      if (!type) {
        if (tab === 'rent') {
          queryParams.set('type', 'rental');
        } else if (tab === 'plots') {
          queryParams.set('type', 'plot');
        }
      } else {
        queryParams.set('type', type);
      }

      if (budget && budget !== 'any') {
        queryParams.set('budget', budget);
      }

      // Redirect to properties.html
      window.location.href = `properties.html?${queryParams.toString()}`;
    });
  }
})();
