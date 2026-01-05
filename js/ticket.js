let seats = document.querySelector(".all-seats");
for (let i = 0; i < 59; i++) {
    let randint = Math.floor(Math.random() * 5);
    let booked = randint === 1 ? "booked" : "";

    seats.insertAdjacentHTML(
        "beforeend",
        `<input type ="checkbox" name="tickets" id ="s${i + 2}"/>
        <label for="s${i + 2}" class="seat ${booked}"></label>`
    )
}

let tickets = seats.querySelectorAll("input");
tickets.forEach((ticket)=> {
ticket.addEventListener("change",()=>{
    if (ticket.nextElementSibling.classList.contains("booked")) {
      ticket.checked = false;
      return;
    }
    
    let amount = document.querySelector(".amount").innerHTML;
    let count = document.querySelector(".count").innerHTML;

    amount = Number(amount);
    count = Number(count);

    if(ticket.checked){
        count +=1;
        amount +=200;
    }
    else{
        count -=1;
        amount -=200;
    }
    document.querySelector(".amount").innerHTML=amount;
    document.querySelector(".count").innerHTML=count;
})
})