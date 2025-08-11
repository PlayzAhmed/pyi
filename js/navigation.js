document.addEventListener('DOMContentLoaded', function() {
    // Get all dropdown items
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    
    // Add click event listeners to each dropdown item
    dropdownItems.forEach(item => {
        const dropdownIcon = item.querySelector('.dropdown-icon');
        const dropdown = item.querySelector('.dropdown');
        
        // Function to toggle dropdown
        function toggleDropdown() {
            // Close all other dropdowns first
            dropdownItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherDropdown = otherItem.querySelector('.dropdown');
                    const otherIcon = otherItem.querySelector('.dropdown-icon');
                    otherDropdown.classList.remove('active');
                    otherIcon.classList.remove('rotated');
                }
            });
            
            // Toggle current dropdown
            dropdown.classList.toggle('active');
            dropdownIcon.classList.toggle('rotated');
        }
        
        // Add click event only to the icon
        dropdownIcon.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleDropdown();
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown-item')) {
            dropdownItems.forEach(item => {
                const dropdown = item.querySelector('.dropdown');
                const icon = item.querySelector('.dropdown-icon');
                dropdown.classList.remove('active');
                icon.classList.remove('rotated');
            });
        }
    });
    
    // Close dropdowns on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            dropdownItems.forEach(item => {
                const dropdown = item.querySelector('.dropdown');
                const icon = item.querySelector('.dropdown-icon');
                dropdown.classList.remove('active');
                icon.classList.remove('rotated');
            });
        }
    });
    
    // Add smooth scrolling for anchor links (if any)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}); 