const APIKEY =
"auNLtcHOCXRMPqWDu3QTblWsO6qGakpQny6JEb14sp2Z4KmFJ4XkcdCJ";
const perPage = 150;
const courrentPage = 1;


const imageContainer = document.getElementById("imageContainer");

const generatedHtml = (images) => {
  let generatedImages = "";
  images.forEach((image) => { 
    generatedImages += `
    <ul class="image-item">
      <li>
        <img src="${image.src.large}" alt="${image.alt}" />
        <div class="image-info">
          <h3>${image.photographer}</h3>
          <a href="${image.src.original}" target="_blank" class="download-btn"><i class="fa-solid fa-download"></i></a>
        </div>
      </li>
    </ul>
  `;
  });
  imageContainer.innerHTML = generatedImages;
};


const getImages = async (url) => {
  const dataFetch = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: APIKEY,
    },
  });
  const data = await dataFetch.json();
  generatedHtml(data.photos);
};

getImages(`https://api.pexels.com/v1/curated?page${courrentPage}&per_page=${perPage}`);

const surchInput = document.getElementById("surchInput");
const surchBtn = document.getElementById("surchButton");

surchBtn.addEventListener("click", () => {
  getImages(
    `https://api.pexels.com/v1/search?query=${surchInput.value}&per_page=${perPage}`
  );
}); 
surchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    getImages(
      `https://api.pexels.com/v1/search?query=${surchInput.value}&per_page=${perPage}`
    );
  }
});