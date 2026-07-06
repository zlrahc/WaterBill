console.log("Test Hello");

let transactionCount = 0;

const billingForm = document.getElementById("billingForm");
const consumerName = document.getElementById("name");
const consumption = document.getElementById("consumption");
const consumerType = document.getElementById("type");
const transactionText = document.getElementById("transactionText");
const receiptOutput = document.getElementById("receiptOutput");

const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxE2WCQ3cqj2Nh8wzLRv8bbvQwW7Nrn5QUP8XupdKaMigvP7yJk3sfd112Ixf4CdJhs3g/exec";

billingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = consumerName.value.trim();
    const consumptionValue = parseFloat(consumption.value);
    const typeValue = consumerType.value;

    if (nameValue === "" || isNaN(consumptionValue) || consumptionValue <= 0) {
        alert("Please enter valid information.");
        return;
    }

    let rate = 0;

    if (consumptionValue <= 20) {
        rate = 25;
    } else if (consumptionValue <= 40) {
        rate = 35;
    } else if (consumptionValue <= 60) {
        rate = 45;
    } else {
        rate = 60;
    }

    const totalAmount = consumptionValue * rate;

    let discountPercent = 0;

    if (typeValue === "Senior Citizen") {
        discountPercent = 0.25;
    } else if (typeValue === "Solo Parent") {
        discountPercent = 0.15;
    }

    const discountAmount = totalAmount * discountPercent;
    const finalBillAmount = totalAmount - discountAmount;

    transactionCount++;
    transactionText.textContent = `Transaction Processed: ${transactionCount}`;


    receiptOutput.innerHTML = `
        <strong>Customer Name:</strong> ${nameValue}<br>
        <strong>Customer Type:</strong> ${typeValue}<br>
        <strong>Consumption:</strong> ${consumptionValue.toFixed(2)} m³<br>
        <strong>Rate per m³:</strong> ₱${rate.toFixed(2)}<br>
        <strong>Gross Total:</strong> ₱${totalAmount.toFixed(2)}<br>
        <strong>Discount:</strong> ₱${discountAmount.toFixed(2)}<br>
        <hr>
        <strong>Total Payable:</strong>
        <span style="color:green;font-size:20px;">
            ₱${finalBillAmount.toFixed(2)}
        </span>
    `;

    const formData = new URLSearchParams();

    formData.append("formType", "waterbill");
    formData.append("name", nameValue);
    formData.append("consumption", consumptionValue);
    formData.append("type", typeValue);
    formData.append("rate", rate);
    formData.append("totalAmount", totalAmount);
    formData.append("discountAmount", discountAmount);
    formData.append("finalBillAmount", finalBillAmount);

    fetch(WEB_APP_URL, {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        console.log(result);

        if (result === "Success") {
            alert("Record saved successfully!");
            clearField();
        } else {
            alert("Failed to save record.");
        }
    })
    .catch(error => {
        console.error(error);
        alert("Error connecting to Google Apps Script.");
    });
});

function clearField() {
    billingForm.reset();
    receiptOutput.innerHTML = "";
}

document.querySelectorAll("button")[1].addEventListener("click", function (e) {
    e.preventDefault();
    clearField();
});

