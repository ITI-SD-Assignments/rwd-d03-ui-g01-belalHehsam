let toggle = document.getElementById("themeToggle")

toggle.addEventListener("click", function () {
    let html = document.documentElement;
    let theme = html.getAttribute("data-bs-theme");
    html.setAttribute(
        "data-bs-theme",
        theme === "dark" ? "light" : "dark"
    )

})
