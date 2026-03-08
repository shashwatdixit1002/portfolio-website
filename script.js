function scrollToSection(){
document.getElementById("projects").scrollIntoView({
behavior:"smooth"
});
}

document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

document.getElementById("formMessage").innerText =
"Message sent successfully!";

});