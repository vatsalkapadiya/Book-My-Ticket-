let err_name = document.getElementById("err-name");
let err_description = document.getElementById("err-description");
let error_img = document.getElementById("err-movie-img");
    let err_dropdown = document.getElementById("err-cinema-dropdown");


let movie_data = JSON.parse(localStorage.getItem("movie_storage")) || [];
let edit_index = null;

let tempTimes = [];

const validateForm = () => {
    let name = document.getElementById("MovieName").value.trim();
    let description = document.getElementById("Movie_Description").value.trim();
    let imgInput = document.getElementById("movie-img");
    let dropdown = document.getElementById("CinemaList");


    let isValid = true;

    if (name === "") {
        err_name.innerHTML = "This field is required";
        err_name.style.color = "red";
        isValid = false;
    } else err_name.innerHTML = "";

    if (description === "") {
        err_description.innerHTML = "This field is required";
        err_description.style.color = "red";
        isValid = false;
    } else err_description.innerHTML = "";

    if (edit_index === null) {
        if (!imgInput.files.length) {
            error_img.innerHTML = "Image required";
            error_img.style.color = "red";
            isValid = false;
        } else error_img.innerHTML = "";
    }

    if (tempTimes.length === 0) {
        isValid = false;
    }

    if (dropdown.value === "") {
        err_dropdown.innerHTML = "Cinema Required";
        err_dropdown.style.color = "red";
        isValid = false;
    } else {
        err_dropdown.innerHTML = "";
    }

    return isValid;
};

const load_Cinemas_List = () => {
    let cinemaData = JSON.parse(localStorage.getItem("cinema_storage")) || [];

    let dropdown = document.getElementById("CinemaList");
    dropdown.innerHTML = `<option value=""  disabled selected>Select Cinema</option>`;

    cinemaData.forEach(c => {
        let opt = document.createElement("option");
        opt.value = c.cid;
        opt.textContent = c.cinema_name;
        dropdown.appendChild(opt);
    });
};

load_Cinemas_List();

const TimeList = () => {
    let container = document.getElementById("timeList");
    container.innerHTML = "";

    tempTimes.forEach((t, i) => {
        container.innerHTML += `
            <span class="badge bg-dark me-2">
                ${t}
                <button onclick="removeTime(${i})" class="btn btn-danger btn-sm ms-1">x</button>
            </span>
        `;
    });
};

const removeTime = (i) => {
    tempTimes.splice(i, 1);
    TimeList();
};

document.getElementById("addTimeBtn").addEventListener("click", () => {
    let t = document.getElementById("ShowTimeInput").value;
    if (t === "") {
        return;
    }
    if (tempTimes.includes(t)) {
        return;
    }

    tempTimes.push(t);
    TimeList();
});

const datashow = () => {
    let body = document.getElementById("movie-table-body");
    body.innerHTML = "";

    movie_data.forEach((movie, i) => {
        body.innerHTML += `
            <tr>
                <td>#${movie.mid}</td>
                <td>${movie.name}</td>
                <td>${movie.description}</td>
                <td>${movie.cinema_name}</td>
                <td>${movie.time.join("<br>")}</td>
                <td><img src="../assets/img/${movie.img}" width="60"></td>
                <td>
                    <button onclick="edit_movie_data_get(${i})" class="btn btn-warning btn-sm">Edit</button>
                    <button onclick="delete_movie_data(${i})" class="btn btn-danger btn-sm">Delete</button>
                </td>
            </tr>
        `;
    });
};

datashow();

const add_movie_data = () => {
    let name = document.getElementById("MovieName").value.trim();
    let description = document.getElementById("Movie_Description").value.trim();
    let cinema_id = document.getElementById("CinemaList").value;

    let file = document.getElementById("movie-img");
    let imgName = file.files.length ? file.files[0].name : "";

    let cinemaData = JSON.parse(localStorage.getItem("cinema_storage")) || [];
    let cinemaItem = cinemaData.find(c => c.cid == cinema_id);

    movie_data.push({
        mid: Math.floor(Math.random() * 10000),
        name,
        description,
        cinema_id,
        cinema_name: cinemaItem.cinema_name,
        time: [...tempTimes],
        img: imgName
    });

    localStorage.setItem("movie_storage", JSON.stringify(movie_data));

    tempTimes = [];
    TimeList();
    datashow();
};

const delete_movie_data = (index) => {
    movie_data.splice(index, 1);
    localStorage.setItem("movie_storage", JSON.stringify(movie_data));
    datashow();
};

const edit_movie_data_get = (i) => {
    edit_index = i;

    let m = movie_data[i];

    document.getElementById("MovieName").value = m.name;
    document.getElementById("Movie_Description").value = m.description;
    document.getElementById("CinemaList").value = m.cinema_id;

    tempTimes = [...m.time];
    TimeList();

    document.getElementById("movie-img").value = "";
    document.getElementById("movie_add").innerHTML = "Update";

    new bootstrap.Modal(document.getElementById("AddMovieModal")).show();
};

const edit_movie_data_set = () => {
    let name = document.getElementById("MovieName").value.trim();
    let description = document.getElementById("Movie_Description").value.trim();
    let cinema_id = document.getElementById("CinemaList").value;

    let file = document.getElementById("movie-img");
    let newImg = movie_data[edit_index].img;

    if (file.files.length) {
        newImg = file.files[0].name;
    }

    let cinemaData = JSON.parse(localStorage.getItem("cinema_storage")) || [];
    let cinemaItem = cinemaData.find(c => c.cid == cinema_id);

    movie_data[edit_index] = {
        ...movie_data[edit_index],
        name,
        description,
        cinema_id,
        cinema_name: cinemaItem.cinema_name,
        time: [...tempTimes],
        img: newImg
    };

    localStorage.setItem("movie_storage", JSON.stringify(movie_data));

    edit_index = null;
    tempTimes = [];
    TimeList();
    datashow();
    document.getElementById("movie_add").innerHTML = "Add +";
};

const clear_movei_modal = () => {
    document.getElementById("MovieName").value = "";
    document.getElementById("Movie_Description").value = "";
    document.getElementById("CinemaList").value = "Select Cinema";
    document.getElementById("ShowTimeInput").value = "";
    document.getElementById("movie-img").value = "";

    tempTimes = [];
    TimeList();
};

document.getElementById("movie_add").addEventListener("click", (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (edit_index === null) add_movie_data();
    else edit_movie_data_set();

    clear_movei_modal();
});
