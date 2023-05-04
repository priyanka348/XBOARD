let ID = () => Math.random().toString(36).substr(2,9);

let createAccordion = (title,id) =>{
    return `<div class="accordion-item" id="card${id}">
    <h2 class="accordion-header" id="heading${id}">
      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${id}" aria-expanded="true" aria-controls="collapse${id}">
        ${title}
      </button>
    </h2>
    <div id="collapse${id}" class="collapse" aria-labelledby="heading${id}" data-bs-parent="#accordion-container">
      
    </div>
  </div>`
};

let createCaroselOuter = (id,innerId) =>{
    return `<div id="carouselExample${id}" class="carousel slide" data-bs-ride="carousel">
    <div class="carousel-inner" id="${innerId}">
      
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample${id}" data-bs-slide="prev">
      <span class="carousel-control-prev-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Previous</span>
    </button>
    <button class="carousel-control-next" type="button" data-bs-target="#carouselExample${id}" data-bs-slide="next">
      <span class="carousel-control-next-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Next</span>
    </button>
  </div>`;
};
let createCard = (item) => {
  return `
  <div class="card d-block">
  <img src="${item["enclosure"]["link"]}" class="card-img-top top-image img-fluid carousal-img" >
  <div class="card-body">
    <h5 class="card-title">${item["title"]}</h5>
    <h6 class="card-subtitle mb-2 text-muted" >${item["author"]}</h5>
    <p class="card-subtitle text-secondary" >${item["pubDate"]}</p>
    <p class="card-text">${item["description"]}</p>
    <a href="${item["link"]}" class="stretched-link" target="_blank"></a>
  </div>
</div>`;
};

let createCarouselInner = (id, active) =>{
    return ` <div class="carousel-item ${active?"active":""}" id="${id}"></div>`;
};

let addContent = async () => {

  for(i = 0; i < magazines.length; i++){
     let url = magazines[i];
     let response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${url}`);
     let data = await response.json();

     let accordionId = ID();
     let accordion = createAccordion(data["feed"]["title"],accordionId);
     document.getElementById("accordion-container").innerHTML += accordion;

     if(i == 0){
        document.getElementById(`collapse${accordionId}`).classList.add("show");
     }

     let carouselId = ID();
     let carouselInnerId = ID();
     let carousel = createCaroselOuter(carouselId,carouselInnerId);
     document.getElementById(`collapse${accordionId}`).innerHTML = carousel;

     let items = data["items"];
     for (j in items){
        let card = createCard(items[j]);
        let innerCarouselCardId = ID();
        let innerCarouselCard = createCarouselInner(innerCarouselCardId,j==0);
        document.getElementById(`${carouselInnerId}`).innerHTML += innerCarouselCard;
        document.getElementById(`${innerCarouselCardId}`).innerHTML += card;
     }
  }
};
addContent();