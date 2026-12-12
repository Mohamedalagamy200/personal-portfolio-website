// Show or hide the thank-you popup
function showPopup(show) {
  var popup = document.getElementById("popup");
  if (show) {
    popup.style.display = "flex";
  } else {
    popup.style.display = "none";
  }
}

// Add a new recommendation to the list, then show the popup
function addRecommendation(event) {
  event.preventDefault();

  var name = document.getElementById("rec-name").value.trim();
  var message = document.getElementById("rec-message").value.trim();
  if (!name || !message) {
    return;
  }

  var list = document.getElementById("all_recommendations");

  var card = document.createElement("div");
  card.className = "recommendation";

  var quote = document.createElement("p");
  quote.textContent = "\u201C" + message + "\u201D";
  card.appendChild(quote);

  var author = document.createElement("span");
  author.textContent = "\u2014 " + name;
  card.appendChild(author);

  list.appendChild(card);

  document.getElementById("rec-form").reset();

  // The popup appears only after a recommendation is submitted
  showPopup(true);
}
