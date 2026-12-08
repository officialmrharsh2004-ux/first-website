function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("active");
}
 
document.getElementById("contactForm")
    .addEventListener("submit", function(event) {
 
    event.preventDefault();
 
    document.getElementById("message").innerText =
        "Thank you! Your message form was submitted.";
 
    this.reset();
});