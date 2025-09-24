document.addEventListener("DOMContentLoaded", () => {
    const card = document.getElementById("card");
    const openCard = document.getElementById("open-card");
    const moreDetails = document.getElementById("more-details");
    const cross = document.getElementById("cross");
    const calendar = document.getElementById("calendar");

    function openCardFunc() {
        card.style.display = "none";
        openCard.style.display = "block";
    }

    function closeCardFunc() {
        openCard.style.display = "none";
        card.style.display = "block";
    }

    moreDetails.addEventListener("click", openCardFunc);

    calendar.addEventListener("click", openCardFunc);

    cross.addEventListener("click", closeCardFunc);
});
