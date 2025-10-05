

function allPlants () {
  $.ajax({
    url: "All.json",
    success: function (response) {
      response.map(b => {

          $("#Allplants").append(`
          <div class="col-lg-4 col-md-6 plants aos-init" data-aos="fade-up" data-aos-delay="200">
         <div class="department-card">
          <div class="department-image">
            <img src="${b.image}" alt="${b.category}" class="img-fluid">
          </div>
          <div class="department-content">
            <div class="department-icon">
              <i class="${b.icon}"></i>
            </div>
            <h3>${b.category}</h3>
            <p>${b.description}</p>

            <a href="gallery.html" class="btn-learn-more">
              <span>View Collection</span>
              <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
        
      `)

      })
    }

  });

}

allPlants ();



function outdoorPlants () {
  $.ajax({
    url: "outdoor.json",
    success: function (response) {
      response.map(b => {

          $("#Outdoor").append(`
          <div class="col-lg-4 col-md-6 plants aos-init" data-aos="fade-up" data-aos-delay="200">
         <div class="department-card">
          <div class="department-image">
            <img src="${b.image}" alt="${b.category}" class="img-fluid">
          </div>
          <div class="department-content">
            <div class="department-icon">
              <i class="${b.icon}"></i>
            </div>
            <h3>${b.category}</h3>
            <p>${b.description}</p>

            <a href="outdoor.html" class="btn-learn-more">
              <span>View Collection</span>
              <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
        
      `)

      })
    }

  });

}

// outdoorPlants ();


function indoorPlants () {
  $.ajax({
    url: "indoor.json",
    success: function (response) {
      response.map(b => {

          $("#Indoor").append(`
          <div class="col-lg-4 col-md-6 plants aos-init" data-aos="fade-up" data-aos-delay="200">
         <div class="department-card">
          <div class="department-image">
            <img src="${b.image}" alt="${b.category}" class="img-fluid">
          </div>
          <div class="department-content">
            <div class="department-icon">
              <i class="${b.icon}"></i>
            </div>
            <h3>${b.category}</h3>
            <p>${b.description}</p>

            <a href="indoor.html" class="btn-learn-more">
              <span>View Collection</span>
              <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
        
      `)

      })
    }

  });

}

// indoorPlants ();




function floweringPlants () {
  $.ajax({
    url: "flowering.json",
    success: function (response) {
      response.map(b => {

          $("#Flowering").append(`
          <div class="col-lg-4 col-md-6 plants aos-init" data-aos="fade-up" data-aos-delay="200">
         <div class="department-card">
          <div class="department-image">
            <img src="${b.image}" alt="${b.category}" class="img-fluid">
          </div>
          <div class="department-content">
            <div class="department-icon">
              <i class="${b.icon}"></i>
            </div>
            <h3>${b.category}</h3>
            <p>${b.description}</p>

            <a href="flowering.html" class="btn-learn-more">
              <span>View Collection</span>
              <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
        
      `)

      })
    }

  });

}

// floweringPlants();




$("#Outdoor , #Indoor , #Flowering").hide();
$("#btnAll").show();

$("#btnoutdoor").click(function(){
 outdoorPlants ();
 $("#Indoor,#Allplants,#Flowering").hide();
 $("#Outdoor").show();


});


$("#btnindoor").click(function(){
 indoorPlants ();
 $("#Outdoor,#Allplants,#Flowering").hide();
 $("#Indoor").show();


});


$("#btnflowering").click(function(){
 floweringPlants();
 $("#Indoor,#Allplants,#Outdoor").hide();
 $("#Flowering").show();


});


$(document).ready(function () {

  $("#Outdoor, #Indoor, #Flowering").hide();
  $("#btnAll").show();

  $('#textsearch').on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $(".plants").filter(function () {
      $(this).toggle($(this).text().toLowerCase().includes(value));
    });
  });

  $('#btnAll').click(function () {
    $(".plants").show();
    $("#Outdoor, #Indoor, #Flowering").hide();
    $("#Allplants").show();
  });

  $('#btnindoor').click(function () {
    $(".plants").hide();
    $('.plants[data-area="Indoor"]').show();
    $("#Allplants, #Outdoor, #Flowering").hide();
    $("#Indoor").show();
  });

  $('#btnoutdoor').click(function () {
    $(".plants").hide();
    $('.plants[data-area="Outdoor"]').show();
    $("#Allplants, #Indoor, #Flowering").hide();
    $("#Outdoor").show();
  });

  $('#btnflowering').click(function () {
    $(".plants").hide();
    $('.plants[data-area="Flowering"]').show();
    $("#Allplants, #Indoor, #Outdoor").hide();
    $("#Flowering").show();
  });
});
