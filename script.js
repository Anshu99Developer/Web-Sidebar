// Sidebar Interactive Functionality
class SidebarManager {
    constructor() {
        this.sidebarColumn1 = document.getElementById('sidebarColumn1');
        this.sidebarColumn2 = document.getElementById('sidebarColumn2');
        // this.menuToggle = document.getElementById('menuToggle');
        this.collapseBtn = document.getElementById('collapseBtn');
        this.expandBtn = document.getElementById('expandBtn');
        this.themeToggle = document.getElementById('themeToggle');
        this.navItems = document.querySelectorAll('.nav-item');
        this.contentSections = document.querySelectorAll('.content-section');
        this.columnTitle = document.getElementById('columnTitle');
        // this.columnIcon = document.getElementById('columnIcon');
        this.searchIconCollapsed = document.getElementById('searchIconCollapsed');
        this.sectionHeaders = document.querySelectorAll('.section-header');
        this.sidebarContainer = document.querySelector('.sidebar-container');
        this.contentIconsCollapsed = document.getElementById('contentIconsCollapsed');
        this.contentIconItems = document.querySelectorAll('.content-icon-item');

        this.isColumn1Expanded = false;
        this.isColumn2Expanded = true; // Start with column 2 expanded
        this.currentTheme = 'dark';
        this.currentNavTarget = 'dashboard';
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadTheme();
        this.handleResponsive();
    }
    
    bindEvents() {
        // Menu toggle for first column
        // this.menuToggle.addEventListener('click', () => {
        //     this.toggleColumn1();
        // });
        
        // Collapse button for second column
        this.collapseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleColumn2();
            this.searchInput.style.display = 'none';
        });

        // Expand button for second column
        this.expandBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleColumn2();
        });
        
        // Navigation items
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                this.handleNavClick(e.currentTarget);
            });
        });
        
        // Theme toggle
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Collapsible sections
        this.sectionHeaders.forEach(header => {
            header.addEventListener('click', (e) => {
                this.toggleSection(e.currentTarget);
            });
        });

        // Content icon items (for collapsed state)
        this.contentIconItems.forEach(item => {
            item.addEventListener('click', (e) => {
                this.handleContentIconClick(e.currentTarget);
            });
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            this.handleResponsive();
        });

        // Click on collapsed second column to expand
        this.sidebarColumn2.addEventListener('click', (e) => {
            if (!this.isColumn2Expanded &&
                !e.target.closest('.content-icon-item') &&
                !e.target.closest('.expand-btn') &&
                !e.target.closest('.collapse-btn')) {
                this.toggleColumn2();
            }
        });

        // Double-click anywhere on collapsed column to expand
        this.sidebarColumn2.addEventListener('dblclick', (e) => {
            if (!this.isColumn2Expanded) {
                this.toggleColumn2();
            }
        });
        
        // Close sidebar on mobile when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                if (!this.sidebarContainer.contains(e.target) && 
                    this.sidebarContainer.classList.contains('mobile-open')) {
                    this.closeMobileSidebar();
                }
            }
        });
    }
    
    toggleColumn1() {
        this.isColumn1Expanded = !this.isColumn1Expanded;
        
        if (this.isColumn1Expanded) {
            this.sidebarColumn1.classList.add('expanded');
            // Auto-expand second column when first column expands
            if (!this.isColumn2Expanded) {
                this.toggleColumn2();
            }
        } else {
            this.sidebarColumn1.classList.remove('expanded');
        }
        
        // Handle mobile
        if (window.innerWidth <= 768) {
            if (this.isColumn1Expanded) {
                this.sidebarContainer.classList.add('mobile-open');
            } else {
                this.sidebarContainer.classList.remove('mobile-open');
            }
        }
        
        this.updateMainContentMargin();
    }
    
    toggleColumn2() {
        this.isColumn2Expanded = !this.isColumn2Expanded;
        
        if (this.isColumn2Expanded) {
            this.sidebarColumn2.classList.add('expanded');
        } else {
            this.sidebarColumn2.classList.remove('expanded');
        }
        
        this.updateMainContentMargin();
    }
    
    handleNavClick(navItem) {
        // Remove active class from all nav items
        this.navItems.forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to clicked item
        navItem.classList.add('active');

        // Get target content
        const target = navItem.getAttribute('data-target');
        this.currentNavTarget = target;

        // Update column title and icon
        const navText = navItem.querySelector('.nav-text').textContent;
        const navIcon = navItem.querySelector('i').className;
        this.columnTitle.textContent = navText;
        // this.columnIcon.className = navIcon;

        // Show corresponding content section
        this.showContentSection(target);

        // Update collapsed content icons
        this.updateCollapsedIcons(target);

        // Ensure second column is expanded
        if (!this.isColumn2Expanded) {
            this.toggleColumn2();
        }

        // On mobile, ensure sidebar is open
        if (window.innerWidth <= 768 && !this.isColumn1Expanded) {
            this.toggleColumn1();
        }
    }
    
    showContentSection(target) {
        // Hide all content sections
        this.contentSections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(`${target}-content`);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }
    
    toggleSection(header) {
        const toggleIcon = header.querySelector('.toggle-icon');
        const targetId = header.getAttribute('data-toggle');
        const content = document.getElementById(targetId);

        if (content) {
            const isCollapsed = content.classList.contains('collapsed');

            if (isCollapsed) {
                content.classList.remove('collapsed');
                header.classList.add('expanded');
                toggleIcon.classList.add('rotated');
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.classList.add('collapsed');
                header.classList.remove('expanded');
                toggleIcon.classList.remove('rotated');
                content.style.maxHeight = '0';
            }
        }
    }
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        // Update theme toggle icon and text
        const icon = this.themeToggle.querySelector('i');
        const text = this.themeToggle.querySelector('.nav-text');
        
        if (this.currentTheme === 'dark') {
            icon.className = 'fas fa-sun';
            text.textContent = 'Light Mode';
        } else {
            icon.className = 'fas fa-moon';
            text.textContent = 'Dark Mode';
        }
        
        // Save theme preference
        localStorage.setItem('sidebar-theme', this.currentTheme);
    }
    
    loadTheme() {
        const savedTheme = localStorage.getItem('sidebar-theme');
        if (savedTheme) {
            this.currentTheme = savedTheme;
            document.documentElement.setAttribute('data-theme', this.currentTheme);
            
            // Update theme toggle icon and text
            const icon = this.themeToggle.querySelector('i');
            const text = this.themeToggle.querySelector('.nav-text');
            
            if (this.currentTheme === 'dark') {
                icon.className = 'fas fa-sun';
                text.textContent = 'Light Mode';
            }
        }
    }
    
    handleContentIconClick(iconItem) {
        // Remove active class from all content icon items
        this.contentIconItems.forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to clicked item
        iconItem.classList.add('active');

        // Get the section this icon represents
        const section = iconItem.getAttribute('data-section');

        // If clicking on a different section, switch to it
        if (section !== this.currentNavTarget) {
            // Find and click the corresponding nav item
            const correspondingNavItem = document.querySelector(`[data-target="${section}"]`);
            if (correspondingNavItem) {
                this.handleNavClick(correspondingNavItem);
            }
        }
    }

    updateCollapsedIcons(target) {
        // Update which collapsed icons are visible based on current section
        this.contentIconItems.forEach(item => {
            const itemSection = item.getAttribute('data-section');
            if (itemSection === target) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'flex'; // Show all for now, can be customized
            }
        });
    }

    updateMainContentMargin() {
        const mainContent = document.querySelector('.main-content');
        if (window.innerWidth > 768) {
            let marginLeft = 120; // Two collapsed columns (60px each)

            if (this.isColumn1Expanded) {
                marginLeft = 280 + 60; // Expanded first column + collapsed second column
            }

            if (this.isColumn2Expanded) {
                marginLeft = this.isColumn1Expanded ? 280 + 320 : 60 + 320;
            }

            mainContent.style.marginLeft = `${marginLeft}px`;
        } else {
            mainContent.style.marginLeft = '0';
        }
    }
    
    handleResponsive() {
        if (window.innerWidth <= 768) {
            // Mobile behavior
            if (this.isColumn1Expanded || this.isColumn2Expanded) {
                this.sidebarContainer.classList.add('mobile-open');
            }
        } else {
            // Desktop behavior
            this.sidebarContainer.classList.remove('mobile-open');
            this.updateMainContentMargin();
        }
    }
    
    closeMobileSidebar() {
        this.sidebarContainer.classList.remove('mobile-open');
        this.sidebarColumn1.classList.remove('expanded');
        this.sidebarColumn2.classList.remove('expanded');
        this.isColumn1Expanded = false;
        this.isColumn2Expanded = false;
    }
}

// Search functionality
class SearchManager {
    constructor() {
        this.searchInput = document.querySelector('.search-input');
        this.contentItems = document.querySelectorAll('.content-item');
        this.taskItems = document.querySelectorAll('.task-item');
        this.init();
    }

    init() {
        this.searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });
    }

    handleSearch(query) {
        const searchTerm = query.toLowerCase().trim();

        // Search through content items
        this.contentItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            const parent = item.closest('.content-section');

            if (parent && parent.classList.contains('active')) {
                if (searchTerm === '' || text.includes(searchTerm)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            }
        });

        // Search through task items
        this.taskItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            const parent = item.closest('.content-section');

            if (parent && parent.classList.contains('active')) {
                if (searchTerm === '' || text.includes(searchTerm)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            }
        });
    }
}

// Smooth animations and transitions
class AnimationManager {
    constructor() {
        this.init();
    }
    
    init() {
        // Add smooth scroll behavior
        document.documentElement.style.scrollBehavior = 'smooth';
        
        // Add entrance animations
        this.addEntranceAnimations();
    }
    
    addEntranceAnimations() {
        // Stagger animation for nav items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            item.classList.add('fade-in');
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SidebarManager();
    new SearchManager();
    new AnimationManager();
});

// Add CSS for fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .fade-in {
        animation: fadeIn 0.6s ease forwards;
    }
`;
document.head.appendChild(style);
