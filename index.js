document.addEventListener('DOMContentLoaded', () => {
    // Session State Management Tracking Array Array
    let cartStorageData = [];
    
    // Core Layout Document Query Selector Handles
    const themeModeToggleBtn = document.getElementById('theme-toggle');
    const bottomCartTriggerIcon = document.getElementById('cart');
    const checkoutSidebarContainer = document.getElementById('cart-sidebar');
    const dismissCartPanelBtn = document.getElementById('close-cart');
    const globalCountBadge = document.getElementById('cart-count');
    const cartDisplayItemListings = document.getElementById('cart-items-list');
    const operationalNotificationToast = document.getElementById('toast-notification');
    const searchableFilterInputField = document.getElementById('searchbar');
    
    const generalNavSelectionLinks = document.querySelectorAll('.nav-link');
    const localizedPageContentSections = document.querySelectorAll('.page-section');
    const modularProductViewCards = document.querySelectorAll('.product-card');

    // 1. Adaptive Environment Theme Switching Event Execution Track
    themeModeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        themeModeToggleBtn.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
    });

    // 2. Client Side Application Page Route Switching Loop Mechanics
    generalNavSelectionLinks.forEach(navTabLink => {
        navTabLink.addEventListener('click', (eventInstance) => {
            eventInstance.preventDefault();
            const isolatedTargetSectionID = navTabLink.getAttribute('data-target');
            
            localizedPageContentSections.forEach(sectionBlock => {
                if(sectionBlock.id === isolatedTargetSectionID) {
                    sectionBlock.classList.remove('hidden-section');
                } else {
                    sectionBlock.classList.add('hidden-section');
                }
            });
        });
    });

    // 3. Heart Wishlist Activation Modifiers Event Listeners Loop
    modularProductViewCards.forEach(targetCardElement => {
        const structuralHeartBtn = targetCardElement.querySelector('.wishlist-btn');
        structuralHeartBtn.addEventListener('click', () => {
            structuralHeartBtn.classList.toggle('active-heart');
        });
    });

    // 4. Client Side Inventory Addition Loop Process Architecture
    modularProductViewCards.forEach(targetCardItem => {
        const cartDeploymentTriggerBtn = targetCardItem.querySelector('.add-to-cart-btn');
        const extractedStringItemName = targetCardItem.getAttribute('data-name');
        const extractedStringPriceValue = targetCardItem.querySelector('.price').textContent;

        cartDeploymentTriggerBtn.addEventListener('click', () => {
            cartStorageData.push({ name: extractedStringItemName, price: extractedStringPriceValue });
            renderActiveCartItemsListings();
            dispatchPopUpAlertToast(`Added ${extractedStringItemName} to Cart!`);
        });
    });

    // 5. Dynamic Array Mapping Element Creation Processing Engine
    function renderActiveCartItemsListings() {
        globalCountBadge.textContent = cartStorageData.length;
        
        if (cartStorageData.length === 0) {
            cartDisplayItemListings.innerHTML = '<p class="empty-msg">Your active shopping cart is empty.</p>';
            return;
        }

        cartDisplayItemListings.innerHTML = '';
        cartStorageData.forEach((elementItemObject) => {
            const dynamicCreatedRowDOMElement = document.createElement('div');
            dynamicCreatedRowDOMElement.className = 'cart-item-row';
            dynamicCreatedRowDOMElement.innerHTML = `
                <span>${elementItemObject.name}</span>
                <strong>${elementItemObject.price}</strong>
            `;
            cartDisplayItemListings.appendChild(dynamicCreatedRowDOMElement);
        });
    }

    // 6. Checkout Side Modal View Visibility Toggle Handles
    bottomCartTriggerIcon.addEventListener('click', () => {
        checkoutSidebarContainer.classList.toggle('open-drawer');
    });

    dismissCartPanelBtn.addEventListener('click', () => {
        checkoutSidebarContainer.classList.remove('open-drawer');
    });

    // 7. Micro-Interactions System Transient Feedback Banner Timers
    function dispatchPopUpAlertToast(displayNotificationMessage) {
        operationalNotificationToast.textContent = displayNotificationMessage;
        operationalNotificationToast.classList.add('show-toast');
        setTimeout(() => {
            operationalNotificationToast.classList.remove('show-toast');
        }, 2200);
    }

    // 8. Instant Product Title Text Search Query Match Engine
    searchableFilterInputField.addEventListener('input', (inputEventInstance) => {
        const transformedSanitizedQueryText = inputEventInstance.target.value.toLowerCase().trim();
        
        modularProductViewCards.forEach(individualCardBlock => {
            const indexableAttributeTitleText = individualCardBlock.getAttribute('data-name').toLowerCase();
            if (indexableAttributeTitleText.includes(transformedSanitizedQueryText)) {
                individualCardBlock.style.display = 'flex';
            } else {
                individualCardBlock.style.display = 'none';
            }
        });
    });
});