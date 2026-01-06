let mother_page = document.querySelector("header button")


mother_page.addEventListener("click", () => {
    window.location.href = "index.html"
})

let form = document.querySelector("form");
let footer = document.querySelector("footer");

let namee = document.querySelector(".name")
let inputName = document.querySelector(".cart-info :nth-child(1)")
let inputSurname = document.querySelector(".cart-info :nth-child(2)")
let duration = document.querySelector("#duration")
let date = document.querySelector(".date")
let number = document.querySelector(".number")
let cart_body_div=document.querySelector(".gff_cart")

form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
        alert("Zəhmət olmasa bütün sahələri doldurun!");
        return;
    }

    alert("Sifarişiniz qeydə alındı");

    namee.innerText = inputName.value + ' ' + inputSurname.value


    let cart_number_ = '';
    for (let i = 0; i < 16; i++) {
        let digit = Math.floor(Math.random() * 10);
        cart_number_ += digit;
    }

    number.innerText = cart_number_

    let selectValue = duration.value
    if (selectValue == '3') {

        date.innerText = '12/2029'
          cart_body_div.style.backgroundColor = 'green';
    }
    else {
        date.innerText = '12/2031'
        cart_body_div.style.backgroundColor = '#ffc700';
    }


    footer.style.display = 'block';

});



