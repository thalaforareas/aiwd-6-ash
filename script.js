$(document).ready(function(){

    $(".toggleBtn").click(function(){
        let eventBox = $(this).closest(".event");
        
        // Toggle the details visibility
        eventBox.find(".details").slideToggle(400);

        // Update button text
        if($(this).text() == "Show Details"){
            $(this).text("Hide Details");
            // Add an active class for styling if needed
            eventBox.addClass("active");
        }
        else {
            $(this).text("Show Details");
            eventBox.removeClass("active");
        }

        // Instead of an alert, we can just log or use a toast
        console.log("Selected Event: " + eventBox.find("h3").text());
    });

    $(".register").click(function(){
        let title = $(this).closest(".event").find("h3").text();
        window.location.href = "register.html?event=" + encodeURIComponent(title);
    });

});