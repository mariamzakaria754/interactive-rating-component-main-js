// // Selecting elements

const ratingButtons = document.querySelectorAll(".rating-btn");
const submitBtn = document.querySelector(".submit-btn");
const card = document.getElementById("card");
const thankYouState = document.getElementById("thank-you-state");
console.log(thankYouState);
const selectedRatingValue = document.getElementById("selected-rating-value");

// // State variable
// let selectedRating = null;

// // Handle rating selection
// ratingButtons.forEach((button) => {
//   button.addEventListener("click", () => {
//     selectedRating = button.textContent;

//     ratingButtons.forEach((btn) => {
//       btn.classList.remove("active");
//     });
//     button.classList.add("active");
//   });
// });

// // Handle submit
// submitBtn.addEventListener("click", () => {
//   if (selectedRating === null) {
//     alert("Please select a rating first!");
//   } else {
//     selectedRatingValue.textContent = selectedRating;

//     card.classList.add("hidden");
//     thankYouState.classList.remove("hidden");
//   }
// });

let selectedRating = null;

const getSelectedRating = (button) => {
  selectedRating = button.textContent;
};
const removeActiveClass = () => {
  ratingButtons.forEach((btn) => {
    btn.classList.remove("active");
  });
};

const showThankYou = (value) => {
  selectedRatingValue.textContent = value;
  card.classList.add("hidden");
  thankYouState.classList.remove("hidden");
};
ratingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedRating = getSelectedRating(button);
    removeActiveClass(ratingButtons);
    button.classList.add("active");
  });
});

submitBtn.addEventListener("click", () => {
  if (selectedRating === null) {
    alert("Please select a rating first!");
  } else {
    selectedRatingValue.textContent = selectedRating;

    card.classList.add("hidden");
    thankYouState.classList.remove("hidden");
  }
});
