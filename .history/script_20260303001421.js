const ratingButtons = document.querySelectorAll(".rating-btn");
console.log(ratingButtons);
const submitBtn = document.querySelector(".submit-btn");

console.log(submitBtn);
const card = document.getElementById("card");
console.log(card);
const thankYouState = document.getElementById("thank-you-state");
console.log(thankYouState);
const selectedRatingValue = document.getElementById("selected-rating-value");
console.log(selectedRatingValue);

let selectedRating = null;
ratingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedRating = button.textContent;
    // console.log(selectedRating);

    ratingButtons.forEach((btn) => {
      btn.classList.remove("active");

      //   console.log(selectedRating);
    });
    button.classList.add("active");
  });
});

submitBtn.addEventListener("click", () => {
  if (selectedRating === null) {
    alert("Please select a rating first!");
  } else {
    selectedRatingValue.textContent = selectedRating;
    // console.log(selectedRating);
    card.classList.add("hidden");
    thankYouState.classList.remove("hidden");
  }
});
