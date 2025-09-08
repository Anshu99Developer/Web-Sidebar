// Sidebar Interactive Functionality
class SidebarManager {
  constructor() {
    this.mobileToggle = document.getElementById("mobileToggle");
    this.sidebarColumn1 = document.getElementById("sidebarColumn1");
    this.sidebarColumn2 = document.getElementById("sidebarColumn2");
    this.collapseBtn = document.getElementById("collapseBtn");
    this.expandBtn = document.getElementById("expandBtn");
    this.themeToggle = document.getElementById("themeToggle");
    this.navItems = document.querySelectorAll(".nav-item");
    this.contentSections = document.querySelectorAll(".content-section");
    this.columnTitle = document.getElementById("columnTitle");
    this.sectionHeaders = document.querySelectorAll(".section-header");
    this.sidebarContainer = document.getElementById("sidebarContainer");
    this.contentIconItems = document.querySelectorAll(".content-icon-item");
    this.iconGroups = document.querySelectorAll(".icon-group");

    this.isColumn1Expanded = false;
    this.isColumn2Expanded = false;
    this.currentTheme = "light";
    this.currentNavTarget = "dashboard";

    this.init();
  }

  init() {
    this.bindEvents();
    this.loadTheme();
    this.handleResponsive();
    this.updateIconGroups(this.currentNavTarget);
  }

  bindEvents() {
    // Collapse button for second column
    this.collapseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleColumn2();
    });

    // Expand button for second column
    this.expandBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleColumn2();
    });

    // Navigation items
    this.navItems.forEach((item) => {
      item.addEventListener("click", (e) => {
        this.handleNavClick(e.currentTarget);
      });
    });

    // Theme toggle with enhanced animations
    this.themeToggle.addEventListener("click", () => {
      this.toggleThemeWithAnimation();
    });

    // Add hover effects
    this.themeToggle.addEventListener("mouseenter", () => {
      this.themeToggle.style.setProperty("--hover-scale", "1.05");
    });

    this.themeToggle.addEventListener("mouseleave", () => {
      this.themeToggle.style.setProperty("--hover-scale", "1");
    });

    // Collapsible sections
    this.sectionHeaders.forEach((header) => {
      header.addEventListener("click", (e) => {
        this.toggleSection(e.currentTarget);
      });
    });

    // Content icon items (for collapsed state)
    this.contentIconItems.forEach((item) => {
      item.addEventListener("click", (e) => {
        this.handleContentIconClick(e.currentTarget);
      });
    });

    // Handle window resize
    window.addEventListener("resize", () => {
      this.handleResponsive();
    });

    // Click on collapsed second column to expand
    this.sidebarColumn2.addEventListener("click", (e) => {
      if (
        !this.isColumn2Expanded &&
        !e.target.closest(".content-icon-item") &&
        !e.target.closest(".expand-btn") &&
        !e.target.closest(".collapse-btn")
      ) {
        this.toggleColumn2();
      }
    });

    this.mobileToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleMobileSidebar();
    });

    // Close sidebar on mobile when clicking outside
    document.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        if (
          !this.sidebarContainer.contains(e.target) &&
          !this.mobileToggle.contains(e.target) &&
          this.sidebarContainer.classList.contains("mobile-open")
        ) {
          this.closeMobileSidebar();
        }
      }
    });

    // Handle window resize
    window.addEventListener("resize", () => {
      this.handleWindowResize();
    });
  }

  toggleMobileSidebar() {
    const isOpen = this.sidebarContainer.classList.contains("mobile-open");

    if (isOpen) {
      this.closeMobileSidebar();
    } else {
      this.openMobileSidebar();
    }
  }

  openMobileSidebar() {
    this.sidebarContainer.classList.add("mobile-open");
    this.mobileToggle.classList.add("active");

    // Auto-expand second column for better mobile UX
    if (!this.isColumn2Expanded) {
      this.isColumn2Expanded = true;
      this.sidebarColumn2.classList.add("expanded");
    }

    // Prevent body scroll when sidebar is open on mobile
    if (window.innerWidth <= 768) {
      document.body.style.overflow = "hidden";
    }
  }
  toggleColumn1() {
    this.isColumn1Expanded = !this.isColumn1Expanded;

    if (this.isColumn1Expanded) {
      this.sidebarColumn1.classList.add("expanded");
      // Auto-expand second column when first column expands
      if (!this.isColumn2Expanded) {
        this.toggleColumn2();
      }
    } else {
      this.sidebarColumn1.classList.remove("expanded");
    }

    // Handle mobile
    if (window.innerWidth <= 768) {
      if (this.isColumn1Expanded) {
        this.sidebarContainer.classList.add("mobile-open");
      } else {
        this.sidebarContainer.classList.remove("mobile-open");
      }
    }

    this.updateMainContentMargin();
  }

  toggleColumn2() {
    this.isColumn2Expanded = !this.isColumn2Expanded;

    if (this.isColumn2Expanded) {
      this.sidebarColumn2.classList.add("expanded");
    } else {
      this.sidebarColumn2.classList.remove("expanded");
    }

    this.updateMainContentMargin();
  }

  handleNavClick(navItem) {
    // Remove active class from all nav items
    this.navItems.forEach((item) => {
      item.classList.remove("active");
    });

    // Add active class to clicked item
    navItem.classList.add("active");

    // Get target content
    const target = navItem.getAttribute("data-target");
    this.currentNavTarget = target;

    // Update column title
    const navText = navItem.querySelector(".nav-text").textContent;
    this.columnTitle.textContent = navText;

    // Show corresponding content section
    this.showContentSection(target);

    // Update collapsed icon groups
    this.updateIconGroups(target);
  }

  showContentSection(target) {
    // Hide all content sections
    this.contentSections.forEach((section) => {
      section.classList.remove("active");
    });

    // Show target section
    const targetSection = document.getElementById(`${target}-content`);
    if (targetSection) {
      targetSection.classList.add("active");
    }
  }

  toggleSection(header) {
    const toggleIcon = header.querySelector(".toggle-icon");
    const targetId = header.getAttribute("data-toggle");
    const content = document.getElementById(targetId);

    if (content) {
      const isCollapsed = content.classList.contains("collapsed");

      if (isCollapsed) {
        content.classList.remove("collapsed");
        header.classList.add("expanded");
        toggleIcon.classList.add("rotated");
        content.style.maxHeight = content.scrollHeight + "px";
      } else {
        content.classList.add("collapsed");
        header.classList.remove("expanded");
        toggleIcon.classList.remove("rotated");
        content.style.maxHeight = "0";
      }
    }
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", this.currentTheme);

    // Update theme toggle icon and text
    const icon = this.themeToggle.querySelector("i");
    const text = this.themeToggle.querySelector(".nav-text");

    if (this.currentTheme === "dark") {
      icon.className = "fas fa-sun";
      if (text) text.textContent = "Light Mode";
    } else {
      icon.className = "fas fa-moon";
      if (text) text.textContent = "Dark Mode";
    }

    // Save theme preference
    localStorage.setItem("sidebar-theme", this.currentTheme);
  }

  toggleThemeWithAnimation() {
    // Add switching animation class
    this.themeToggle.classList.add("switching");

    // Add click feedback
    this.themeToggle.style.transform = "scale(0.95)";

    // Perform theme toggle after a short delay for visual feedback
    setTimeout(() => {
      this.toggleTheme();

      // Reset transform
      this.themeToggle.style.transform = "";

      // Remove switching class after animation completes
      setTimeout(() => {
        this.themeToggle.classList.remove("switching");

        // Add a subtle pulse effect to indicate completion
        this.themeToggle.classList.add("pulse");
        setTimeout(() => {
          this.themeToggle.classList.remove("pulse");
        }, 2000);
      }, 600);
    }, 100);
  }

  loadTheme() {
    const savedTheme = localStorage.getItem("sidebar-theme");
    if (savedTheme) {
      this.currentTheme = savedTheme;
    }

    // Always set the theme attribute and update UI
    document.documentElement.setAttribute("data-theme", this.currentTheme);

    // Update theme toggle icon and text
    const icon = this.themeToggle.querySelector("i");
    const text = this.themeToggle.querySelector(".nav-text");

    if (this.currentTheme === "dark") {
      icon.className = "fas fa-sun";
      if (text) text.textContent = "Light Mode";
    } else {
      icon.className = "fas fa-moon";
      if (text) text.textContent = "Dark Mode";
    }

    // Add initial pulse effect to draw attention to theme toggle
    setTimeout(() => {
      this.themeToggle.classList.add("pulse");
      setTimeout(() => {
        this.themeToggle.classList.remove("pulse");
      }, 3000);
    }, 1000);
  }

  handleContentIconClick(iconItem) {
    // Remove active class from all content icon items in the current group
    const currentGroup = iconItem.closest(".icon-group");
    if (currentGroup) {
      const groupItems = currentGroup.querySelectorAll(".content-icon-item");
      groupItems.forEach((item) => {
        item.classList.remove("active");
      });
    }

    // Add active class to clicked item
    iconItem.classList.add("active");

    // Get the action this icon represents
    const action = iconItem.getAttribute("data-action");
  }

  updateIconGroups(target) {
    // Show only the icon group that corresponds to the active navigation item
    this.iconGroups.forEach((group) => {
      const groupNav = group.getAttribute("data-nav");
      if (groupNav === target) {
        group.classList.add("active");
      } else {
        group.classList.remove("active");
      }
    });
  }

  updateMainContentMargin() {
    const mainContent = document.querySelector(".main-content");
    if (window.innerWidth > 768) {
      mainContent.classList.remove(
        "sidebar-collapsed",
        "sidebar-expanded",
        "sidebar-both-expanded"
      );

      if (this.isColumn1Expanded && this.isColumn2Expanded) {
        mainContent.classList.add("sidebar-both-expanded");
      } else if (this.isColumn2Expanded) {
        mainContent.classList.add("sidebar-expanded");
      } else {
        mainContent.classList.add("sidebar-collapsed");
      }
    } else {
      mainContent.classList.remove(
        "sidebar-collapsed",
        "sidebar-expanded",
        "sidebar-both-expanded"
      );
    }
  }

  handleResponsive() {
    if (window.innerWidth <= 768) {
      // Mobile behavior
      if (this.isColumn1Expanded || this.isColumn2Expanded) {
        this.sidebarContainer.classList.add("mobile-open");
      }
    } else {
      // Desktop behavior
      this.sidebarContainer.classList.remove("mobile-open");
      this.updateMainContentMargin();
    }
  }

  closeMobileSidebar() {
    this.sidebarContainer.classList.remove("mobile-open");
    this.mobileToggle.classList.remove("active");

    // Restore body scroll
    document.body.style.overflow = "";

    // On mobile, we don't need to collapse the columns completely
    // Just hide the sidebar overlay
    if (window.innerWidth > 768) {
      this.sidebarColumn1.classList.remove("expanded");
      this.sidebarColumn2.classList.remove("expanded");
      this.isColumn1Expanded = false;
      this.isColumn2Expanded = false;
    }
  }

  handleWindowResize() {
    if (window.innerWidth > 768) {
      // Desktop mode - close mobile sidebar if open
      if (this.sidebarContainer.classList.contains("mobile-open")) {
        this.closeMobileSidebar();
      }
      // Restore normal desktop behavior
      this.handleResponsive();
    }
  }
}

// Enhanced Search functionality with collapsible section support
class SearchManager {
  constructor(sidebarManager) {
    this.searchInput = document.querySelector(".search-input");
    this.sidebarManager = sidebarManager;
    this.originalDisplayStates = new Map();
    this.originalSectionStates = new Map();
    this.init();
  }

  init() {
    this.searchInput.addEventListener("input", (e) => {
      this.handleSearch(e.target.value);
    });

    // Add keyboard shortcuts
    this.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.searchInput.value = "";
        this.clearSearch();
        this.searchInput.blur();
      } else if (e.key === "Enter") {
        this.scrollToFirstResult();
      }
    });

    // Add search feedback
    this.searchInput.addEventListener("focus", () => {
      this.searchInput.parentElement.classList.add("search-focused");
    });

    this.searchInput.addEventListener("blur", () => {
      this.searchInput.parentElement.classList.remove("search-focused");
    });
  }

  handleSearch(query) {
    const searchTerm = query.toLowerCase().trim();

    if (searchTerm === "") {
      this.clearSearch();
      return;
    }

    this.performSearch(searchTerm);
  }

  performSearch(searchTerm) {
    // Get the currently active content section
    const activeSection = document.querySelector(".content-section.active");
    if (!activeSection) return;

    // Store original states before search
    this.storeOriginalStates(activeSection);

    // Find all searchable elements
    const searchableElements = this.getSearchableElements(activeSection);
    const matchingElements = new Set();
    const sectionsToExpand = new Set();

    // Search through all elements
    searchableElements.forEach((element) => {
      const text = element.textContent.toLowerCase();

      if (text.includes(searchTerm)) {
        matchingElements.add(element);

        // If this element is in a collapsible section, mark it for expansion
        const collapsibleSection = element.closest(".collapsible-section");
        if (collapsibleSection) {
          sectionsToExpand.add(collapsibleSection);
        }
      }
    });

    // Auto-expand sections that contain matches
    sectionsToExpand.forEach((section) => {
      this.expandSection(section);
    });

    // Hide elements that don't match
    this.hideNonMatchingElements(activeSection, matchingElements);

    // Show/hide section titles based on whether they have matches
    this.updateSectionVisibility(activeSection, matchingElements);
  }

  getSearchableElements(container) {
    const elements = [];

    // Get all task items (including sub-items)
    const taskItems = container.querySelectorAll(".task-item");
    elements.push(...taskItems);

    // Get all section headers
    const sectionHeaders = container.querySelectorAll(".section-header");
    elements.push(...sectionHeaders);

    // Get any other content items
    const contentItems = container.querySelectorAll(".content-item");
    elements.push(...contentItems);

    return elements;
  }

  storeOriginalStates(activeSection) {
    // Store original display states
    const allElements = activeSection.querySelectorAll("*");
    allElements.forEach((element) => {
      if (element.style.display !== "") {
        this.originalDisplayStates.set(element, element.style.display);
      }
    });

    // Store original section states
    const collapsibleSections = activeSection.querySelectorAll(
      ".collapsible-section"
    );
    collapsibleSections.forEach((section) => {
      const content = section.querySelector(".section-content");
      const header = section.querySelector(".section-header");

      if (content && header) {
        this.originalSectionStates.set(section, {
          isCollapsed: content.classList.contains("collapsed"),
          maxHeight: content.style.maxHeight,
        });
      }
    });
  }

  expandSection(collapsibleSection) {
    const header = collapsibleSection.querySelector(".section-header");
    const content = collapsibleSection.querySelector(".section-content");
    const toggleIcon = header?.querySelector(".toggle-icon");

    if (content && content.classList.contains("collapsed")) {
      content.classList.remove("collapsed");
      header?.classList.add("expanded");
      toggleIcon?.classList.add("rotated");
      content.style.maxHeight = content.scrollHeight + "px";
    }
  }

  hideNonMatchingElements(container, matchingElements) {
    // Hide task sections that don't contain matches
    const taskSections = container.querySelectorAll(".task-section");
    taskSections.forEach((section) => {
      const hasMatches = Array.from(matchingElements).some((element) =>
        section.contains(element)
      );

      if (!hasMatches) {
        section.style.display = "none";
      } else {
        section.style.display = "";
      }
    });

    // Hide individual collapsible sections that don't contain matches
    const collapsibleSections = container.querySelectorAll(
      ".collapsible-section"
    );
    collapsibleSections.forEach((section) => {
      const hasMatches = Array.from(matchingElements).some((element) =>
        section.contains(element)
      );

      if (!hasMatches) {
        section.style.display = "none";
      } else {
        section.style.display = "";
      }
    });

    // Hide individual elements that don't match
    const allSearchableElements = this.getSearchableElements(container);
    allSearchableElements.forEach((element) => {
      if (!matchingElements.has(element)) {
        // Don't hide section headers if their content has matches
        if (element.classList.contains("section-header")) {
          const collapsibleSection = element.closest(".collapsible-section");
          const sectionContent =
            collapsibleSection?.querySelector(".section-content");
          const hasContentMatches =
            sectionContent &&
            Array.from(matchingElements).some((match) =>
              sectionContent.contains(match)
            );

          if (!hasContentMatches) {
            element.style.display = "none";
          }
        } else {
          element.style.display = "none";
        }
      } else {
        element.style.display = "";
      }
    });
  }

  updateSectionVisibility(container, matchingElements) {
    const sectionTitles = container.querySelectorAll(".section-title");
    sectionTitles.forEach((title) => {
      const taskSection = title.closest(".task-section");
      const hasMatches = Array.from(matchingElements).some((element) =>
        taskSection.contains(element)
      );

      if (!hasMatches) {
        title.style.display = "none";
      } else {
        title.style.display = "";
      }
    });
  }

  clearSearch() {
    const activeSection = document.querySelector(".content-section.active");
    if (!activeSection) return;

    // Remove no results message
    const noResultsMessage = activeSection.querySelector(".no-search-results");
    if (noResultsMessage) {
      noResultsMessage.remove();
    }

    // Restore original display states
    this.originalDisplayStates.forEach((display, element) => {
      element.style.display = display;
    });
    this.originalDisplayStates.clear();

    // Restore original section states
    this.originalSectionStates.forEach((state, section) => {
      const content = section.querySelector(".section-content");
      const header = section.querySelector(".section-header");
      const toggleIcon = header?.querySelector(".toggle-icon");

      if (content && header) {
        if (state.isCollapsed) {
          content.classList.add("collapsed");
          header.classList.remove("expanded");
          toggleIcon?.classList.remove("rotated");
          content.style.maxHeight = "0";
        } else {
          content.classList.remove("collapsed");
          header.classList.add("expanded");
          toggleIcon?.classList.add("rotated");
          content.style.maxHeight =
            state.maxHeight || content.scrollHeight + "px";
        }
      }
    });
    this.originalSectionStates.clear();

    // Show all elements
    const allElements = activeSection.querySelectorAll("*");
    allElements.forEach((element) => {
      if (element.style.display === "none") {
        element.style.display = "";
      }
    });
  }

  // Method to scroll to first search result
  scrollToFirstResult() {
    const activeSection = document.querySelector(".content-section.active");
    if (activeSection) {
      const firstVisibleElement = activeSection.querySelector(
        '.task-item:not([style*="display: none"]), .section-header:not([style*="display: none"])'
      );
      if (firstVisibleElement) {
        firstVisibleElement.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  }

  // Method to get search statistics
  getSearchStats() {
    const activeSection = document.querySelector(".content-section.active");
    if (!activeSection) return { totalMatches: 0, expandedSections: 0 };

    const visibleElements = activeSection.querySelectorAll(
      '.task-item:not([style*="display: none"]), .section-header:not([style*="display: none"])'
    );
    const expandedSections = activeSection.querySelectorAll(
      ".section-content:not(.collapsed)"
    );

    return {
      totalMatches: visibleElements.length,
      expandedSections: expandedSections.length,
    };
  }
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  const sidebarManager = new SidebarManager();
  new SearchManager(sidebarManager);
});
