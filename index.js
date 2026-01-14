const button = document.getElementById("createBtn");
const form = document.getElementById("invoiceForm");

function collectItemData(){
    const itemData = [];

    const tableBody = document.getElementById("table-body");
    const rows = tableBody.children;

    for (const row of rows){
        const item = {
            "item_name": row.querySelector('[name^="itemName"]').value.trim(),
            "item_price": row.querySelector('[name^="itemPrice"]').value.trim(),
            "item_quant": row.querySelector('[name^="itemQuantity"]').value.trim(),
            "item_t_price": row.querySelector('[name^="itemTPrice"]').value.trim()
        }
        itemData.push(item);
    }

    return itemData;
}

function getFormData() {
    const customerName = form.customerName.value.trim();
    const customerAddress = form.customerAddress.value.trim();
    const phone = form.phoneNumber.value.trim();
    const paymentMethod = form.paymentMethod.value;
    const orderDate = form.orderDate.value;

    const items = collectItemData();

    const invoiceData = {
        "customer_name": customerName,
        "customer_address": customerAddress,
        "phone_number": phone,
        "payment_method": paymentMethod,
        "order_date": orderDate,
        "items": items,
    }

    localStorage.setItem("invoiceData", JSON.stringify(invoiceData));

    window.open("invoice.html", "_self");
}

let tableIndex = 1;

function addItemRow() {
    const table = document.getElementById("table-body");
    if(table.children.length >= 100){
        return;
    }
    table.insertAdjacentHTML("beforeend", `<tbody>
            <tr id="${tableIndex}">
                <td><img src="minus.png" alt="" class="remove" id="remove-btn" onclick="removeItemRow('${tableIndex}')"></td>
                <td><input name="itemName" autocomplete="off" required></td>
                <td><input name="itemPrice" autocomplete="off" required></td>
                <td><input name="itemQuantity" autocomplete="off" required></td>
                <td><input name="itemTPrice" autocomplete="off" required></td>
            </tr>
        </tbody>`);
        tableIndex++;
}

function removeItemRow(index){
    const table = document.getElementById("table-body");
    if(table.children.length <= 1){
        return;
    }
    const row = document.getElementById(index);
    row.remove();
}

const submit = document.getElementById("invoiceForm");

submit.addEventListener("submit", (e) =>{
    e.preventDefault();

    getFormData();

    form.customerAddress.value = "";
    form.paymentMethod.value = "";
});