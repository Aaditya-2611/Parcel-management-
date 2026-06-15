const currentCustomerId = "C101";

const bookings = [

{
customerId:"C101",
bookingId:"B1001",
bookingDate:"2026-06-15",
receiverName:"Rahul",
address:"Delhi",
amount:500,
status:"Delivered"
},

{
customerId:"C101",
bookingId:"B1002",
bookingDate:"2026-06-12",
receiverName:"Amit",
address:"Mumbai",
amount:700,
status:"Booked"
},

{
customerId:"C101",
bookingId:"B1003",
bookingDate:"2026-06-10",
receiverName:"Neha",
address:"Pune",
amount:650,
status:"Cancelled"
},

{
customerId:"C101",
bookingId:"B1004",
bookingDate:"2026-06-08",
receiverName:"Karan",
address:"Indore",
amount:450,
status:"Delivered"
},

{
customerId:"C101",
bookingId:"B1005",
bookingDate:"2026-06-06",
receiverName:"Riya",
address:"Bhopal",
amount:900,
status:"Delivered"
},

{
customerId:"C101",
bookingId:"B1006",
bookingDate:"2026-06-04",
receiverName:"Anjali",
address:"Jaipur",
amount:550,
status:"Booked"
},

{
customerId:"C101",
bookingId:"B1007",
bookingDate:"2026-06-03",
receiverName:"Vikas",
address:"Nagpur",
amount:600,
status:"Delivered"
},

{
customerId:"C101",
bookingId:"B1008",
bookingDate:"2026-06-02",
receiverName:"Priya",
address:"Lucknow",
amount:400,
status:"Delivered"
},

{
customerId:"C101",
bookingId:"B1009",
bookingDate:"2026-06-01",
receiverName:"Rohit",
address:"Surat",
amount:750,
status:"Booked"
},

{
customerId:"C101",
bookingId:"B1010",
bookingDate:"2026-05-29",
receiverName:"Sahil",
address:"Chennai",
amount:500,
status:"Delivered"
},

{
customerId:"C101",
bookingId:"B1011",
bookingDate:"2026-05-25",
receiverName:"Deepak",
address:"Hyderabad",
amount:800,
status:"Delivered"
}

];

let filteredBookings =
bookings
.filter(
item =>
item.customerId === currentCustomerId
)
.sort(
(a,b)=>
new Date(b.bookingDate)
-
new Date(a.bookingDate)
);

let currentPage = 1;
const rowsPerPage = 10;

function renderTable(){

const start =
(currentPage-1)
*
rowsPerPage;

const pageData =
filteredBookings.slice(
start,
start + rowsPerPage
);

const tableBody =
document.getElementById(
"bookingTableBody"
);

tableBody.innerHTML = "";

pageData.forEach(item=>{

tableBody.innerHTML += `
<tr>
<td>${item.customerId}</td>
<td>${item.bookingId}</td>
<td>${item.bookingDate}</td>
<td>${item.receiverName}</td>
<td>${item.address}</td>
<td>₹${item.amount}</td>
<td>${item.status}</td>
</tr>
`;

});

document.getElementById(
"pageInfo"
).innerText =
`Page ${currentPage} of ${
Math.ceil(
filteredBookings.length /
rowsPerPage
)
}`;

document.getElementById(
"downloadSection"
).style.display =
filteredBookings.length > 10
? "block"
: "none";
}

function applyFilters(){

const bookingId =
document.getElementById(
"bookingIdFilter"
).value.toLowerCase();

const bookingDate =
document.getElementById(
"bookingDateFilter"
).value;

const status =
document.getElementById(
"statusFilter"
).value;

filteredBookings =
bookings.filter(item =>

item.customerId ===
currentCustomerId

&&

item.bookingId
.toLowerCase()
.includes(bookingId)

&&

(!bookingDate ||
item.bookingDate
=== bookingDate)

&&

(!status ||
item.status
=== status)

);

currentPage = 1;

renderTable();
}

function previousPage(){

if(currentPage > 1){

currentPage--;

renderTable();
}
}

function nextPage(){

const totalPages =
Math.ceil(
filteredBookings.length /
rowsPerPage
);

if(currentPage < totalPages){

currentPage++;

renderTable();
}
}

function downloadExcel(){

alert(
"Excel download functionality can be integrated using SheetJS."
);

}

function downloadPDF(){

alert(
"PDF download functionality can be integrated using jsPDF."
);

}

renderTable();