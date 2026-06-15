const feedbackData = [

    {
    orderId:"B1001",
    customerName:"Aadi",
    feedback:"Parcel delivered safely and on time.",
    rating:5,
    dateTime:"2026-06-20 10:30 AM"
    },
    
    {
    orderId:"B1002",
    customerName:"Rahul",
    feedback:"Packaging was excellent.",
    rating:4,
    dateTime:"2026-06-19 04:15 PM"
    },
    
    {
    orderId:"B1003",
    customerName:"Neha",
    feedback:"Delivery delayed by one day.",
    rating:3,
    dateTime:"2026-06-18 11:10 AM"
    },
    
    {
    orderId:"B1004",
    customerName:"Rohan",
    feedback:"Very good service.",
    rating:5,
    dateTime:"2026-06-17 01:20 PM"
    },
    
    {
    orderId:"B1005",
    customerName:"Anjali",
    feedback:"Satisfied with delivery.",
    rating:4,
    dateTime:"2026-06-16 09:40 AM"
    },
    
    {
    orderId:"B1006",
    customerName:"Karan",
    feedback:"Package arrived damaged.",
    rating:2,
    dateTime:"2026-06-15 05:00 PM"
    }
    
    ];
    
    let filteredFeedback = [...feedbackData];
    let currentPage = 1;
    const rowsPerPage = 5;
    
    function renderTable(){
    
    const start =
    (currentPage - 1) * rowsPerPage;
    
    const pageData =
    filteredFeedback.slice(start,
    start + rowsPerPage);
    
    const tableBody =
    document.getElementById(
    "feedbackTableBody"
    );
    
    tableBody.innerHTML = "";
    
    pageData.forEach(item => {
    
    tableBody.innerHTML += `
    <tr>
    <td>${item.orderId}</td>
    <td>${item.customerName}</td>
    <td>${item.feedback}</td>
    <td>${item.rating} ★</td>
    <td>${item.dateTime}</td>
    </tr>
    `;
    
    });
    
    document.getElementById("pageInfo")
    .innerText =
    `Page ${currentPage} of ${
    Math.ceil(
    filteredFeedback.length /
    rowsPerPage
    )
    }`;
    }
    
    function applyFilters(){
    
    const orderId =
    document.getElementById(
    "orderIdFilter"
    ).value.toLowerCase();
    
    const customer =
    document.getElementById(
    "customerFilter"
    ).value.toLowerCase();
    
    const rating =
    document.getElementById(
    "ratingFilter"
    ).value;
    
    filteredFeedback =
    feedbackData.filter(item =>
    
    item.orderId
    .toLowerCase()
    .includes(orderId)
    
    &&
    
    item.customerName
    .toLowerCase()
    .includes(customer)
    
    &&
    
    (!rating ||
    item.rating ==
    rating)
    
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
    filteredFeedback.length /
    rowsPerPage
    );
    
    if(currentPage < totalPages){
    
    currentPage++;
    
    renderTable();
    }
    }
    
    renderTable();