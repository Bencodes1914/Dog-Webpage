 const backgroundImages = [
            './images/siberian-husky-100800827-2000-9449ca147e0e4b819bce5189c2411188.jpg',
            './images/09-13.jpeg',
            './images/A-guide-to-German-Shepherds-characteristics-personality-lifespan-and-more-featured-image-1024x683.webp',
            './images/american-eskimo-dog.avif',
            './images/shutterstock_1974509900-1.jpg',
            './images/friendsofwilliamwalker_BorderCollie4zu3_c2a110eb-eb77-4f54-a81d-ca29e675e14f.jpg',
            './images/beagle-dog.jpg'
        ];

       // Start with the first image in the list (index 0)
let currentImageIndex = 0;

// Select the element with the class "hero" from the DOM
const heroSection = document.querySelector('.hero');

// Immediately set the background image of the hero section to the first image
heroSection.style.backgroundImage = `url('${backgroundImages[currentImageIndex]}')`;

// Function to change the background image to the next one in the array
function changeBackground() {
    // Move to the next image index
    // Use modulus (%) to loop back to 0 after reaching the last image
    currentImageIndex = (currentImageIndex + 1) % backgroundImages.length;
    
    // Update the background image based on the new index
    heroSection.style.backgroundImage = `url('${backgroundImages[currentImageIndex]}')`;
}

// Automatically run changeBackground() every 8 seconds (8000 milliseconds)
setInterval(changeBackground, 8000);

var firstName   = "benjamin";
var age    = 25;
var occupation = "developer";

console.log(firstName)
console.log(age)
console.log(occupation); 