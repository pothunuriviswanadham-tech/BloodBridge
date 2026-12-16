// BloodBridge Website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("BloodBridge Website Loaded Successfully!");

    const button = document.querySelector("button");

    if (button) {
        button.addEventListener("click", function () {
            alert("Thank you for supporting Blood Donation! ❤️");
        });
    }

});
