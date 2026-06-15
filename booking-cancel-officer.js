const bookings = [

    {
    bookingId:"B1001",
    customerId:"C101",
    userName:"Aadi",
    amount:500,
    status:"Booked"
    },
    
    {
    bookingId:"B1002",
    customerId:"C102",
    userName:"Rahul",
    amount:700,
    status:"Delivered"
    },
    
    {
    bookingId:"B1003",
    customerId:"C103",
    userName:"Neha",
    amount:600,
    status:"In Transit"
    },
    
    {
    bookingId:"B1004",
    customerId:"C104",
    userName:"Rohan",
    amount:450,
    status:"Booked"
    }
    
    ];
    
    function cancelBooking(){
    
    const bookingId =
    document.getElementById("bookingId")
    .value.trim().toLowerCase();
    
    const customerId =
    document.getElementById("customerId")
    .value.trim().toLowerCase();
    
    const userName =
    document.getElementById("userName")
    .value.trim().toLowerCase();
    
    const message =
    document.getElementById("message");
    
    message.innerHTML = "";
    
    const booking =
    bookings.find(item =>
    
    (!bookingId ||
    item.bookingId.toLowerCase() === bookingId)
    
    &&
    
    (!customerId ||
    item.customerId.toLowerCase() === customerId)
    
    &&
    
    (!userName ||
    item.userName.toLowerCase() === userName)
    
    );
    
    if(!booking){
    
    message.style.color = "red";
    
    message.innerHTML =
    "Booking cancel failed";
    
    return;
    }
    
    if(
    booking.status === "Delivered" ||
    booking.status === "In Transit"
    ){
    
    message.style.color = "red";
    
    message.innerHTML =
    "Booking cancel failed. Parcel status is "
    + booking.status;
    
    return;
    }
    
    /* Soft Cancel */
    
    booking.status = "Cancelled";
    
    message.style.color = "green";
    
    message.innerHTML =
    
    `Booking cancelled successfully and Booking Amount will be refunded to the customer account within 5 working days.<br>
    Booking ID : ${booking.bookingId}<br>
    Booking Amount : ₹${booking.amount}`;
    
    console.log(bookings);
    }