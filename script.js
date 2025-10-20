$(document).ready(function() {
    $(".toggle-details").click(function() {
        const card = $(this).closest(".project-card"); // Only the clicked card
        const details = card.find(".project-details");

        // Toggle open class
        details.toggleClass("open");

        // Update button text
        $(this).text(details.hasClass("open") ? "Less Info ▲" : "More Info ▼");
    });

    // Set footer year
    $("#year").text(new Date().getFullYear());
});
