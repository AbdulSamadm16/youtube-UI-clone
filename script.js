document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const closeBtn = document.getElementById("closeSidebar");
  const links = document.querySelectorAll("#sidebar a");

  // Open sidebar
  toggleBtn.addEventListener("click", function () {
    sidebar.classList.add("show");
  });

  // Close sidebar via close icon
  closeBtn.addEventListener("click", function () {
    sidebar.classList.remove("show");
  });

  // Close sidebar when any link is clicked
  links.forEach(link => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("show");
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const closeBtn = document.getElementById("closeSidebar");
  const links = document.querySelectorAll("#sidebar a");

  // Open sidebar
  toggleBtn.addEventListener("click", function () {
    sidebar.classList.add("show");
  });

  // Close sidebar via close icon
  closeBtn.addEventListener("click", function () {
    sidebar.classList.remove("show");
  });

  // Close sidebar when any link is clicked
  links.forEach(link => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("show");
    });
  });

  // Close sidebar when clicking outside of it
  document.addEventListener("click", function (event) {
    const isClickInside = sidebar.contains(event.target) || toggleBtn.contains(event.target);
    if (!isClickInside) {
      sidebar.classList.remove("show");
    }
  });
});