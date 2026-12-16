
// 1. Dark and Light Theme Toggle

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️";
    } 
    else {
        themeButton.textContent = "🌙";
    }

});





// 3. Time-Based Greeting

const greeting = document.getElementById("greeting");

let currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "GOOD MORNING! HANDMADE WITH LOVE";
}
else if (currentHour < 17) {
    greeting.textContent = "GOOD AFTERNOON! HANDMADE WITH LOVE";
}
else {
    greeting.textContent = "GOOD EVENING! HANDMADE WITH LOVE";
}


// 4. Initial Cart Display

updateCart();

// Add to Cart

let cartCount = 0;

function addToCart() {

    cartCount++;

    document.getElementById("cart-count").textContent =
        "Cart (" + cartCount + ")";

    alert("Product added to cart!");

} 

// Move Products Right

function moveRight() {
    document.getElementById("product-container")
        .scrollBy({
            left: 230,
            behavior: "smooth"
        });
}


// Move Products Left

function moveLeft() {
    document.getElementById("product-container")
        .scrollBy({
            left: -230,
            behavior: "smooth"
        });
}

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();

