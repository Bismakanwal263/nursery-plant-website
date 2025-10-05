function seelingPlants() {
  $.ajax({
    url: "buynow.json",
    success: function (response) {
      response.map(b => {

        let badgeText = "";
        let badgeClass = "";

        if (b.qty < 5) {
          badgeText = "Out of Stock";
          badgeClass = "offline"; 
        } else {
          badgeText = "In Stock";
          badgeClass = "online"; 
        }

        $("#Seeling").append(`
          <div class="col-lg-4 col-md-6 mb-4">
            <div class="doctor-card">
              <div class="doctor-image">
                <img src="${b.image}" alt="${b.name}" class="img-fluid">
                <div class="availability-badge ${badgeClass}">
                  ${badgeText}
                </div>
              </div>
              <div class="doctor-info">
                <h5>${b.name}</h5>
                <p class="specialty">${b.category}</p>
                <p class="experience">${b.description}</p>
                <div class="rating">
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <span class="rating-text">(5.0)</span>
                </div>
                <h5> Rs : ${b.price}</h5>
                <div class="appointment-actions">
                  <a href="indoor.html" class="btn btn-primary btn-sm">View Details</a>
                  <a href="login.php" class="btn btn-primary btn-sm ${b.qty < 5 ? "disabled" : ""}">
                    ${b.qty < 5 ? "Unavailable" : "Buy Now"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        `)
      })
    }
  });
}

seelingPlants();
