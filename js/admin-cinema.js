// Error elements
const error_Name = document.getElementById("error_Name");
const error_location = document.getElementById("error_location");
const error_facilities = document.getElementById("error_facilities");
const error_img = document.getElementById("error_img");

// Storage
let data = JSON.parse(localStorage.getItem("cinema_storage")) || [];
let editIndex = null;

// Validate Form
const validateForm = () => {
    let name = cinemaName.value.trim();
    let location = cinemaLocation.value.trim();
    let facilities = cinemaFacilities.value.trim();
    let file = cinema_img.files;

    let isValid = true;

    if (!name) {
        error_Name.innerHTML = "Required";
        error_Name.style.color = "red";
        isValid = false;
    } else error_Name.innerHTML = "";

    if (!location) {
        error_location.innerHTML = "Required";
        error_location.style.color = "red";
        isValid = false;
    } else error_location.innerHTML = "";

    if (!facilities) {
        error_facilities.innerHTML = "Required";
        error_facilities.style.color = "red";
        isValid = false;
    } else error_facilities.innerHTML = "";

    if (editIndex === null && file.length === 0) {
        error_img.innerHTML = "Required";
        error_img.style.color = "red";
        isValid = false;
    } else error_img.innerHTML = "";

    return isValid;
};

// Display Table Data
const datashow = () => {
    const body = document.getElementById("cinema-table-body");
    body.innerHTML = "";

    data.forEach((item, index) => {
        body.innerHTML += `
            <tr>
                <td>#${item.cid}</td>
                <td>${item.cinema_name}</td>
                <td>${item.cinema_location}</td>
                <td>${item.cinema_facilities}</td>
                <td><img src="${item.cinema_img}" width="60"></td>
                <td class="d-flex justify-content-evenly">
                    <button class="btn btn-warning btn-sm" onclick="editCinema(${index})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteData(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
};

// Page Load
document.addEventListener("DOMContentLoaded", datashow);

// Clear form
const clearForm = () => {
    cinemaName.value = "";
    cinemaLocation.value = "";
    cinemaFacilities.value = "";
    cinema_img.value = "";
    error_img.innerHTML = "";
    editIndex = null;
    addBtn.innerText = "Add +";
};

// Add New Cinema
const addData = () => {
    let cid = Math.floor(Math.random() * 10000);

    let imgURL = URL.createObjectURL(cinema_img.files[0]); // FIXED IMAGE

    data.push({
        cid,
        cinema_name: cinemaName.value.trim(),
        cinema_location: cinemaLocation.value.trim(),
        cinema_facilities: cinemaFacilities.value.trim(),
        cinema_img: imgURL
    });

    localStorage.setItem("cinema_storage", JSON.stringify(data));
    datashow();
};

// Delete
const deleteData = (index) => {
    data.splice(index, 1);
    localStorage.setItem("cinema_storage", JSON.stringify(data));
    datashow();
};

// Edit
const editCinema = (index) => {
    editIndex = index;
    let item = data[index];

    cinemaName.value = item.cinema_name;
    cinemaLocation.value = item.cinema_location;
    cinemaFacilities.value = item.cinema_facilities;

    error_img.innerHTML = `Current Image Loaded (choose new only if changing)`;
    error_img.style.color = "black";

    cinema_img.value = "";
    addBtn.innerText = "Update";

    const modal = new bootstrap.Modal(document.getElementById("addCinemaModal"));
    modal.show();
};

// Update
const updateData = () => {
    let item = data[editIndex];
    let newImage = item.cinema_img;

    if (cinema_img.files.length > 0) {
        newImage = URL.createObjectURL(cinema_img.files[0]); // FIXED IMAGE UPDATE
    }

    data[editIndex] = {
        ...item,
        cinema_name: cinemaName.value.trim(),
        cinema_location: cinemaLocation.value.trim(),
        cinema_facilities: cinemaFacilities.value.trim(),
        cinema_img: newImage
    };

    localStorage.setItem("cinema_storage", JSON.stringify(data));
    datashow();
};

// Form Submit
document.getElementById("cinemaform").addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (editIndex === null) addData();
    else updateData();

    clearForm();
});

