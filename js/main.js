


var fullNameElement = document.getElementById("fullName");
var phoneNumberElement = document.getElementById("phoneNumber");
var emailAddressElement = document.getElementById("emailAddress");
var addressElement = document.getElementById("address");

var notesElement = document.getElementById("notes");
var isFavoriteElement = document.getElementById("isFavorite");
var isEmergencyElement = document.getElementById("isEmergency");
var saveContactBtn = document.getElementById("saveContactBtn");
var modelElement = document.getElementById("addContactModal");
var rowDataElement = document.getElementById("rowData");
// contact count
var totalContactsElement = document.getElementById("totalContacts");
var favoritesCountElement = document.getElementById("favoritesCount");
var emergencyCountElement = document.getElementById("emergencyCount");
var updateContactBtn = document.getElementById("updateContactBtn");
var saveContactBtn = document.getElementById("saveContactBtn");
var searchInput = document.getElementById("searchInput");
var contactList = [];


// Load existing contacts from localStorage
if (localStorage.getItem("contactList") != null) {
    contactList = JSON.parse(localStorage.getItem("contactList"));
}
displayContacts();
function saveContact() {





    var newContact = {
        fullName: fullNameElement.value,
        phoneNumber: phoneNumberElement.value,
        emailAddress: emailAddressElement.value,
        address: addressElement.value,
        notes: notesElement.value,
        isFavorite: isFavoriteElement.checked,
        isEmergency: isEmergencyElement.checked
    }
    contactList.push(newContact);

    Swal.fire({
        title: "contact saved",

        icon: "success"
    });
    closeModal();
    displayContacts()


    localStorage.setItem("contactList", JSON.stringify(contactList));
}
function clearForm() {
    fullNameElement.value = "";
    phoneNumberElement.value = "";
    emailAddressElement.value = "";
    addressElement.value = "";
    notesElement.value = "";
    isFavoriteElement.checked = false;
    isEmergencyElement.checked = false;
}

function closeModal() {
    bootstrap.Modal.getInstance(modelElement).hide();
    clearForm();
}




function displayContacts() {
    var favcount = 0;
    var emergencycount = 0;
    var box = "";
    for (var i = 0; i < contactList.length; i++) {
        box += `
  <div class="col-md-6">

                  <div class="contact-card">
                    <div class="contact-header">
                      <div class="contact-avatar ${contactList[i].isFavorite && "favorite"} ${contactList[i].isEmergency && "emergency"} bg-danger">
                       AL
                      </div>
                      <div class="contact-info">
                        <h4>${contactList[i].fullName}</h4>
                      </div>
                    </div>
                    <div class="contact-details">
                      <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${contactList[i].phoneNumber}</span>
                      </div>
                      <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${contactList[i].emailAddress}</span>
                      </div>
                      <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${contactList[i].address}</span>
                      </div>
                    </div>
                    <div class="contact-tags">
                      <span class="tag other">Other</span>
                    </div>
                    <div class="contact-actions">
                      <button class="contact-action call" title="Call">
                        <i class="fas fa-phone"></i>
                      </button>
                      <button class="contact-action email" title="Email">
                        <i class="fas fa-envelope"></i>
                      </button>
                      <button class="contact-action ${contactList[i].isFavorite && "active"}  favorite" title="Favorite">
                        <i class="far fa-star"></i>
                      </button>
                      <button class="contact-action ${contactList[i].isEmergency && "active"}  emergency" title="Emergency">
                        <i class="far fa-heart"></i>
                         
                      </button>

                      <button 
                          data-bs-toggle="modal" data-bs-target="#addContactModal"
                         class="contact-action" onclick="updateContact(${i})" title="Edit">
                        <i class="fas fa-edit"></i>
                      </button>
                      <button class="contact-action" onclick="deleteContact(${i})" title="Delete">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>



                </div>`


        if (contactList[i].isFavorite) {
            favcount++;

        }
        if (contactList[i].isEmergency) {
            emergencycount++;
        }
        rowDataElement.innerHTML = box;
        totalContactsElement.textContent = contactList.length;
        favoritesCountElement.textContent = favcount;
        emergencyCountElement.textContent = emergencycount;

    }

}
function deleteContact(index) {
    contactList.splice(index, 1);
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayContacts();
}

var globalIndex ; 
function updateContact(index) {
    globalIndex = index;
    fullNameElement.value = contactList[index].fullName;
    phoneNumberElement.value = contactList[index].phoneNumber;
    emailAddressElement.value = contactList[index].emailAddress;
    addressElement.value = contactList[index].address;
    notesElement.value = contactList[index].notes;
    isFavoriteElement.checked = contactList[index].isFavorite;
    isEmergencyElement.checked = contactList[index].isEmergency;
     saveContactBtn.classList.add("d-none");
     updateContactBtn.classList.remove("d-none");
}
function updatefunction() {
    
    contactList[globalIndex].fullName = fullNameElement.value;
    contactList[globalIndex].phoneNumber = phoneNumberElement.value;
    contactList[globalIndex].emailAddress = emailAddressElement.value;
    contactList[globalIndex].address = addressElement.value;
    contactList[globalIndex].notes = notesElement.value;
    contactList[globalIndex].isFavorite = isFavoriteElement.checked;
    contactList[globalIndex].isEmergency = isEmergencyElement.checked;
   saveContactBtn.classList.remove("d-none");
   updateContactBtn.classList.add("d-none");
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayContacts();
    closeModal();
}

function searchContacts() {
    var searchTerm = searchInput.value.toLowerCase();
    var temp="";
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].fullName.toLowerCase().includes(searchTerm) || contactList[i].phoneNumber.toLowerCase().includes(searchTerm) || contactList[i].emailAddress.toLowerCase().includes(searchTerm) || contactList[i].address.toLowerCase().includes(searchTerm)) {
            temp += `<div class="col-md-6">

                  <div class="contact-card">
                    <div class="contact-header">
                      <div class="contact-avatar ${contactList[i].isFavorite && "favorite"} ${contactList[i].isEmergency && "emergency"} bg-danger">
                       AL
                      </div>
                      <div class="contact-info">
                        <h4>${contactList[i].fullName}</h4>
                      </div>
                    </div>
                    <div class="contact-details">
                      <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${contactList[i].phoneNumber}</span>
                      </div>
                      <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${contactList[i].emailAddress}</span>
                      </div>
                      <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${contactList[i].address}</span>
                      </div>
                    </div>
                    <div class="contact-tags">
                      <span class="tag other">Other</span>
                    </div>
                    <div class="contact-actions">
                      <button class="contact-action call" title="Call">
                        <i class="fas fa-phone"></i>
                      </button>
                      <button class="contact-action email" title="Email">
                        <i class="fas fa-envelope"></i>
                      </button>
                      <button class="contact-action ${contactList[i].isFavorite && "active"}  favorite" title="Favorite">
                        <i class="far fa-star"></i>
                      </button>
                      <button class="contact-action ${contactList[i].isEmergency && "active"}  emergency" title="Emergency">
                        <i class="far fa-heart"></i>
                         
                      </button>

                      <button 
                          data-bs-toggle="modal" data-bs-target="#addContactModal"
                         class="contact-action" onclick="updateContact(${i})" title="Edit">
                        <i class="fas fa-edit"></i>
                      </button>
                      <button class="contact-action" onclick="deleteContact(${i})" title="Delete">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>



                </div>`
        }
        document.getElementById("rowData").innerHTML = temp;
    }
}