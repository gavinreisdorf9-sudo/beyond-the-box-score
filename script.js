// Run jQuery after the page has loaded
$(document).ready(function() {

    // Compare scoring
    $("#scoring").click(function() {
        $("#result").html("Shai averaged 30.1 points per game, compared to Jokic's 26.4.");
        $("#result").css("font-weight", "bold");
    });

    // Compare efficiency
    $("#efficiency").click(function() {
        $("#result").html("Jokic had a true shooting percentage of 65.0%, compared to Shai's 63.6%.");
        $("#result").css("font-weight", "bold");
    });

    // Compare playmaking
    $("#playmaking").click(function() {
        $("#result").html("Jokic averaged 9.0 assists per game, compared to Shai's 6.2.");
        $("#result").css("font-weight", "bold");
    });

});