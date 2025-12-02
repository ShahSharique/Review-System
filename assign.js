function showOutput() {
  let username = document.getElementById("user").value;
  let comment = document.getElementById("txtarea").value;
  let rating = document.getElementById("rating").value;
  if (!username || !comment || !rating) {
    alert("Enter all feilds");
    return;
  }
  let review = {
    username: username,
    comment: comment,
    rating: rating,
    time: new Date().toLocaleString(),
  };

  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.push(review);

  localStorage.setItem("reviews", JSON.stringify(reviews));
  //console.log(reviews);

  document.getElementById("username").value = "";
  document.getElementById("comment").value = "";
  document.getElementById("rating").value = "";

  //   console.log(review);
  displayOutput();
}

window.onload = function () {
  displayOutput();
};

function displayOutput() {
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  let show = document.getElementById("reviews");
  show.innerHTML = "";

  reviews.forEach((element) => {
    show.innerHTML += `<div class="comment_box">
            <div class="comment_top">
              <span>${element.username}</span>
              <span>${element.rating}</span>
            </div>
            <p>${element.comment}</p>
            <small>Reviewed on: ${element.time}</small>
          </div>`;
  });
}
