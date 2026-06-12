const search =
document.getElementById("searchCourse");

if(search){

search.addEventListener("keyup", () => {

const cards =
document.querySelectorAll(".course-card");

cards.forEach(card => {

const text =
card.innerText.toLowerCase();

card.style.display =
text.includes(search.value.toLowerCase())
? "block"
: "none";

});

});

}