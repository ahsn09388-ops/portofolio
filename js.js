document.addEventListener("DOMContentLoaded", () => {
    // Get all navbar links
    const navLinks = document.querySelectorAll(".div1 ul li a");
  
    // Add click event listener to each link
    navLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        // Prevent all links from being active
        navLinks.forEach((navLink) => navLink.classList.remove("active"));
  
        // Add 'active' class only to the clicked link
        event.target.classList.add("active");
      });
    });
  
    // Highlight the navbar link based on the current scroll position
    const sections = document.querySelectorAll("section");
    window.addEventListener("scroll", () => {
      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 50;
        const sectionHeight = section.offsetHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
          current = section.getAttribute("id");
        }
      });
  
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
          link.classList.add("active");
        }
      });
    });
  });


