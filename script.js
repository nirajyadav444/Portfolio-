document.addEventListener("DOMContentLoaded", function() {

    // JavaScript Event
    document.getElementById("colorBtn").addEventListener("click", function() {
        document.body.style.backgroundColor = "lightblue";
    });

});

// jQuery Event
$(document).ready(function(){

    $("#toggleBtn").click(function(){
        $("#aboutText").fadeToggle();
    });

});
