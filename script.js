function showContactAlert() {
    alert("Please contact us at 9876543210 or visit the shop near Tuljapur Bus Stand.");
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

window.onscroll = function () {
    const btn = document.getElementById("topBtn");
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}