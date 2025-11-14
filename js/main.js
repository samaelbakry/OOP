class Display { //  For Fetching Game Data From API And Display Cards //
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
    displayCards(array) {
    let content = "";
    for (let game of array) {
      content += ` <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                  <div class="card">
                 <img src="${game.thumbnail}" class="card-img-top p-4 rounded-2" alt="...">
                 <div class="card-body">
                 <h5 class="card-title d-flex justify-content-between">${game.title}<span class="badge text-bg-secondary">Free</span></h5>
                 <p class="card-text text-center">${game.short_description.split(" ").slice(0, 7).join(" ")}</p>
                  <p class="card-text"><small class="text-body-secondary d-flex justify-content-between"">
                 <span class=" badge text-bg-secondary fs-6">${game.platform}</span>
                  <span class="badge text-bg-secondary fs-6">${game.genre}</span>
                   </small></p>
                    <button onclick="gameDetails.getGameId(${game.id})" type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#exampleModal">Play Game</button>
                      </div>
                  </div>
                        </div>`;
    }
    document.querySelector(".rowData").innerHTML = content;
  }
}

let display = new Display()

const loadingIc = document.querySelector(".loading");
const btn = document.querySelectorAll(".nav-link"); // Category Navigation Buttons

async function connect(category) {
  loadingIc.classList.remove("d-none") // show loading screen
  const sendData = await display.getData(category)
  let returnData = display.displayCards(sendData)
  loadingIc.classList.add("d-none") // hide loading screen
}

connect()

for (let i = 0; i < btn.length; i++) { // Switch category when clicking nav buttons//
  btn[i].addEventListener("click", function () {
    let category = this.getAttribute("data-category");
    connect(category);
  });
}

class Details{ // To Load Game Details Into Modal //
  async getGameId(id) {
    try {
      const options = {
        method: "GET",
        headers: {"x-rapidapi-key":"5b74507805mshc85024402381a95p17e978jsn8e441b094b9c",
                  "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
        },
      };
      const respo = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,options);
      this.gameData = await respo.json()
      this.displayDetails()

    } catch (error) {
      console.log("something went wrong");
    }
  }

  displayDetails(){
      document.querySelector(".modal-body").innerHTML = `
          <div class="row align-items-center g-4">
            <div class="col-12 col-md-6 text-center">
             <img src="${this.gameData.screenshots[0].image}" 
              alt="game-img" 
               class="img-fluid rounded">
              </div>
            <div class="col-12 col-md-6">
            <h4 class="fw-bold mb-2">Game Name: ${this.gameData.title}</h4>
            <p class="fw-light">
             <span class="badge text-bg-secondary fs-6 fw-light">Description</span>: 
          ${this.gameData.description.split(" ").slice(0,60).join(" ")}
        </p>
          <div class="d-flex flex-column gap-3">
          <span class="badge text-bg-secondary fs-6 fw-light">Category: ${this.gameData.genre}</span>
          <span class="badge text-bg-secondary fs-6 fw-light">Platform: ${this.gameData.platform}</span>
         <span class="badge text-bg-secondary fs-6 fw-light">Status: ${this.gameData.status}</span>
         <a href="${this.gameData.game_url}" target="_blank" class="btn btn-primary mt-3">PLAY NOW</a>
          </div>
         
       </div>
     
  </div>
`;
  }
}

let gameDetails = new Details();





