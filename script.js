
// Select all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Select all gallery images
const galleryItems = document.querySelectorAll(".gallery-item");

// Select gallery container
const gallery = document.querySelector(".gallery");

// Create message for no matching images
const noResults = document.createElement("p");

noResults.className = "no-results";
noResults.textContent = "No images found in this category.";

noResults.style.display = "none";

gallery.after(noResults);


// Add click event to filter buttons
filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Get selected category
        const selectedCategory = this.getAttribute("data-filter");

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        // Add active class to clicked button
        this.classList.add("active");
        this.setAttribute("aria-pressed", "true");

        // Count visible images
        let visibleImages = 0;

        // Filter gallery images
        galleryItems.forEach(item => {

            const imageCategory = item.getAttribute("data-category");

            if (
                selectedCategory === "all" ||
                selectedCategory === imageCategory
            ) {

                item.classList.remove("hide");
                visibleImages++;

            } else {

                item.classList.add("hide");

            }

        });

        // Display message if no images are found
        if (visibleImages === 0) {
            noResults.style.display = "block";
        } else {
            noResults.style.display = "none";
        }

    });

});
