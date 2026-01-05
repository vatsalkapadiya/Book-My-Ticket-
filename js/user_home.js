let cinemaList = JSON.parse(localStorage.getItem("cinema_storage")) || [];

const showCinemaUI = () => {
    const box = document.getElementById("homeCinemaBox");
    box.innerHTML = "";

    cinemaList.forEach(item => {
        box.innerHTML += `
            <div class="cinema-card">
                <img src="${item.cinema_img}" width="200">
                <h3>${item.cinema_name}</h3>
                <p>${item.cinema_location}</p>
                <p>${item.cinema_facilities}</p>
            </div>
        `;
    });
};

showCinemaUI();
