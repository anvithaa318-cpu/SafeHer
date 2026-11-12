// SOS Emergency Button

function sendSOS() {
let confirmSOS = confirm("Are you sure you need emergency help?");
if (!confirmSOS) return;

```
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

if (contacts.length === 0) {
    alert("Please add an emergency contact first!");
    return;
}

getLocation(function(lat, lon) {
    let mapLink = "https://www.google.com/maps?q=" + lat + "," + lon;

    let message = "EMERGENCY! I need help. My current location: " + mapLink;

    // Use the first trusted contact
    let phone = contacts[0].phone;

    let smsLink = "sms:" + phone + "?body=" + encodeURIComponent(message);

    window.location.href = smsLink;
});
```

}




// Get Current Location

function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(

            function(position) {

                let latitude = position.coords.latitude;
                let longitude = position.coords.longitude;

                let mapLink =
                "https://www.google.com/maps?q="
                + latitude + "," + longitude;

                document.getElementById("location").innerHTML =
                "Location detected! <br>" +
                "<a href='" + mapLink +
                "' target='_blank'>View My Location</a>";

            },

            function() {

                alert("Unable to access location. Please allow location permission.");

            }

        );

    }

    else {

        alert("Geolocation is not supported by your browser.");

    }

}


// Find Nearby Emergency Services

function findNearby() {

    if (!navigator.geolocation) {
        alert("Location unavailable.");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        function(position) {

            let lat = position.coords.latitude;
            let lon = position.coords.longitude;

            let url =
            "https://www.google.com/maps/search/police+stations+hospitals/@"
            + lat + "," + lon + ",14z";

            window.open(url, "_blank");

        },

        function() {
            alert("Please enable location permission.");
        }

    );
}
// Emergency Contacts

function addContact() {

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();

    if (name === "" || !/^\+?[0-9]{10,15}$/.test(phone)) {
        alert("Enter a valid name and phone number.");
        return;
    }

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    contacts.push({ name: name, phone: phone });

    localStorage.setItem("contacts", JSON.stringify(contacts));

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";

    displayContacts();
}

function displayContacts() {

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    let list = document.getElementById("contactList");

    if (!list) return;

    list.innerHTML = "";

    contacts.forEach(function(contact, index) {

        list.innerHTML += `
            <div class="contact-item">
                <h3>${contact.name}</h3>
                <p>${contact.phone}</p>
                <button onclick="deleteContact(${index})">Delete</button>
            </div>
        `;
    });
}

function deleteContact(index) {

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    contacts.splice(index, 1);

    localStorage.setItem("contacts", JSON.stringify(contacts));

    displayContacts();
}

displayContacts();
let journeyTimer;

function startJourney() {

    let destination = document.getElementById("destination").value;
    let duration = Number(document.getElementById("duration").value);

    if (destination.trim() === "" || duration <= 0) {
        alert("Enter destination and valid duration.");
        return;
    }

    let seconds = duration * 60;

    clearInterval(journeyTimer);

    document.getElementById("timer").innerHTML = "Journey Started!";

    journeyTimer = setInterval(function() {

        seconds--;

        document.getElementById("timer").innerHTML =
            "Time Remaining: " + Math.floor(seconds / 60) +
            " min " + (seconds % 60) + " sec";

        if (seconds <= 0) {

            clearInterval(journeyTimer);

            alert("Journey time completed! Please confirm your safety.");

        }

    }, 1000);
}

function safeArrival() {

    clearInterval(journeyTimer);

    document.getElementById("timer").innerHTML = "You are Safe!";

    alert("Your journey has been marked as completed.");

}
function enableLocation() {

    navigator.geolocation.getCurrentPosition(

        function() {

            document.getElementById("privacyStatus").innerHTML =
                "Location access granted.";

        },

        function() {

            document.getElementById("privacyStatus").innerHTML =
                "Location access denied.";

        }

    );
}

function disableLocation() {

    document.getElementById("privacyStatus").innerHTML =
        "Stop location sharing by closing active location sessions or revoking browser permission in site settings.";

}