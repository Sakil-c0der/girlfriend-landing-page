// Navigation Function
function goToPage(page) {
    try {
        if (!page) {
            throw new Error("Page URL is missing!");
        }

        console.log("Navigating to:", page);
        window.location.href = page;

    } catch (error) {
        console.error("Navigation Error:", error.message);
        alert("Something went wrong! Please check the page link.");
    }
}