$(document).ready(function(){

    let params = new URLSearchParams(window.location.search);
    let eventName = params.get("event");
    $("#event").val(eventName);


    $("#submitBtn").click(function(){

        let name = $("#name").val();
        let email = $("#email").val();
        let mobile = $("#mobile").val();

        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        let valid = true;

        // Reset styles
        $("input").css("border", "1px solid rgba(255, 255, 255, 0.1)");
        $("#message").text("");

        if(name == ""){
            $("#name").css("border", "2px solid #ef4444");
            valid = false;
        }

        if(!email.match(emailPattern)){
            $("#email").css("border", "2px solid #ef4444");
            valid = false;
        }

        if(!/^\d{10,}$/.test(mobile)){
            $("#mobile").css("border", "2px solid #ef4444");
            valid = false;
        }

        if(!valid){
            $("#message")
                .text("Please provide valid details in the highlighted fields.")
                .css("color", "#f87171");
            return;
        }

        $("#message")
            .text("Registration Successful! See you at " + eventName)
            .css("color", "#4ade80");

        $("#submitBtn")
            .prop("disabled", true)
            .css("opacity", "0.5")
            .text("Successfully Registered");

    });


    $("#resetBtn").click(function(){
        $("input").css("border", "1px solid rgba(255, 255, 255, 0.1)");
        $("#message").text("");
    });

});