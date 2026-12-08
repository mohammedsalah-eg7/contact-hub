var contactNameInput = document.getElementById("fullName");
var contactPhoneInput = document.getElementById("phoneNumber");
var contactEmailInput = document.getElementById("emailAddress");
var contactAddressInput = document.getElementById("address");
var contactGroupInput = document.getElementById("group");
var contactNotesInput = document.getElementById("notes");
var contactFavoriteInput = document.getElementById("isFavorite");
var contactEmergencyInput = document.getElementById("isEmergency");

var searchInput = document.getElementById("searchInput");

var addBtn = document.getElementById("saveContactBtn");
var updateBtn = document.getElementById("updateContactBtn");
var addContactBtn = document.getElementById("addContactBtn");
var modalTitle = document.getElementById("addContactModalLabel");

var contactModal = new bootstrap.Modal(
  document.getElementById("addContactModal")
);

var contactList = [];


if (localStorage.getItem("contacts") !== null) {
  contactList = JSON.parse(localStorage.getItem("contacts"));
}

var allRegex = {
  regexName: /^[A-Za-z ]{3,}$/,
  regexPhone: /^01[0-9]{9}$/,
  regexEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

var updatedIndex = 0;

function addContact() {
  if (
    isInputValid(allRegex.regexName, contactNameInput) &&
    isInputValid(allRegex.regexPhone, contactPhoneInput) &&
    isInputValid(allRegex.regexEmail, contactEmailInput)
  ) {
    var contact = {
      name: contactNameInput.value.trim(),
      phone: contactPhoneInput.value.trim(),
      email: contactEmailInput.value.trim(),
      address: contactAddressInput.value.trim(),
      group: contactGroupInput.value,
      notes: contactNotesInput.value.trim(),
      favorite: contactFavoriteInput.checked,
      emergency: contactEmergencyInput.checked,
    };

    contactList.push(contact);

    localStorage.setItem("contacts", JSON.stringify(contactList));

    contactModal.hide();

    search();
    displayFavorites();
    displayEmergency();
    updateCounters();

    resetToAllInputs();

    Swal.fire({
      title: "Good job!",
      text: "Contact added successfully",
      timer: 1000,
      showConfirmButton: false,
      icon: "success",
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
    });
  }
}

function resetToAllInputs() {
  contactNameInput.value = "";
  contactPhoneInput.value = "";
  contactEmailInput.value = "";
  contactAddressInput.value = "";
  contactGroupInput.value = "";
  contactNotesInput.value = "";
  contactFavoriteInput.checked = false;
  contactEmergencyInput.checked = false;

  contactNameInput.classList.remove("is-valid");
  contactPhoneInput.classList.remove("is-valid");
  contactEmailInput.classList.remove("is-valid");

  contactNameInput.nextElementSibling.classList.replace("d-block", "d-none");
  contactPhoneInput.nextElementSibling.classList.replace("d-block", "d-none");
  contactEmailInput.nextElementSibling.classList.replace("d-block", "d-none");

  modalTitle.innerText = "Add New Contact";
  updateBtn.classList.add("d-none");
  addBtn.classList.remove("d-none");
  updatedIndex = 0;
}

function displayData(contacts) {
  if (contacts.length === 0) {
    document.getElementById("rowData").innerHTML = `

    <div class="col-12 text-center py-5">
        <div class="mb-4">
          <i class="fas fa-address-book text-muted" style="font-size: 5rem;"></i>
        </div>
        <h2 class="h4 text-muted mb-3">No Contacts Found</h2>
        <p class="text-secondary">Click 'Add Contact' to get started</p>
      </div>

    `;

    return; 
  }

  var cartona = "";

  for (var i = 0; i < contacts.length; i++) {
    var avatarClass = "contact-avatar";
    avatarClass += i % 2 === 0 ? " bg-primary" : " bg-danger";
    if (contacts[i].favorite) {
      avatarClass += " favorite";
    }
    if (contacts[i].emergency) {
      avatarClass += " emergency";
    }

    var details = `
      <div class="contact-detail phone">
        <i class="fas fa-phone"></i>
        <span>${contacts[i].phone}</span>
      </div>
    `;
    details += `
      <div class="contact-detail email">
        <i class="fas fa-envelope"></i>
        <span>${contacts[i].email}</span>
      </div>
      `;
    if (contacts[i].address !== "") {
      details += `
      <div class="contact-detail address">
        <i class="fas fa-map-marker-alt"></i>
        <span>${contacts[i].address}</span>
      </div>
      `;
    }

    var tags = "";
    if (contacts[i].group !== "") {
      tags += `<span class="tag ${contacts[i].group.toLowerCase()}">${contacts[i].group.charAt(0).toUpperCase() + contacts[i].group.slice(1)}</span>`;
    }
    if (contacts[i].emergency) {
      tags += `<span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency</span>`;
    }
    if (tags !== "") {
      tags = `<div class="contact-tags">${tags}</div>`;
    }

    cartona += `

           <div class="col-md-6">
            <div class="contact-card">
              <div class="contact-header">
                <div class="${avatarClass}">${contacts[i].name.charAt(0).toUpperCase()}</div>
                <div class="contact-info">
                  <h4>${contacts[i].name}</h4>
                </div>
              </div>

              <div class="contact-details">${details}</div>

              ${tags}

              <div class="contact-actions">
                <a href="tel:${contacts[i].phone}" class="contact-action call" title="Call">
                  <i class="fas fa-phone"></i>
                </a>
                <a href="mailto:${contacts[i].email}" class="contact-action email" title="Email">
                  <i class="fas fa-envelope"></i>
                </a>
                <button onclick="toggleFavorite(${contacts.length < contactList.length ? contacts[i].oldIndex : i})" class="contact-action favorite ${contacts[i].favorite ? "active" : ""}" title="Favorite">
                  <i class="${contacts[i].favorite ? "fas" : "far"} fa-star"></i>
                </button>
                <button onclick="toggleEmergency(${contacts.length < contactList.length ? contacts[i].oldIndex : i})" class="contact-action emergency ${contacts[i].emergency ? "active" : ""}" title="Emergency">
                  <i class="${contacts[i].emergency ? "fas" : "far"} fa-heart"></i>
                </button>
                <button onclick="setDataToInputs(${contacts.length < contactList.length ? contacts[i].oldIndex : i})" class="contact-action" title="Edit">
                  <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteContact(${contacts.length < contactList.length ? contacts[i].oldIndex : i})" class="contact-action delete" title="Delete">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>

        `;
  }

  document.getElementById("rowData").innerHTML = cartona;
}

function displayFavorites() {
  var cartona = "";
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) {
      cartona += `
    <div class="sidebar-contact-card">
      <div class="sidebar-contact-avatar" style="background: #3b82f6">${contactList[i].name.charAt(0).toUpperCase()}</div>
      <div class="sidebar-contact-info">
        <h5>${contactList[i].name}</h5>
        <p>${contactList[i].phone}</p>
      </div>
      <a href="tel:${contactList[i].phone}" class="sidebar-call-btn favorites-call">
        <i class="fas fa-phone"></i>
      </a>
    </div>
  `;
    }
  }
  if (cartona === "") {
    cartona = '<p class="empty-state">No favorites yet</p>';
  }
  document.getElementById("favoritesList").innerHTML = cartona;
}

function displayEmergency() {
  var cartona = "";
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].emergency) {
      cartona += `
    <div class="sidebar-contact-card">
      <div class="sidebar-contact-avatar" style="background: #3b82f6">${contactList[i].name.charAt(0).toUpperCase()}</div>
      <div class="sidebar-contact-info">
        <h5>${contactList[i].name}</h5>
        <p>${contactList[i].phone}</p>
      </div>
      <a href="tel:${contactList[i].phone}" class="sidebar-call-btn emergency-call">
        <i class="fas fa-phone"></i>
      </a>
    </div>
  `;
    }
  }
  if (cartona === "") {
    cartona = '<p class="empty-state">No emergency contacts</p>';
  }
  document.getElementById("emergencyList").innerHTML = cartona;
}

function updateCounters() {
  var fav = 0;
  var emg = 0;
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) {
      fav++;
    }
    if (contactList[i].emergency) {
      emg++;
    }
  }
  document.getElementById("totalContacts").innerText = contactList.length;
  document.getElementById("favoritesCount").innerText = fav;
  document.getElementById("emergencyCount").innerText = emg;
  document.getElementById("contactsCount").innerText = contactList.length;
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete this contact? This action cannot be undone.",
    icon: "warning",

    showCancelButton: true,
    confirmButtonColor: "#C62222",
    cancelButtonColor: "#6B7280",
    confirmButtonText: "Yes, delete it!",
  }).then(function (result) {
    if (result.isConfirmed) {
      contactList.splice(index, 1);

      localStorage.setItem("contacts", JSON.stringify(contactList));

      search();
      displayFavorites();
      displayEmergency();
      updateCounters();

      Swal.fire({
        title: "Deleted!",
        text: "Your contact has been deleted.",
        icon: "success",
        showConfirmButton: false,
      });
    }
  });
}

function search() {
  var searchValue = searchInput.value;

  var filteredContacts = [];

  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name.toLowerCase().includes(searchValue.toLowerCase()) ||
      contactList[i].phone.toLowerCase().includes(searchValue.toLowerCase()) ||
      contactList[i].email.toLowerCase().includes(searchValue.toLowerCase())
    ) {

      contactList[i].oldIndex = i;

      filteredContacts.push(contactList[i]);
    }
  }

  displayData(filteredContacts);
}

function setDataToInputs(index) {
  updatedIndex = index;

  contactNameInput.value = contactList[index].name;
  contactPhoneInput.value = contactList[index].phone;
  contactEmailInput.value = contactList[index].email;
  contactAddressInput.value = contactList[index].address;
  contactGroupInput.value = contactList[index].group;
  contactNotesInput.value = contactList[index].notes;
  contactFavoriteInput.checked = contactList[index].favorite;
  contactEmergencyInput.checked = contactList[index].emergency;

  contactNameInput.classList.remove("is-valid");
  contactNameInput.classList.remove("is-invalid");
  contactPhoneInput.classList.remove("is-valid");
  contactPhoneInput.classList.remove("is-invalid");
  contactEmailInput.classList.remove("is-valid");
  contactEmailInput.classList.remove("is-invalid");

  contactNameInput.nextElementSibling.classList.replace("d-block", "d-none");
  contactPhoneInput.nextElementSibling.classList.replace("d-block", "d-none");
  contactEmailInput.nextElementSibling.classList.replace("d-block", "d-none");

  modalTitle.innerText = "Edit Contact";

 
  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  contactModal.show();
}

function updateContact() {
  if (
    isInputValid(allRegex.regexName, contactNameInput) &&
    isInputValid(allRegex.regexPhone, contactPhoneInput) &&
    isInputValid(allRegex.regexEmail, contactEmailInput)
  ) {
    Swal.fire({
      title: "Update Contact?",
      text: "Are you sure you want to save these changes?",
      icon: "question",

      showCancelButton: true,
      confirmButtonColor: "#16A34A",
      cancelButtonColor: "#6B7280",
      confirmButtonText: "Yes, update it!",
    }).then(function (result) {
      if (result.isConfirmed) {
        var index = updatedIndex;

        contactList[index].name = contactNameInput.value.trim();
        contactList[index].phone = contactPhoneInput.value.trim();
        contactList[index].email = contactEmailInput.value.trim();
        contactList[index].address = contactAddressInput.value.trim();
        contactList[index].group = contactGroupInput.value;
        contactList[index].notes = contactNotesInput.value.trim();
        contactList[index].favorite = contactFavoriteInput.checked;
        contactList[index].emergency = contactEmergencyInput.checked;

        
        localStorage.setItem("contacts", JSON.stringify(contactList));

        contactModal.hide();

        
        search();
        displayFavorites();
        displayEmergency();
        updateCounters();

        resetToAllInputs();

        Swal.fire({
          title: "Updated!",
          text: "Contact updated successfully",
          icon: "success",
          timer: 1000,
          showConfirmButton: false,
        });
      }
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please fix the errors before updating!",
    });
  }
}

function toggleFavorite(index) {
  contactList[index].favorite = !contactList[index].favorite;
  localStorage.setItem("contacts", JSON.stringify(contactList));
  search();
  displayFavorites();
  displayEmergency();
  updateCounters();
}

function toggleEmergency(index) {
  contactList[index].emergency = !contactList[index].emergency;
  localStorage.setItem("contacts", JSON.stringify(contactList));
  search();
  displayFavorites();
  displayEmergency();
  updateCounters();
}

function isInputValid(regex, input) {
  if (regex.test(input.value.trim())) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");

    input.nextElementSibling.classList.replace("d-block", "d-none");

    return true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");

    input.nextElementSibling.classList.replace("d-none", "d-block");

    return false;
  }
}

addContactBtn.onclick = resetToAllInputs;
addBtn.onclick = addContact;
updateBtn.onclick = updateContact;
searchInput.oninput = search;

search();
displayFavorites();
displayEmergency();
updateCounters();
