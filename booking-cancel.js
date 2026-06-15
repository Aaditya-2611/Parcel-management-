const bookings = [

    {
    bookingId:"B1001",
    status:"Booked"
    },
    
    {
    bookingId:"B1002",
    status:"Delivered"
    },
    
    {
    bookingId:"B1003",
    status:"Booked"
    },
    
    {
    bookingId:"B1004",
    status:"Cancelled"
    }
    
    ];
    
    function cancelBooking(){
    
    const bookingId =
    document.getElementById("bookingId")
    .value
    .trim();
    
    const message =
    document.getElementById("message");
    
    message.innerHTML = "";
    
    if(bookingId === ""){
    
    message.style.color = "red";
    
    message.innerHTML =
    "Please enter Booking ID";
    
    return;
    }
    
    const booking =
    bookings.find(
    item =>
    item.bookingId === bookingId
    );
    
    if(!booking){
    
    message.style.color = "red";
    
    message.innerHTML =
    "Booking cancel failed, incorrect Booking ID";
    
    return;
    }
    
    if(booking.status !== "Booked"){
    
    message.style.color = "red";
    
    message.innerHTML =
    "Only booked parcels can be cancelled";
    
    return;
    }
    
    /* Soft Cancel */
    
    booking.status = "Cancelled";
    
    message.style.color = "green";
    
    message.innerHTML =
    `Booking cancelled successfully. Booking ID : ${booking.bookingId}`;
    
    console.log(bookings);
    
    }
    