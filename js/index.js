const endDate = "17 Feb 2026 07:30 PM";
document.querySelector("hgroup h2").innerHTML = endDate;
const inputs = document.querySelectorAll("input");

const clock = () => {
    const end = new Date(endDate);
    const now = new Date();
    const difference = (end - now) / 1000;

    if(difference < 0) return;
    // convert into days
    inputs[0].value = Math.floor(difference / 3600 / 24);
    // convert into hours
    inputs[1].value = Math.floor(difference / 3600) % 24;
    // convert into minutes
    inputs[2].value = Math.floor(difference / 60) % 60;
    // convert into seconds
    inputs[3].value = Math.floor(difference) % 60;
}


setInterval(clock, 1000)

// 1 day 24 hours
// 1 hours = 60minutes
// 1 minute = 3600