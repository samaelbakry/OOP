// Class Responsible For Fetching Game Data From API //
class Fetch {
  async getData(category = "mmorpg") {
    try {
      const options = {
        method: "GET",
        headers: {"x-rapidapi-key": "5b74507805mshc85024402381a95p17e978jsn8e441b094b9c",
                  "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
        },
      };
      const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,options);
      let result = await response.json();
      return result;
    } catch (error) {
      console.log("something went wrong");
    }
  }
}
// Class Responsible For Displaying The Fetched Game Cards //
class Display {
  displayCards(array) {
    let content = "";
    for (let i = 0; i < array.length; i++) {
      content += ` <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                            <div class="card">
                                <img src="${array[i].thumbnail}" class="card-img-top p-4 rounded-2" alt="...">
                                <div class="card-body">
                                    <h5 class="card-title d-flex justify-content-between">${array[i].title}<span class="badge text-bg-secondary">Free</span></h5>
                                    <p class="card-text text-center">${array[i].short_description.split(" ").slice(0, 7).join(" ")}</p>
                                    <p class="card-text"><small class="text-body-secondary d-flex justify-content-between"">
                                       <span class=" badge text-bg-secondary fs-6">${array[i].platform}</span>
                                            <span class="badge text-bg-secondary fs-6">${array[i].genre}</span>
                                        </small></p>
                                      <button onclick="cardDetails.getGameId(${array[i].id})" type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#exampleModal">Open Game</button>
                                </div>
                            </div>
                        </div>`;
    }
    document.querySelector(".rowData").innerHTML = content;
  }
}

// Instantiate Classes //
const apiFetch = new Fetch();
const display = new Display();

const loadingIc = document.querySelector(".loading");
// Category Navigation Buttons
const btn = document.querySelectorAll(".nav-link");

// Function To Call API Then Display Data//
async function connect(category = "mmorpg") {
  loadingIc.classList.remove("d-none"); // Show loading spinner
  const allGames = await apiFetch.getData(category);
  display.displayCards(allGames); 
  loadingIc.classList.add("d-none"); // Hide loader 
}
connect();

// Switch category when clicking nav buttons//
for (let i = 0; i < btn.length; i++) {
  btn[i].addEventListener("click", function () {
    let category = this.getAttribute("data-category");
    connect(category);
  });
}

// Class To Load Game Details Into Modal //
class Details{
  async getGameId(id) {
    try {
      const options = {
        method: "GET",
        headers: {"x-rapidapi-key":"5b74507805mshc85024402381a95p17e978jsn8e441b094b9c",
                  "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
        },
      };
      const respo = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,options);
      const finalRespo = await respo.json();

      document.querySelector(".modal-body").innerHTML = `
        <img src="${finalRespo.screenshots[0].image}" alt="game-img" class="w-50 h-50">
         <div><h4 class="fw-bold mb-2">Game Name: ${finalRespo.title}</h4>
         <p class="fw-light"><span class=" badge text-bg-secondary fs-6 fw-light">Description</span>: ${finalRespo.description.split(" ").slice(0, 60).join(" ")}</p>
          <div class="d-flex flex-column gap-3 align-items-lg-start">
          <span class=" badge text-bg-secondary fs-6 fw-light">Category: ${finalRespo.genre}</span>
          <span class=" badge text-bg-secondary fs-6 fw-light">Platform: ${finalRespo.platform}</span>
          <span class=" badge text-bg-secondary fs-6 fw-light">Status: ${ finalRespo.status}</span>
           <a href="${finalRespo.game_url}" target="_blank" class="btn btn-primary mt-3">PLAY NOW</a>
         </div>
         </div>
         `;
    } catch (error) {
      console.log("something went wrong");
    }
  }
}

let cardDetails = new Details();
