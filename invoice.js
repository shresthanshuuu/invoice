const data = JSON.parse(localStorage.getItem("invoiceData"));

console.log(data.customer_name, data.customer_address, data.phone_number, data.order_date);