    // ERR MSG 
    let err_cinema = document.getElementById("err-cinema-dropdown");
    let err_movie = document.getElementById("err-movie-dropdown");
    let err_time = document.getElementById("err-time-dropdown");
    let err_seat = document.getElementById("err-seat-msg");
    let err_price = document.getElementById("err-price-msg");

    // STORAGE 
    let seat_data = JSON.parse(localStorage.getItem("seat_storage")) || [];
    let edit_index = null;

    // VALIDATION 
    const validateForm = () => {
        let cinema = document.getElementById("CinemaList").value;
        let movie = document.getElementById("movieList").value;
        let time = document.getElementById("timeList").value;
        let seat = document.getElementById("totalseat").value.trim();
        let price = document.getElementById("totalprice").value.trim();

        let ISVALID = true;

        if (cinema === "") {
            err_cinema.innerHTML = "Cinema Required";
            err_cinema.style.color = "red";
            ISVALID = false;
        } else err_cinema.innerHTML = "";

        if (movie === "") {
            err_movie.innerHTML = "Movie Required";
            err_movie.style.color = "red";
            ISVALID = false;
        } else err_movie.innerHTML = "";

        if (time === "") {
            err_time.innerHTML = "Time Required";
            err_time.style.color = "red";
            ISVALID = false;
        } else err_time.innerHTML = "";

        if (seat === "") {
            err_seat.innerHTML = "Enter Seat";
            err_seat.style.color = "red";
            ISVALID = false;
        } else err_seat.innerHTML = "";

        if (price === "") {
            err_price.innerHTML = "Enter Price";
            err_price.style.color = "red";
            ISVALID = false;
        } else err_price.innerHTML = "";

        return ISVALID;
    };

    // CINEMA DROPDOWN 
    const load_Cinemas_List = () => {
        let data = JSON.parse(localStorage.getItem("cinema_storage")) || [];
        let drop = document.getElementById("CinemaList");
        drop.innerHTML = `<option value="" disabled selected>Select Cinema</option>`;

        data.forEach(c => {
            drop.innerHTML += `<option value="${c.cid}">${c.cinema_name}</option>`;
        });
    };
    load_Cinemas_List();

    // MOVIE DROPDOWN 
    const load_Movie_List = () => {
        let data = JSON.parse(localStorage.getItem("movie_storage")) || [];
        let drop = document.getElementById("movieList");
        drop.innerHTML = `<option value="" disabled selected>Select Movie</option>`;

        data.forEach(m => {
            drop.innerHTML += `<option value="${m.mid}">${m.name}</option>`;
        });
    };
    load_Movie_List();

    //  TIME DROPDOWN 
    const load_Time_List = () => {
        let mid = document.getElementById("movieList").value;
        let data = JSON.parse(localStorage.getItem("movie_storage")) || [];
        let movie = data.find(m => m.mid == mid);

        let drop = document.getElementById("timeList");
        drop.innerHTML = `<option value="" disabled selected>Select Time</option>`;

        if (!movie) return;

        movie.time.forEach(t => {
            drop.innerHTML += `<option value="${t}">${t}</option>`;
        });
    };
    document.getElementById("movieList").addEventListener("change", load_Time_List);

    // INSERT SEAT 
    const insertSeat = () => {
        if (!validateForm()) return;

        let newSeat = {
            sid: Math.floor(Math.random() * 10000),
            cid: document.getElementById("CinemaList").value,
            mid: document.getElementById("movieList").value,
            time: document.getElementById("timeList").value,
            seat: document.getElementById("totalseat").value.trim(),
            price: document.getElementById("totalprice").value.trim()
        };

        seat_data.push(newSeat);
        localStorage.setItem("seat_storage", JSON.stringify(seat_data));

        displaySeat();
        resetForm();
    };

    // UPDATE SEAT SET DATA
    const updateSeat = () => {
        if (!validateForm()) return;

        seat_data[edit_index].cid = document.getElementById("CinemaList").value;
        seat_data[edit_index].mid = document.getElementById("movieList").value;
        seat_data[edit_index].time = document.getElementById("timeList").value;
        seat_data[edit_index].seat = document.getElementById("totalseat").value.trim();
        seat_data[edit_index].price = document.getElementById("totalprice").value.trim();

        localStorage.setItem("seat_storage", JSON.stringify(seat_data));

        displaySeat();
        resetForm();
    };

    // RESET FORM 
    const resetForm = () => {
        document.getElementById("CinemaList").value = "";
        document.getElementById("movieList").value = "";
        document.getElementById("timeList").innerHTML = `<option value="" disabled selected>Select Time</option>`;
        document.getElementById("totalseat").value = "";
        document.getElementById("totalprice").value = "";

        edit_index = null;

        document.getElementById("seat_add").innerText = "Add +";
    };

    // EDIT GET DATA
    const openEdit = (i) => {
        let s = seat_data[i];
        edit_index = i;

        document.getElementById("CinemaList").value = s.cid;
        document.getElementById("movieList").value = s.mid;

        load_Time_List();
        document.getElementById("timeList").value = s.time;

        document.getElementById("totalseat").value = s.seat;
        document.getElementById("totalprice").value = s.price;

        document.getElementById("seat_add").innerText = "Update";

        let modal = new bootstrap.Modal(document.getElementById("addSeatModal"));
        modal.show();
    };

    // DELETE SEAT 
    const deleteSeat = (i) => {
        seat_data.splice(i, 1);
        localStorage.setItem("seat_storage", JSON.stringify(seat_data));
        displaySeat();
    };

    // DISPLAY TABLE 
    const displaySeat = () => {
        let tbl = document.getElementById("seat-Table");
        tbl.innerHTML = "";

        let cinemaData = JSON.parse(localStorage.getItem("cinema_storage")) || [];
        let movieData = JSON.parse(localStorage.getItem("movie_storage")) || [];

        seat_data.forEach((s, i) => {
            let cinema = cinemaData.find(c => c.cid == s.cid)?.cinema_name || "-";
            let movie = movieData.find(m => m.mid == s.mid)?.name || "-";

            tbl.innerHTML += `
                <tr>
                    <td>#${s.sid}</td>
                    <td>${cinema}</td>
                    <td>${movie}</td>
                    <td>${s.time}</td>
                    <td>${s.seat}</td>
                    <td>${s.price}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="openEdit(${i})">Edit</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteSeat(${i})">Delete</button>
                    </td>
                </tr>
            `;
        });
    };
    displaySeat();

    // add BUTTON  
    document.getElementById("seat_add").onclick = () => {
        if (edit_index === null) insertSeat();
        else updateSeat();
    };
