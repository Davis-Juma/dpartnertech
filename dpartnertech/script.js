/**
 * D Partner Tech - Core Front-End Runtime Controller
 * Architecture: Modular DOM Initialization & Device Optimization
 */
document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. RESPONSIVE MOBILE NAVIGATION MODULE
    // ==========================================================================
    const headerContainer = document.querySelector(".nav-container");
    const navMenu = document.querySelector(".nav-menu");

    if (headerContainer && navMenu) {
        // Construct and safely inject the modern cyber menu trigger button
        const menuBtn = document.createElement("button");
        menuBtn.className = "mobile-menu-trigger";
        menuBtn.setAttribute("aria-label", "Toggle Mobile Navigation Grid");
        menuBtn.innerHTML = "<i class='bx bx-menu-alt-right'></i>";
        headerContainer.appendChild(menuBtn);

        // Core side-drawer drawer runtime toggle state
        menuBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            navMenu.classList.toggle("mobile-open");
            
            // Swap icon geometry dynamically based on operational state
            const isMenuOpen = navMenu.classList.contains("mobile-open");
            menuBtn.innerHTML = isMenuOpen ? "<i class='bx bx-x'></i>" : "<i class='bx bx-menu-alt-right'></i>";
        });

        // Close the mobile navigation tray if clicking anywhere outside the elements
        document.addEventListener("click", (event) => {
            if (!navMenu.contains(event.target) && !menuBtn.contains(event.target)) {
                navMenu.classList.remove("mobile-open");
                menuBtn.innerHTML = "<i class='bx bx-menu-alt-right'></i>";
            }
        });
    }

    // ==========================================================================
    // 2. BACKUP IMAGERY LOGISTICS & ERROR MATRIX
    // ==========================================================================
    // Intercept broken asset pipelines to maintain high-fidelity aesthetics
    const diagnosticImages = document.querySelectorAll(".card-image-wrapper img, .brand-logo");
    
    diagnosticImages.forEach(image => {
        image.addEventListener("error", function() {
            if (this.classList.contains("brand-logo")) {
                // Secondary fallback vector for the primary corporate logo brand symbol
                this.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=100";
            } else {
                // Ultra-clean high-tech alternative placeholder for project grid graphics
                this.src = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600";
            }
        });
    });

    // ==========================================================================
    // 3. AUTOMATED CHRONO COPYRIGHT SYNC MODULE
    // ==========================================================================
    // Dynamically queries the local machine time matrix to keep site copyrights valid
    const copyrightTarget = document.getElementById("copyrightYear");
    if (copyrightTarget) {
        copyrightTarget.textContent = new Date().getFullYear();
    }
});