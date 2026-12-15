// ROOM BOOKING BUTTON

function bookRoom() {

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

}

// BOOKING FORM

function submitBooking(event) {

    event.preventDefault();

    alert("Your booking request has been submitted!");

    event.target.reset();

    return false;

}

// CONTACT FORM

function submitContact(event) {

    event.preventDefault();

    alert("Thank you! Your message has been received.");

    event.target.reset();

    return false;

}