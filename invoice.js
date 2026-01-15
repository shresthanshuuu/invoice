const data = JSON.parse(localStorage.getItem("invoiceData"));
const customerName = data.customer_name;
const customerAddress = data.customer_address;
const payMethod = data.payment_method;
const phone_number = data.phone_number;
const items = data.items;
const orderDate = data.order_date;

function mapPaymentMethod(value) {
    switch (value) {
        case "upi":
            return "UPI";
        case "cash":
            return "Cash Payment";
        case "cod":
            return "Cash On Delivery";
        default:
            return "None";
    }
}

function createItemTable() {
    const table = document.getElementById("table-body");

    for(const item of items){
    const row = `<tr>
    <td>${item.item_name}</td>
    <td>${item.item_price}</td>
    <td>${item.item_quant}</td>
    <td>${item.item_t_price}</td>
</tr>`

        table.insertAdjacentHTML("beforeend", row);
    }
}

function calculateTotalCost(){
    let total = 0;
    for(const item of items){
        total += Number(item.item_t_price);
    }

    return total;
}

function setData() {
    const cust_name_elem = document.getElementById("customerName").querySelector("p");
    const cust_add_elem = document.getElementById("customerAddress").querySelector("pre");
    const cust_phone_elem = document.getElementById("phoneNumber").querySelector("p");
    const payment_method = document.getElementById("payMethod").querySelector("p");
    const total_price = document.getElementById("totalPrice").querySelector("p");
    const order_date = document.getElementById("orderDate").querySelector("p");
    const delivery_date = document.getElementById("deliveryDate").querySelector("p");


    const totalCost = calculateTotalCost();
    const dateObj = new Date(orderDate);

    cust_name_elem.textContent += customerName;
    cust_add_elem.textContent += customerAddress;
    cust_phone_elem.textContent += phone_number;
    payment_method.textContent += mapPaymentMethod(payMethod);
    createItemTable();
    total_price.textContent += totalCost;
    order_date.textContent += dateObj.toDateString();
    delivery_date.textContent += (new Date()).toDateString();
}

setData();
// localStorage.removeItem("invoiceData");