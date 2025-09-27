// script.js

// Wait until the page loads
document.addEventListener("DOMContentLoaded", function () {
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault();

      // Optional: confirm before logout
      const confirmLogout = confirm("Are you sure you want to log out?");
      if (confirmLogout) {
        // Redirect to login page
        window.location.href = "index.html"; // change to your login page path
      }
    });
  }
});