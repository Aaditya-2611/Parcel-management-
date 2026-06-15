document
.getElementById("feedbackForm")
.addEventListener("submit", function(event){

event.preventDefault();

const rating =
document.getElementById("rating").value;

const feedback =
document.getElementById("feedback").value.trim();

const error =
document.getElementById("errorMessage");

error.innerHTML = "";

if(rating === ""){
    error.innerHTML = "Please select a rating";
    return;
}

if(feedback.length < 10){
    error.innerHTML =
    "Feedback must contain at least 10 characters";
    return;
}

if(feedback.length > 500){
    error.innerHTML =
    "Feedback cannot exceed 500 characters";
    return;
}

alert("Feedback submitted successfully!");

document.getElementById("feedbackForm").reset();

});