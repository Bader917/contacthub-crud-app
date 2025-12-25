var addContactButton = document.getElementById('addContactBtn');
var contactModle = document.getElementById('contact-modle');
var closeBtnContactModle = document.getElementById('close-btn');
var saveContactBtn = document.getElementById('save-contact-btn');
var updateContactBtn = document.getElementById('update-contact-btn');
var cancelContactBtn = document.getElementById('cancel-contact-btn');
var userPhoto = document.getElementById('user-photo');
var userPhotoInput = document.getElementById('user-photo-input');
var contactList = document.getElementById('contact-list');
var searchInput = document.getElementById('search-input');
var updetedUserId;

// Form Data
var fullNameInput = document.getElementById('f-name-input');
var phoneInput = document.getElementById('phone-input');
var emailInpu = document.getElementById('email-input');
var adressInput = document.getElementById('adress-input');
var groupeInput = document.getElementById('groupe-input');
var noteInput = document.getElementById('note-input');
var favInput = document.getElementById('fav-input');
var emeInput = document.getElementById('eme-input');

var totalContactlength = document.getElementById('total-contact-count');

// Array To Set Users Contact
var usersList;

if (localStorage.getItem('usersContact') == null) {
    usersList = [];
} else {
    usersList = JSON.parse(localStorage.getItem('usersContact'));
    displayContact();
}


// Show Contact Modle Page
addContactButton.onclick = () => {
    contactModle.classList.remove('d-none');
}

// Hide Contact Modle Page
closeBtnContactModle.onclick = () => {
    contactModle.classList.add('d-none');
    saveContactBtn.classList.remove('d-none');
    updateContactBtn.classList.add('d-none');
    clearFormInputs();
}

// Hide Contact Modle Page
cancelContactBtn.onclick = (e) => {
    e.preventDefault();
    contactModle.classList.add('d-none');
    saveContactBtn.classList.remove('d-none');
    updateContactBtn.classList.add('d-none');
    clearFormInputs();
}

// Live preview User Image
var userImageBase64 = "";

userPhotoInput.onchange = () => {
    var rederFiles = new FileReader();
    rederFiles.readAsDataURL(userPhotoInput.files[0]);

    rederFiles.onload = () => {
        userPhoto.setAttribute('src', rederFiles.result);
        userImageBase64 = rederFiles.result;
    };
}

// Validation & Set Data To Local Storage
function addContact(event) {
    event.preventDefault();

    var errorsObj = validation();
    var errorObjValue = Object.values(errorsObj);

    var userData = {
        userid: Date.now(),
        fullName: fullNameInput.value,
        phone: phoneInput.value,
        email: emailInpu.value,
        adress: adressInput.value,
        groupe: parseInt(groupeInput.value),
        note: noteInput.value,
        favorit: favInput.checked,
        emergency: emeInput.checked,
        userImage: userImageBase64
    }

    if (errorObjValue.length > 0) {
        errorObjValue.map((error) => {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error,
            });
        }).join("");
    }

    else {
        usersList.push(userData);
        clearFormInputs();
        displayContact();
        localStorage.setItem('usersContact', JSON.stringify(usersList));
        document.getElementById('total-contact-count').innerHTML = usersList.length;
        Swal.fire({
            title: "Add Contact Successfulley",
            icon: "success",
            draggable: true
        });

        displayFavContacts();
        displayEmeContacts();
        contactModle.classList.add('d-none');
    }
}

// Clear Data From Form Inputs
function clearFormInputs() {
    fullNameInput.value = "";
    phoneInput.value = "";
    emailInpu.value = "";
    adressInput.value = "";
    groupeInput.value = "";
    noteInput.value = "";
    favInput.checked = false;
    emeInput.checked = false;
}

function displayContact() {
    var HTMLMarkup = "";

    usersList.map((user) => {
        var groupNames = { 1: "Family", 2: "Friends", 3: "Work", 4: "School", 5: "Other" };
        var groupValue = groupNames[user.groupe] || "";
        HTMLMarkup +=

            `
                <div class="col-md-6">
                    <div class="card rounded-4 p-3">
                        <div class="d-flex align-items-center mb-3">

                            <div class="rounded-circle user-img-box position-relative me-4">
                                <img src="${user.userImage ? user.userImage : "./assets/imges/phone.webp"}"
                                    class="w-100 h-100 rounded" alt="">

                                ${user.favorit ? `
                                    <span class="fav-badge">
                                        <i class="fa-solid fa-star"></i>
                                    </span>
                                ` : ""}

                                ${user.emergency ? `
                                    <span class="eme-badge">
                                        <i class="fa-solid fa-heart"></i>
                                    </span>
                                ` : ""}
                            </div>

                            <div class="flex-grow-1">
                                <h6 class="mb-1 fw-bold">${user.fullName}</h6>
                                <div
                                    class="text-muted small d-flex align-items-center gap-2">
                                    <i class="fa-solid fa-phone text-primary"></i>
                                    <div class="fw-bold">${user.phone}</div>
                                </div>
                            </div>
                        </div>

                        <div class="mail-box d-flex align-items-center py-2 ${user.email ? "d-block" : "d-none"}">
                            <div class="mail-icon rounded-2 me-2 d-flex align-items-center justify-content-center"><i class="fa-solid fa-envelope fs-7"></i></div>
                            <div class="fw-bold fs-7">${user.email}</div>
                        </div>

                        <div>
                            <div class="adress-box d-flex py-2 ${user.adress ? "d-block" : "d-none"}">
                                <div class="adress-icon rounded-2 me-2 d-flex align-items-center justify-content-center"><i class="fa-solid fs-7 fa-location-dot"></i></div>
                                <div class="fw-bold fs-7">${user.adress}</div>
                            </div>

                            <div class="${user.groupe ? "d-block" : "d-none"} py-1">
                                <div class="text-muted users-groupe-box py-1 px-2 ${groupValue.length > 2 ? "d-block" : "d-none"}">${groupValue}</div>
                            </div>
                        </div>

                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <div class="d-flex">
                                <div class="rounded-2 me-3 phone-icon d-flex align-items-center justify-content-center">
                                    <a href="tel:${user.phone}"><i class="fa-solid fa-phone"></i></a>
                                </div>
                                
                                <div class="rounded-2 email-icon ${user.email ? "d-block" : "d-none"} d-flex align-items-center justify-content-center">
                                         <a href="mailto:${user.email}"><i class="fa-solid fa-envelope"></i></a>
                                </div>

                            </div>

                            <div class="text-muted d-flex align-items-center gap-2">
                                <button class="fav-em-btn py-1 px-2 rounded" onclick="toggleFavorite(${user.userid})">
                                    <i class="fa-star fs-7 ${user.favorit ? "fa-solid text-warning" : "fa-regular"}"></i>
                                </button>

                                <button class="fav-em-btn py-1 px-2 rounded" onclick="toggleEmergency(${user.userid})">
                                    <i class="fa-heart fs-7 ${user.emergency ? "fa-solid text-warning" : "fa-regular"}"></i>
                                </button>

                                <button class="set-update-btn rounded py-1 px-2" onclick="setFromToUpdate(${user.userid})">
                                    <i class="fa-solid fs-7 fa-pen"></i>
                                </button>

                                <button class="delete-btn rounded py-1 px-2" onclick="deleteContact(${user.userid})">
                                    <i class="fa-solid fs-7 fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `
    })

    document.getElementById('contact-list').innerHTML = HTMLMarkup;

    // Show Length Of Users Count
    totalContactlength.innerHTML = usersList.length;
}

function setFromToUpdate(id) {
    updetedUserId = id;
    var updatedUser = usersList.find((user) => user.userid === id);

    // Handle show & hide Updete Button
    contactModle.classList.remove('d-none');
    updateContactBtn.classList.remove('d-none');
    saveContactBtn.classList.add('d-none');

    fullNameInput.value = updatedUser.fullName;
    emailInpu.value = updatedUser.email;
    phoneInput.value = updatedUser.phone;
    adressInput.value = updatedUser.adress;
    groupeInput.value = updatedUser.groupe;
    noteInput.value = updatedUser.note;
    favInput.checked = updatedUser.favorit;
    emeInput.checked = updatedUser.emergency;

    userPhoto.src = updatedUser.userImage || "./assets/imges/phone.webp";
    userImageBase64 = updatedUser.userImage || "";
}

// Update Contact Function
function upadateContactData(e) {
    e.preventDefault();

    contactModle.classList.add('d-none');

    var userData = usersList.find((user) => user.userid === updetedUserId);

    userData.fullName = fullNameInput.value;
    userData.email = emailInpu.value;
    userData.phone = phoneInput.value;
    userData.adress = adressInput.value;
    userData.groupe = groupeInput.value;
    userData.favorit = favInput.checked;
    userData.emergency = emeInput.checked;

    userData.userImage = userImageBase64;

    localStorage.setItem('usersContact', JSON.stringify(usersList));

    displayContact();

    contactModle.classList.add('d-none');

    displayFavContacts();
    displayEmeContacts();

    Swal.fire({
        title: "Updeted!",
        text: "Contact has been Updatded.",
        icon: "success"
    });

    clearFormInputs();
}

// Delete Contact Function
function deleteContact(id) {
    Swal.fire({
        title: "Are you sure?",
        text: "Do you really want to delete the contact !",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Delete"
    }).then((result) => {
        if (result.isConfirmed) {

            var filteredUsersAfterDeleted = usersList.filter((users) => users.userid !== id);

            usersList = filteredUsersAfterDeleted;

            displayContact();

            localStorage.setItem('usersContact', JSON.stringify(usersList));

            contactModle.classList.add('d-none');

            Swal.fire({
                title: "Deleted!",
                text: "Contact been deleted.",
                icon: "success"
            });

            displayFavContacts();
            displayEmeContacts();
        }
    });
}

function isPhoneExist(phone, currentId = null) {
    return usersList.some((user) =>
        user.phone === phone && user.userid !== currentId
    );
}

function searchContact() {
    searchInput.oninput = () => {
        var word = searchInput.value.toLowerCase();

        var userSearch = usersList.filter(user =>
            user.fullName.toLowerCase().includes(word) || user.phone.includes(word) || user.adress.toLowerCase().includes(word)
        );

        var HTMLMarkup = userSearch
            .map(user => `
                <div class="col-md-6">
                    <div class="card rounded-4 p-3">
                        <div class="d-flex align-items-center mb-3">

                            <div
                                class="rounded-circle user-img-box d-flex align-items-center justify-content-center me-4">
                                <img src="${user.userImage ? user.userImage : "./assets/imges/phone.webp"}" class="w-100 h-100 rounded" alt="">
                            </div>

                            <div class="flex-grow-1">
                                <h6 class="mb-1 fw-bold">${user.fullName}</h6>
                                <div
                                    class="text-muted small d-flex align-items-center gap-2">
                                    <i class="fa-solid fa-phone text-primary"></i>
                                    <div class="fw-bold">${user.phone}</div>
                                </div>
                            </div>
                        </div>

                        <div class="mail-box d-flex align-items-center py-2 ${user.email ? "d-block" : "d-none"}">
                            <div class="mail-icon rounded-2 me-2 d-flex align-items-center justify-content-center"><i class="fa-solid fa-envelope fs-7"></i></div>
                            <div class="fw-bold fs-7">${user.email}</div>
                        </div>

                        <div class="adress-box d-flex py-2 ${user.adress ? "d-block" : "d-none"}">
                            <div class="adress-icon rounded-2 me-2 d-flex align-items-center justify-content-center"><i class="fa-solid fs-7 fa-location-dot"></i></div>
                            <div class="fw-bold fs-7">${user.adress}</div>
                        </div>

                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <div class="rounded-2 phone-icon d-flex align-items-center justify-content-center">
                                <a href="tel:${user.phone}"><i class="fa-solid fa-phone"></i></a>
                            </div>

                            <div class="text-muted d-flex align-items-center gap-2">
                                <button class="fav-em-btn py-1 px-2 rounded" onclick="toggleFavorite(${user.userid})">
                                    <i class="fa-star fs-7 ${user.favorit ? "fa-solid text-warning" : "fa-regular"}"></i>
                                </button>

                                <button class="fav-em-btn py-1 px-2 rounded" onclick="toggleEmergency(${user.userid})">
                                    <i class="fa-heart fs-7 ${user.emergency ? "fa-solid text-warning" : "fa-regular"}"></i>
                                </button>

                                <button class="set-update-btn rounded py-1 px-2" onclick="setFromToUpdate(${user.userid})">
                                    <i class="fa-solid fs-7 fa-pen"></i>
                                </button>

                                <button class="delete-btn rounded py-1 px-2" onclick="deleteContact(${user.userid})">
                                    <i class="fa-solid fs-7 fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `)
            .join("");

        contactList.innerHTML = HTMLMarkup;
    };
}

function toggleFavorite(id) {
    var user = usersList.find((user) => user.userid === id);
    user.favorit = !user.favorit;

    localStorage.setItem('usersContact', JSON.stringify(usersList));

    displayContact();
    displayFavContacts();
}

function getFavContacts() {
    return usersList.filter(user => user.favorit === true);
}

function displayFavContacts() {
    var favList = getFavContacts();
    var HTMLMarkup = "";

    if (favList.length === 0) {
        HTMLMarkup = `<p class="text-muted text-center">No favorite contacts</p>`;
    } else {
        favList.map(user => {
            HTMLMarkup += redisplayEme$Fav(user);
        });
    }

    document.getElementById('fav-contact-data').innerHTML = HTMLMarkup;
    document.getElementById('favorites-contact-count').innerHTML = favList.length;
}

function toggleEmergency(id) {
    var user = usersList.find((user) => user.userid === id);
    user.emergency = !user.emergency;

    localStorage.setItem('usersContact', JSON.stringify(usersList));
    displayContact();
    displayEmeContacts();
}

function getEmeContacts() {
    return usersList.filter(user => user.emergency === true);
}

function displayEmeContacts() {
    var emeList = getEmeContacts();
    var HTMLMarkup = "";

    if (emeList.length === 0) {
        HTMLMarkup = `<p class="text-muted text-center">No eme contacts</p>`;
    } else {
        emeList.map(user => {
            HTMLMarkup += redisplayEme$Fav(user);
        });
    }

    document.getElementById('emergency-contact-menu').innerHTML = HTMLMarkup;
    document.getElementById('emergency-contact-count').innerHTML = emeList.length;
}

window.onload = function () {
    displayContact();
    displayFavContacts();
    displayEmeContacts();
};

function redisplayEme$Fav(user) {
    return `
                <div class="mb-3 mx-3">
                    <div class="card rounded-4 p-3">
                        <div class="d-flex align-items-center mb-3">

                            <div
                                class="rounded-circle user-img-box d-flex align-items-center justify-content-center me-4">
                                <img src="${user.userImage ? user.userImage : "./assets/imges/phone.webp"}" class="w-100 h-100 rounded" alt="">
                            </div>

                            <div class="flex-grow-1">
                                <h6 class="mb-1 fw-bold">${user.fullName}</h6>
                                <div
                                    class="text-muted small d-flex align-items-center gap-2">
                                    <i class="fa-solid fa-phone text-primary"></i>
                                    <div class="fw-bold">${user.phone}</div>
                                </div>
                            </div>
                        </div>

                        <div class="mail-box d-flex align-items-center py-2 ${user.email ? "d-block" : "d-none"}">
                            <div class="mail-icon rounded-2 me-2 d-flex align-items-center justify-content-center"><i class="fa-solid fa-envelope fs-7"></i></div>
                            <div class="fw-bold fs-7">${user.email}</div>
                        </div>
                    </div>
                </div>
            `;
}

function validation() {
    var regex = {
        name: /^[a-zA-Z\u0600-\u06FF]{3,10}(?:\s[a-zA-Z\u0600-\u06FF]{3,10}){0,2}$/,
        phone: /^01[0125][0-9]{8}$/,
        email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/,
    }

    var errors = {};

    if (regex.name.test(fullNameInput.value) == false) {
        errors.name = "Name Is Not Valid";
    }

    if (regex.phone.test(phoneInput.value) == false) {
        errors.phone = "Please Enter Egyption Phone Number";
    }

    if (regex.email.test(emailInpu.value) == false) {
        errors.email = "This Email Is Not Valid";
    }

    return errors;
}