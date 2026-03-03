// Detect game name automatically from URL
const gameName = window.location.pathname.split("/").slice(-2)[0];

function createReviewSection() {
  const reviewSection = document.createElement("div");
  reviewSection.innerHTML = `
        <div style="margin-top:40px; padding:20px; background:#1e1e2f; color:white; border-radius:10px;">
            <h3>⭐ Rate this Game</h3>

            <div id="stars">
                ${[1, 2, 3, 4, 5]
                  .map(
                    (num) =>
                      `<span class="star" data-value="${num}" style="font-size:25px; cursor:pointer;">☆</span>`,
                  )
                  .join("")}
            </div>

            <textarea id="comment" placeholder="Write your review..." 
                style="width:100%; margin-top:10px; padding:8px;"></textarea>

            <button onclick="submitReview()" 
                style="margin-top:10px; padding:8px 15px; cursor:pointer;">
                Submit
            </button>

            <h4 id="average"></h4>
            <div id="reviews"></div>
        </div>
    `;

  document.body.appendChild(reviewSection);
}

let selectedRating = 0;

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("star")) {
    selectedRating = e.target.dataset.value;
    document.querySelectorAll(".star").forEach((star) => {
      star.textContent = star.dataset.value <= selectedRating ? "★" : "☆";
    });
  }
});

function submitReview() {
  const comment = document.getElementById("comment").value;

  if (!selectedRating) {
    alert("Please select a rating");
    return;
  }

  let reviews = JSON.parse(localStorage.getItem(gameName)) || [];

  reviews.push({
    rating: selectedRating,
    comment: comment,
  });

  localStorage.setItem(gameName, JSON.stringify(reviews));

  displayReviews();
  document.getElementById("comment").value = "";
}

function displayReviews() {
  const reviews = JSON.parse(localStorage.getItem(gameName)) || [];
  const reviewDiv = document.getElementById("reviews");
  const avgDiv = document.getElementById("average");

  reviewDiv.innerHTML = "";

  let total = 0;

  reviews.forEach((r) => {
    total += parseInt(r.rating);
    reviewDiv.innerHTML += `
            <p>⭐ ${r.rating} - ${r.comment}</p>
        `;
  });

  if (reviews.length > 0) {
    const avg = (total / reviews.length).toFixed(1);
    avgDiv.innerText = `Average Rating: ${avg} (${reviews.length} reviews)`;
  }
}

window.onload = function () {
  createReviewSection();
  displayReviews();
};
