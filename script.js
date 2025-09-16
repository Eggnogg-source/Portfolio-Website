/**
 * Portfolio Website JavaScript
 * Optimized for performance and accessibility
 */

// Configuration object for easy customization
const CONFIG = {
    animationDuration: {
        fast: 300,
        medium: 500,
        slow: 800
    },
    selectors: {
        navItems: '.nav-item',
        categoryCovers: '.category-cover',
        playButtons: '.play-button',
        backBtn: '#backToMenuBtn',
        categoryContent: '.category-content',
        backMenu: '.back-to-menu',
        categoryName: '.category-name',
        videoTitle: '.video-title',
        videoDescription: '.video-description'
    },
    videoData: {
        'editing': {
            title: 'Chroma Keying',
            description: 'Chroma Keying lets you replace a color in a video with another video. It\'s great for special effects or changing backgrounds. You need a solid color background, good lighting, and a software program. Chroma Keying can make your videos awesome, but it takes skill and practice.',
            previous: 'Finding the Perfect Font'
        },
        'vfx': {
            title: 'Visual Effects Basics',
            description: 'Learn the fundamentals of visual effects and how to create stunning VFX for your projects. From particle systems to compositing, this video covers essential techniques every VFX artist should know.',
            previous: 'Motion Graphics Design'
        },
        '3d': {
            title: '3D Modeling Fundamentals',
            description: 'Discover the basics of 3D modeling and animation. Learn about topology, UV mapping, rigging, and animation principles that will take your 3D work to the next level.',
            previous: 'Texturing and Lighting'
        },
        'graphic': {
            title: 'Typography in Design',
            description: 'Typography is one of the most important elements in graphic design. Learn how to choose the right fonts, create hierarchy, and use typography to enhance your designs.',
            previous: 'Color Theory Basics'
        },
        'software': {
            title: 'UI/UX Design Principles',
            description: 'Master the principles of user interface and user experience design. Learn how to create intuitive, accessible, and beautiful digital experiences that users will love.',
            previous: 'Wireframing Techniques'
        }
    }
};

// Utility functions
const Utils = {
    // Debounce function for performance optimization
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for scroll events
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Safe query selector with error handling
    safeQuerySelector(selector) {
        try {
            return document.querySelector(selector);
        } catch (error) {
            console.warn(`Invalid selector: ${selector}`, error);
            return null;
        }
    },

    // Safe query selector all with error handling
    safeQuerySelectorAll(selector) {
        try {
            return document.querySelectorAll(selector);
        } catch (error) {
            console.warn(`Invalid selector: ${selector}`, error);
            return [];
        }
    }
};

// Main initialization
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Initialize all functionality with error handling
        initMenuIndicators();
        initCategoryButtons();
        initVideoPlayers();
        initNavigation();
        initPageTransitions();
        initVideoScroll();
        initMenuPositioning();
        
        console.log('Portfolio website initialized successfully');
    } catch (error) {
        console.error('Error initializing portfolio website:', error);
    }
});

// Initialize menu positioning based on current page
function initMenuPositioning() {
    try {
        // Wait for initial animation to complete
        setTimeout(() => {
            const sidebar = Utils.safeQuerySelector('.sidebar');
            if (!sidebar) {
                console.warn('Sidebar not found for positioning');
                return;
            }
            
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            const isIndexPage = currentPage === 'index.html' || currentPage === '';
            
                    if (isIndexPage) {
                        // Ensure index sidebar is properly positioned and visible
                        sidebar.classList.add('index-sidebar');
                        sidebar.style.left = '50%';
                        sidebar.style.top = '50%';
                        sidebar.style.transform = 'translateX(-50%) translateY(-50%) translateX(0)';
                        sidebar.style.marginLeft = '0';
                        sidebar.style.opacity = '1';
                        sidebar.classList.add('visible');
                    } else {
                        // Ensure regular sidebar positioning for other pages
                        sidebar.classList.remove('index-sidebar');
                        sidebar.style.left = '0';
                        sidebar.style.top = '0';
                        sidebar.style.transform = 'translateX(0)';
                        sidebar.style.marginLeft = '0';
                        sidebar.style.opacity = '1';
                        sidebar.classList.add('visible');
                    }
        }, 1000); // Wait for initial slide-in animation to complete
    } catch (error) {
        console.error('Error initializing menu positioning:', error);
    }
}

// Page Transition Management
function initPageTransitions() {
    try {
        // Add page transition overlay with enhanced styling
        const transitionOverlay = document.createElement('div');
        transitionOverlay.className = 'page-transition-overlay';
        transitionOverlay.innerHTML = `
            <div class="transition-loader">
                <img src="images/Transparentlogothin-ezgif.com-video-to-gif-converter.gif" alt="Loading" class="loader-gif">
            </div>
        `;
        transitionOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #000, #1a1a1a, #2a2a2a);
            z-index: 9999;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        document.body.appendChild(transitionOverlay);

        // Handle navigation links with menu positioning
        const navLinks = Utils.safeQuerySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href && href !== '#' && !href.startsWith('#')) {
                    e.preventDefault();
                    
                    // Handle menu positioning based on target page
                    const isIndexPage = href === 'index.html' || href === 'index.html#';
                    handleMenuTransition(isIndexPage, () => {
                        // Add different transition effects based on target page
                        showPageTransition(href, () => {
                            window.location.href = href;
                        });
                    });
                }
            });
        });
    } catch (error) {
        console.error('Error initializing page transitions:', error);
    }
}

// Handle menu transition between centered and side positioning
function handleMenuTransition(isIndexPage, callback) {
    try {
        const sidebar = Utils.safeQuerySelector('.sidebar');
        if (!sidebar) {
            callback();
            return;
        }
        
        // Add transitioning class to body to prevent layout shifts
        document.body.classList.add('transitioning');
        
        // Show transition overlay immediately to cover seams
        const overlay = Utils.safeQuerySelector('.page-transition-overlay');
        if (overlay) {
            overlay.style.pointerEvents = 'all';
            overlay.style.opacity = '1';
        }
        
        // Wait for fade to complete, then move menu
        setTimeout(() => {
            // Add transition class for smooth animation
            sidebar.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            
            if (isIndexPage) {
                // Transition to centered position for index page
                sidebar.classList.add('index-sidebar');
                sidebar.style.left = '50%';
                sidebar.style.top = '50%';
                sidebar.style.transform = 'translateX(-50%) translateY(-50%) translateX(0)';
                sidebar.style.marginLeft = '0';
            } else {
                // Transition to left side for other pages
                sidebar.classList.remove('index-sidebar');
                sidebar.style.left = '0';
                sidebar.style.top = '0';
                sidebar.style.transform = 'translateX(0)';
                sidebar.style.marginLeft = '0';
            }
            
            // Wait for menu transition to complete before navigating
            setTimeout(() => {
                document.body.classList.remove('transitioning');
                callback();
            }, 400);
        }, 200); // Wait for fade to complete first
    } catch (error) {
        console.error('Error handling menu transition:', error);
        document.body.classList.remove('transitioning');
        callback();
    }
}

function showPageTransition(targetPage, callback) {
    try {
        const overlay = Utils.safeQuerySelector('.page-transition-overlay');
        if (!overlay) {
            callback();
            return;
        }
        
        // Determine transition type and timing based on target page
        const transitionConfig = getTransitionConfig(targetPage);
        
        // Apply transition-specific styling
        overlay.style.background = transitionConfig.background;
        overlay.style.transition = transitionConfig.transition;
        
        // Show overlay
        overlay.style.pointerEvents = 'all';
        overlay.style.opacity = '1';
        
        // Wait for transition to complete
        setTimeout(callback, transitionConfig.duration);
    } catch (error) {
        console.error('Error showing page transition:', error);
        callback();
    }
}

// Get transition configuration based on target page
function getTransitionConfig(targetPage) {
    const pageName = targetPage.split('/').pop() || 'index.html';
    
    const configs = {
        'index.html': {
            background: 'linear-gradient(135deg, #000, #1a1a1a, #2a2a2a)',
            transition: 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            duration: 500
        },
        'About.html': {
            background: 'linear-gradient(135deg, #1a1a1a, #2a2a2a, #3a3a3a)',
            transition: 'opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            duration: 600
        },
        'Category.html': {
            background: 'linear-gradient(135deg, #000, #1a1a1a, #ff6b6b)',
            transition: 'opacity 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            duration: 400
        },
        'Contact.html': {
            background: 'linear-gradient(135deg, #2a2a2a, #1a1a1a, #000)',
            transition: 'opacity 0.7s cubic-bezier(0.23, 1, 0.32, 1)',
            duration: 700
        }
    };
    
    return configs[pageName] || configs['index.html'];
}

// Menu Indicator Management
function initMenuIndicators() {
    try {
        const navItems = Utils.safeQuerySelectorAll(CONFIG.selectors.navItems);
        
        if (navItems.length === 0) {
            console.warn('No navigation items found');
            return;
        }
        
        // Optimized hover handling with throttling
        const throttledHover = Utils.throttle(function(item) {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        }, 50);
        
        navItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                throttledHover(this);
            });
        });
        
        // Set active page based on current URL
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const activeLink = Utils.safeQuerySelector(`a[href="${currentPage}"]`);
        if (activeLink) {
            const parentItem = activeLink.closest('.nav-item');
            if (parentItem) {
                navItems.forEach(nav => nav.classList.remove('active'));
                parentItem.classList.add('active');
            }
        }
    } catch (error) {
        console.error('Error initializing menu indicators:', error);
    }
}

// Category Button Management
function initCategoryButtons() {
    try {
        const categoryCovers = Utils.safeQuerySelectorAll(CONFIG.selectors.categoryCovers);
        const backBtn = Utils.safeQuerySelector(CONFIG.selectors.backBtn);
        
        if (categoryCovers.length === 0) {
            console.warn('No category covers found');
            return;
        }
        
        // Category cover menu functionality with debounced handling
        const debouncedCategoryClick = Utils.debounce(function(cover) {
            const category = cover.getAttribute('data-category');
            
            if (!category) {
                console.warn('Category cover missing data-category attribute');
                return;
            }
            
            // Update cover menu
            categoryCovers.forEach(c => c.classList.remove('active'));
            cover.classList.add('active');
            
            // Fade out cover menu and show content
            fadeOutCoverMenu();
            updateCategoryContent(category);
        }, 100);
        
        categoryCovers.forEach(cover => {
            cover.addEventListener('click', function() {
                debouncedCategoryClick(this);
            });
            
            // Add keyboard support for accessibility
            cover.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    debouncedCategoryClick(this);
                }
            });
        });
        
        // Back button functionality
        if (backBtn) {
            backBtn.addEventListener('click', function() {
                resetCoverMenu();
            });
        }
        
        // Set default active category
        const activeCover = categoryCovers[0];
        if (activeCover) {
            activeCover.classList.add('active');
        }
    } catch (error) {
        console.error('Error initializing category buttons:', error);
    }
}

// Fade out cover menu function
function fadeOutCoverMenu() {
    try {
        const coverMenu = Utils.safeQuerySelector('#categoryCoverMenu');
        if (coverMenu) {
            coverMenu.classList.add('faded');
            
            // Show content and back button after fade completes
            setTimeout(() => {
                const categoryContent = Utils.safeQuerySelector(CONFIG.selectors.categoryContent);
                const backMenu = Utils.safeQuerySelector(CONFIG.selectors.backMenu);
                
                if (categoryContent) {
                    categoryContent.classList.add('visible');
                }
                
                if (backMenu) {
                    backMenu.style.opacity = '1';
                    backMenu.style.transform = 'translateY(0)';
                }
            }, CONFIG.animationDuration.slow);
        }
    } catch (error) {
        console.error('Error fading out cover menu:', error);
    }
}

// Update category content based on selection
function updateCategoryContent(category) {
    try {
        const categoryName = Utils.safeQuerySelector(CONFIG.selectors.categoryName);
        if (categoryName) {
            categoryName.textContent = category.toUpperCase();
        }
        
        // Update video content based on category
        updateVideoContent(category);
    } catch (error) {
        console.error('Error updating category content:', error);
    }
}

// Video content management
function updateVideoContent(category) {
    try {
        const data = CONFIG.videoData[category];
        if (!data) {
            console.warn(`No video data found for category: ${category}`);
            return;
        }
        
        const videoTitle = Utils.safeQuerySelector(CONFIG.selectors.videoTitle);
        const videoDescription = Utils.safeQuerySelector(CONFIG.selectors.videoDescription);
        const previousTitle = Utils.safeQuerySelector('.previously .video-title');
        
        if (videoTitle) videoTitle.textContent = data.title;
        if (videoDescription) videoDescription.textContent = data.description;
        if (previousTitle) previousTitle.textContent = data.previous;
    } catch (error) {
        console.error('Error updating video content:', error);
    }
}

// Video Player Management
function initVideoPlayers() {
    try {
        const playButtons = Utils.safeQuerySelectorAll(CONFIG.selectors.playButtons);
        
        if (playButtons.length === 0) {
            console.warn('No play buttons found');
            return;
        }
        
        playButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Add click animation with error handling
                try {
                    this.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);
                    
                    // Here you would typically load and play the actual video
                    console.log('Video play button clicked');
                } catch (error) {
                    console.error('Error handling play button click:', error);
                }
            });
            
            // Add keyboard support for accessibility
            button.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });
    } catch (error) {
        console.error('Error initializing video players:', error);
    }
}

// Navigation Management
function initNavigation() {
    try {
        // Smooth scrolling for internal links
        const links = Utils.safeQuerySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const target = Utils.safeQuerySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Category navigation arrows with throttled handling
        const leftArrow = Utils.safeQuerySelector('.category-indicator .left-arrow');
        const rightArrow = Utils.safeQuerySelector('.category-indicator .right-arrow');
        
        const throttledNavigate = Utils.throttle(navigateCategory, 200);
        
        if (leftArrow) {
            leftArrow.addEventListener('click', function() {
                throttledNavigate(-1);
            });
        }
        
        if (rightArrow) {
            rightArrow.addEventListener('click', function() {
                throttledNavigate(1);
            });
        }
    } catch (error) {
        console.error('Error initializing navigation:', error);
    }
}

// Category navigation
function navigateCategory(direction) {
    try {
        const categoryCovers = Utils.safeQuerySelectorAll('.category-cover');
        const activeCover = Utils.safeQuerySelector('.category-cover.active');
        
        if (!activeCover || categoryCovers.length === 0) {
            console.warn('No active category cover found');
            return;
        }
        
        const currentIndex = Array.from(categoryCovers).indexOf(activeCover);
        let newIndex = currentIndex + direction;
        
        // Wrap around
        if (newIndex < 0) newIndex = categoryCovers.length - 1;
        if (newIndex >= categoryCovers.length) newIndex = 0;
        
        // Update active cover
        categoryCovers.forEach(c => c.classList.remove('active'));
        categoryCovers[newIndex].classList.add('active');
        
        // Update category content
        const category = categoryCovers[newIndex].getAttribute('data-category');
        if (category) {
            updateCategoryContent(category);
        }
    } catch (error) {
        console.error('Error navigating category:', error);
    }
}

// Social media link handlers
document.addEventListener('click', function(e) {
    try {
        if (e.target.closest('.social-link')) {
            const link = e.target.closest('.social-link');
            const platform = link.classList.contains('twitter') ? 'Twitter' : 
                            link.classList.contains('linkedin') ? 'LinkedIn' : 'Email';
            
            console.log(`${platform} link clicked`);
            // Here you would typically open the respective social media profile
        }
    } catch (error) {
        console.error('Error handling social media link click:', error);
    }
});

// Video scroll functionality for category pages
function initVideoScroll() {
    try {
        const scrollUp = Utils.safeQuerySelector('.scroll-up');
        const scrollDown = Utils.safeQuerySelector('.scroll-down');
        const videoList = Utils.safeQuerySelector('.video-list');
        
        if (!scrollUp || !scrollDown || !videoList) {
            console.warn('Video scroll elements not found');
            return;
        }
        
        // Throttled scroll functions for better performance
        const throttledScrollUp = Utils.throttle(() => {
            videoList.scrollBy(0, -200);
        }, 100);
        
        const throttledScrollDown = Utils.throttle(() => {
            videoList.scrollBy(0, 200);
        }, 100);
        
        scrollUp.addEventListener('click', throttledScrollUp);
        scrollDown.addEventListener('click', throttledScrollDown);
        
        // Add keyboard navigation with throttling
        const throttledKeyboardScroll = Utils.throttle((e) => {
            if (videoList && document.activeElement === videoList) {
                if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    videoList.scrollBy(0, -100);
                } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    videoList.scrollBy(0, 100);
                }
            }
        }, 50);
        
        document.addEventListener('keydown', throttledKeyboardScroll);
    } catch (error) {
        console.error('Error initializing video scroll:', error);
    }
}

// Add placeholder content for new articles
function addNewArticle(category, title, description) {
    try {
        // This function would be used to dynamically add new articles
        // without breaking the design
        console.log(`Adding new article to ${category}: ${title}`);
        
        // Here you would typically:
        // 1. Create a new article object
        // 2. Add it to the appropriate category
        // 3. Update the UI to display the new article
        // 4. Maintain the existing design structure
        
        // Validate inputs
        if (!category || !title || !description) {
            console.warn('Invalid parameters for addNewArticle');
            return false;
        }
        
        return true;
    } catch (error) {
        console.error('Error adding new article:', error);
        return false;
    }
}

// Reset cover menu function (for navigation between categories)
function resetCoverMenu() {
    try {
        const coverMenu = Utils.safeQuerySelector('#categoryCoverMenu');
        const categoryContent = Utils.safeQuerySelector(CONFIG.selectors.categoryContent);
        const backMenu = Utils.safeQuerySelector(CONFIG.selectors.backMenu);
        
        if (coverMenu) {
            coverMenu.classList.remove('faded');
        }
        
        if (categoryContent) {
            categoryContent.classList.remove('visible');
        }
        
        if (backMenu) {
            backMenu.style.opacity = '0';
            backMenu.style.transform = 'translateY(-20px)';
        }
    } catch (error) {
        console.error('Error resetting cover menu:', error);
    }
}

// Export functions for external use with error handling
window.PortfolioWebsite = {
    addNewArticle,
    updateCategoryContent,
    navigateCategory,
    resetCoverMenu,
    fadeOutCoverMenu,
    CONFIG,
    Utils
};
