const bookings = [
    {
    customerId:"C101",
    customerName:"Aadi",
    bookingId:"B1001",
    bookingDate:"2026-05-28",
    receiverName:"Rahul",
    address:"Delhi",
    amount:550,
    status:"Delivered"
    },
    {
    customerId:"C102",
    customerName:"Aman",
    bookingId:"B1002",
    bookingDate:"2026-05-26",
    receiverName:"Rohit",
    address:"Mumbai",
    amount:700,
    status:"Pending"
    },
    {
    customerId:"C103",
    customerName:"Ankit",
    bookingId:"B1003",
    bookingDate:"2026-05-24",
    receiverName:"Priya",
    address:"Pune",
    amount:600,
    status:"In Transit"
    },
    {
    customerId:"C104",
    customerName:"Neha",
    bookingId:"B1004",
    bookingDate:"2026-05-22",
    receiverName:"Vikas",
    address:"Indore",
    amount:450,
    status:"Delivered"
    },
    {
    customerId:"C105",
    customerName:"Riya",
    bookingId:"B1005",
    bookingDate:"2026-05-20",
    receiverName:"Kiran",
    address:"Bhopal",
    amount:800,
    status:"Pending"
    },
    {
    customerId:"C106",
    customerName:"Ajay",
    bookingId:"B1006",
    bookingDate:"2026-05-18",
    receiverName:"Amit",
    address:"Nagpur",
    amount:500,
    status:"Delivered"
    },
    {
    customerId:"C107",
    customerName:"Sanjay",
    bookingId:"B1007",
    bookingDate:"2026-05-16",
    receiverName:"Anu",
    address:"Jaipur",
    amount:620,
    status:"Delivered"
    },
    {
    customerId:"C108",
    customerName:"Pooja",
    bookingId:"B1008",
    bookingDate:"2026-05-14",
    receiverName:"Nitin",
    address:"Lucknow",
    amount:430,
    status:"In Transit"
    },
    {
    customerId:"C109",
    customerName:"Rakesh",
    bookingId:"B1009",
    bookingDate:"2026-05-12",
    receiverName:"Simran",
    address:"Chennai",
    amount:900,
    status:"Delivered"
    },
    {
    customerId:"C110",
    customerName:"Kavya",
    bookingId:"B1010",
    bookingDate:"2026-05-10",
    receiverName:"Deepak",
    address:"Hyderabad",
    amount:300,
    status:"Pending"
    },
    {
    customerId:"C111",
    customerName:"Anjali",
    bookingId:"B1011",
    bookingDate:"2026-05-08",
    receiverName:"Sahil",
    address:"Surat",
    amount:650,
    status:"Delivered"
    }
    ];
    
    let filteredBookings=[...bookings];
    let currentPage=1;
    const rowsPerPage=10;
    
    function renderTable(){
    
    filteredBookings.sort((a,b)=>
    new Date(b.bookingDate)-new Date(a.bookingDate));
    
    const start=(currentPage-1)*rowsPerPage;
    const end=start+rowsPerPage;
    
    const pageData=filteredBookings.slice(start,end);
    
    const tableBody=document.getElementById("bookingTableBody");
    
    tableBody.innerHTML="";
    
    pageData.forEach(booking=>{
    
    tableBody.innerHTML += `
    <tr>
    <td>${booking.customerId}</td>
    <td>${booking.customerName}</td>
    <td>${booking.bookingId}</td>
    <td>${booking.bookingDate}</td>
    <td>${booking.receiverName}</td>
    <td>${booking.address}</td>
    <td>₹${booking.amount}</td>
    <td>${booking.status}</td>
    </tr>
    `;
    });
    
    document.getElementById("pageInfo").innerText =
    `Page ${currentPage} of ${Math.ceil(filteredBookings.length/rowsPerPage)}`;
    
    document.getElementById("downloadSection").style.display =
    filteredBookings.length > 10 ? "block" : "none";
    }
    
    function applyFilters(){
    
    const customerId =
    document.getElementById("customerIdFilter").value.toLowerCase();
    
    const bookingId =
    document.getElementById("bookingIdFilter").value.toLowerCase();
    
    const bookingDate =
    document.getElementById("bookingDateFilter").value;
    
    const status =
    document.getElementById("statusFilter").value;
    
    filteredBookings = bookings.filter(booking =>
    
    (booking.customerId.toLowerCase().includes(customerId)) &&
    
    (booking.bookingId.toLowerCase().includes(bookingId)) &&
    
    (!bookingDate || booking.bookingDate === bookingDate) &&
    
    (!status || booking.status === status)
    
    );
    
    currentPage=1;
    renderTable();
    }
    
    function previousPage(){
    
    if(currentPage>1){
    currentPage--;
    renderTable();
    }
    }
    
    function nextPage(){
    
    const totalPages =
    Math.ceil(filteredBookings.length/rowsPerPage);
    
    if(currentPage<totalPages){
    currentPage++;
    renderTable();
    }
    }
    
    function downloadExcel(){
    alert("Excel download functionality will be implemented using SheetJS.");
    }
    
    function downloadPDF(){
    alert("PDF download functionality will be implemented using jsPDF.");
    }
    
    renderTable();