const button = document.getElementById("createBtn");
const form = document.getElementById("invoiceForm");

function getFormData(){
    const customerName = form.customerName.value;
    const customerAddress = form.customerAddress.value;
    const phone = form.phoneNumber.value;
    const orderDate = form.orderDate.value;

    if(customerName === "" || customerAddress === "" || phone === "" || orderDate === ""){
        return;
    }

    const invoiceData = {
        "customer_name": customerName,
        "customer_address": customerAddress,
        "phone_number": phone,
        "order_date": orderDate,
    }

    localStorage.setItem("invoiceData", JSON.stringify(invoiceData));

    window.open("invoice.html", "_self");
}

// button.addEventListener("click", getFormData);