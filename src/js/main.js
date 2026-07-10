const cardNum = document.getElementById("cardNumber");
const cvv2Num = document.getElementById("cvv2Number");
const expirationNum = document.getElementById("expirationNumber");
const addBtn = document.querySelector(".confrim button");
const carts = document.getElementById("cart");
const deleteAllbtn = document.querySelector(".delete button");

let cardToEdit = null;

function getBankInfo(cardnumber) {
    if (cardnumber.startsWith("60377015")) {
        return {
            className: "keshavarzi",
            logo: "../img/bg.jpg",
            bg: "../img/all.png"
        };

} else if (cardnumber.startsWith("62802312")) {
        return {
            className: "maskan",
            logo: "../img/maskan.png",
            bg: "../img/all.png"
        };

} else {
        return {
            className: "",
            logo: "",
            bg: ""
        };
    }
}

addBtn.addEventListener("click", () => {
    const cardnumber = cardNum.value.trim();
    const cvv2number = cvv2Num.value.trim();
    const date = expirationNum.value.trim();

    if (cardnumber.length < 16 || cardnumber.length > 16) {
        alert("شماره کارت را با دقت وارد کنید");
        return;
    }

if (cvv2number.length < 3|| cvv2number.length > 4) {
        alert("cvv2 را با دقت وارد کنید");
        return;
    }

    if (date.length < 4 || date.length > 4) {
        alert("تاریخ کارت را درست وارد کنید");
        return;
    }

const bank = getBankInfo(cardnumber);

    const newCard = document.createElement("div");
    newCard.classList.add("card-item");

    if (bank.className) {
        newCard.classList.add(bank.className);
    }

newCard.innerHTML = `
        <div class="card-images">
            ${bank.bg ? `<img src="${bank.bg}" alt="bg" class="bg-img">` : ""}
            ${bank.logo ? `<img src="${bank.logo}" alt="bank-logo" class="bank-logo">` : ""}
        </div>
        <div class="card-info">
           <div class="cardnum">
                <p class="num-display">${cardnumber}</p>
           </div>
           <div class="middle">
                <div class="card-date">
                    <p class="date-display">تاریخ انقضا: ${date}</p>
                </div>
                <div class="card-cvv2">
                    <p class="cvv-display">CVV2: ${cvv2number}</p>
                </div>
           </div>
           <div class="down">
                <button class="edit-btn">ویرایش</button>
           </div>
        </div>
    `;


carts.addEventListener('click', (e) => {
    if(e.target.classList.contains('edit-btn')){
        const cardElement = e.target.closest('.card');
        cardToEdit = cardElement;

        document.getElementById('box').style.display = 'block';
    }
});

document.getElementById('submit').addEventListener('click', (e) => {
    e.preventDefault();

    const newNum = document.getElementById('editCardNum').value;
    const newDate = document.getElementById('editDate').value;
    const newCvv = document.getElementById('editCvv').value;

    if (cardToEdit) {

        const numDisplay = cardToEdit.querySelector('.num-display');
        const dateDisplay = cardToEdit.querySelector('.date-display');
        const cvvDisplay = cardToEdit.querySelector('.cvv-display');

        if (numDisplay) numDisplay.innerText = newNum;
        if (dateDisplay) dateDisplay.innerText = `تاریخ: ${newDate}`;
        if (cvvDisplay) cvvDisplay.innerText = `CVV2: ${newCvv}`;

        document.getElementById('editCardNum').value = '';
        document.getElementById('editDate').value = '';
        document.getElementById('editCvv').value = '';

    document.getElementById('box').style.display = 'none';
    }
});


carts.appendChild(newCard);

    cardNum.value = "";
    cvv2Num.value = "";
    expirationNum.value = "";
});


function updateDelete() {
    if(carts.children.length > 0){
        deleteAllbtn.disabled = true;
        deleteAllbtn.style.opacity = '1';
    }else {
        deleteAllbtn.disabled = false;
        deleteAllbtn.style.opacity = '0.5';
    }
}
deleteAllbtn.addEventListener("click" , () => {
    carts.innerHTML = '';
    updateDelete();
});

updateDelete();