const cardNum = document.getElementById("cardNumber");
const cvv2Num = document.getElementById("cvv2Number");
const expirationNum = document.getElementById("expirationNumber");
const addBtn = document.querySelector(".confrim button");
const carts = document.getElementById("cart");
const deleteAllbtn = document.querySelector(".delete button");
const editNum = document.getElementById("editCardNum");
const editCvv2 = document.getElementById("editCvv");
const editDate = document.getElementById("editDate");
const submit = document.getElementById("submit");
const cancel = document.getElementById("closebtn");
const editBox = document.getElementById("box");

let cardToEditElement = null;

function getBankInfo(cardnumber) {
    if (cardnumber.startsWith("60377015")) {
        return {
            className: "keshavarzi",
            logo: "../bank cart/src/img/keshavarzi.png",
            bg: "../bank cart/src/img/all.png" };
    } else if (cardnumber.startsWith("62802312")) {
        return {
            className: "maskan",
            logo: "../bank cart/src/img/maskan.png",
            bg: "../bank cart/src/img/all.png" };
    } else {
        return { className: "",
            logo: "",
            bg: "" };
    }
}

addBtn.addEventListener("click", () => {
    let cardnumber = cardNum.value.trim();
    let cvv2number = cvv2Num.value.trim();
    let date = expirationNum.value.trim();

    if (cardnumber.length !== 16) {
        alert("شماره کارت را با دقت وارد کنید");
        return;
    }
    if (cvv2number.length < 3 || cvv2number.length > 4) {
        alert("cvv2 را با دقت وارد کنید");
        return;
    }

if (date.length !== 4) {
        alert("تاریخ کارت را با دقت وارد کنید");
        return;
    }

const bank = getBankInfo(cardnumber);

    const newCard = document.createElement("div");
    newCard.classList.add("card-item");

    if (bank.className){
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

carts.appendChild(newCard);

    cardNum.value = "";
    cvv2Num.value = "";
    expirationNum.value = "";
    updateDelete();
});

carts.addEventListener('click', (e) => {
    if (e.target.classList.contains('edit-btn')) {
        cardToEditElement = e.target.closest('.card-item');

        const currentNum = cardToEditElement.querySelector('.num-display').innerText;
        const currentDate = cardToEditElement.querySelector('.date-display').innerText.replace('تاریخ انقضا: ', '');
        const currentCvv = cardToEditElement.querySelector('.cvv-display').innerText.replace('CVV2: ', '');

        editNum.value = currentNum;
        editCvv2.value = currentCvv;

        editDate.value = currentDate;editBox.style.display = 'block';
    }
});

submit.addEventListener("click", function() {
    if (cardToEditElement) {
        const bank = getBankInfo(editNum.value);

        cardToEditElement.querySelector('.num-display').innerText = editNum.value;
        cardToEditElement.querySelector('.date-display').innerText = `تاریخ انقضا: ${editDate.value}`;
        cardToEditElement.querySelector('.cvv-display').innerText = `CVV2: ${editCvv2.value}`;

        cardToEditElement.className = 'card-item';
        if (bank.className) cardToEditElement.classList.add(bank.className);

    }

editBox.style.display = "none";
    cardToEditElement = null;
});

cancel.addEventListener("click", () => {
    editBox.style.display = "none";
    cardToEditElement = null;
});

function updateDelete() {
    if (carts.children.length > 0) {
        deleteAllbtn.disabled = false;
        deleteAllbtn.style.opacity = '1';
    } else {
        deleteAllbtn.disabled = true;
        deleteAllbtn.style.opacity = '0.5';
    }
}

deleteAllbtn.addEventListener("click", () => {
    carts.innerHTML = '';
    updateDelete();
});

updateDelete();