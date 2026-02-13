  alert("  😊😊😊😊😊Welcome to NewsX, your trusted source for the latest headlines, breaking news, and trending stories from around the world. We’re glad you’re here—explore, stay informed, and keep up with what matters most, all in one place.🙏🙏🙏")


// ======================FOR HIDEABLE MENU BAR=======================================

let btn = document.querySelector(".hide-nav-btn");
let hideNavContainer = document.querySelector(".hide-nav-container");
btn.addEventListener("click", () => {
  hideNavContainer.classList.toggle("hide");
});

// ======================FETCHING DATA FROM API=======================================

// just for future coder help
//yt video link=====`https://www.youtube.com/watch?v=${data.items[0].id.videoId}`
// yt thumbnail link =====data.items[0].snippet.thumbnails.high.url
//yt title link=====data.items[0].snippet.title
//let url ="https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=16&q=Hindi+new+of+india&type=video&order=date&publishedAfter=2026-02-12T00:00:00Z&key=AIzaSyC-00Z-o_vlhHBViuJJOjaQBm3W6z5pAPo";

//selecting all userinputs
const userInput = document.querySelector(".search-box");
const searchBtn = document.querySelector(".search-bar span");


//===================================NEWS SEARCH AND RENDERING TO USER=====================================================

//1
let img0 = document.querySelector(".result0 a img");
let link0 = document.querySelector(".result0 a");
let des0 = document.querySelector(".result0 p");

//2
let img1 = document.querySelector(".result1 a img");
let link1 = document.querySelector(".result1 a");
let des1 = document.querySelector(".result1 p");

//3
let img2 = document.querySelector(".result2 a img");
let link2 = document.querySelector(".result2 a");
let des2 = document.querySelector(".result2 p");

//4
let img3 = document.querySelector(".result3 a img");
let link3 = document.querySelector(".result3 a");
let des3 = document.querySelector(".result3 p");

//5
let img4 = document.querySelector(".result4 a img");
let link4 = document.querySelector(".result4 a");
let des4 = document.querySelector(".result4 p");

//6
let img5 = document.querySelector(".result5 a img");
let link5 = document.querySelector(".result5 a");
let des5 = document.querySelector(".result5 p");

//7
let img6 = document.querySelector(".result6 a img");
let link6 = document.querySelector(".result6 a");
let des6 = document.querySelector(".result6 p");

//8
let img7 = document.querySelector(".result7 a img");
let link7 = document.querySelector(".result7 a");
let des7 = document.querySelector(".result7 p");

//9
let img8 = document.querySelector(".result8 a img");
let link8 = document.querySelector(".result8 a");
let des8 = document.querySelector(".result8 p");

//10
let img9 = document.querySelector(".result9 a img");
let link9 = document.querySelector(".result9 a");
let des9 = document.querySelector(".result9 p");

//11
let img10 = document.querySelector(".result10 a img");
let link10 = document.querySelector(".result10 a");
let des10 = document.querySelector(".result10 p");

//12
let img11 = document.querySelector(".result11 a img");
let link11 = document.querySelector(".result11 a");
let des11 = document.querySelector(".result11 p");

//13
let img12 = document.querySelector(".result12 a img");
let link12 = document.querySelector(".result12 a");
let des12 = document.querySelector(".result12 p");

//14
let img13 = document.querySelector(".result13 a img");
let link13 = document.querySelector(".result13 a");
let des13 = document.querySelector(".result13 p");

//15
let img14 = document.querySelector(".result14 a img");
let link14 = document.querySelector(".result14 a");
let des14 = document.querySelector(".result14 p");

//16
let img15 = document.querySelector(".result15 a img");
let link15 = document.querySelector(".result15 a");
let des15 = document.querySelector(".result15 p");

let searchNews = (
 url = "https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=16&q=Hindi+news+of+india&type=video&order=date&publishedAfter=2026-02-12T00:00:00Z&key=AIzaSyCLOW-7xBISLUcGEt44duWHxQgX7UrWuqs",
) => {
  async function fetchAPI() {
    let response = await fetch(url);
    let data = await response.json();

    //1
    img0.src = data.items[0].snippet.thumbnails.high.url;
    link0.href = `https://www.youtube.com/watch?v=${data.items[0].id.videoId}`;
    des0.innerHTML = data.items[0].snippet.title;

    //2
    img1.src = data.items[1].snippet.thumbnails.high.url;
    link1.href = `https://www.youtube.com/watch?v=${data.items[1].id.videoId}`;
    des1.innerHTML = data.items[1].snippet.title;

    //3
    img2.src = data.items[2].snippet.thumbnails.high.url;
    link2.href = `https://www.youtube.com/watch?v=${data.items[2].id.videoId}`;
    des2.innerHTML = data.items[2].snippet.title;

    //4
    img3.src = data.items[3].snippet.thumbnails.high.url;
    link3.href = `https://www.youtube.com/watch?v=${data.items[3].id.videoId}`;
    des3.innerHTML = data.items[3].snippet.title;

    //5
    img4.src = data.items[4].snippet.thumbnails.high.url;
    link4.href = `https://www.youtube.com/watch?v=${data.items[4].id.videoId}`;
    des4.innerHTML = data.items[4].snippet.title;

    //6
    img5.src = data.items[5].snippet.thumbnails.high.url;
    link5.href = `https://www.youtube.com/watch?v=${data.items[5].id.videoId}`;
    des5.innerHTML = data.items[5].snippet.title;

    //7
    img6.src = data.items[6].snippet.thumbnails.high.url;
    link6.href = `https://www.youtube.com/watch?v=${data.items[6].id.videoId}`;
    des6.innerHTML = data.items[6].snippet.title;

    //8
    img7.src = data.items[7].snippet.thumbnails.high.url;
    link7.href = `https://www.youtube.com/watch?v=${data.items[7].id.videoId}`;
    des7.innerHTML = data.items[7].snippet.title;

    //9
    img8.src = data.items[8].snippet.thumbnails.high.url;
    link8.href = `https://www.youtube.com/watch?v=${data.items[8].id.videoId}`;
    des8.innerHTML = data.items[8].snippet.title;

    //10
    img9.src = data.items[9].snippet.thumbnails.high.url;
    link9.href = `https://www.youtube.com/watch?v=${data.items[9].id.videoId}`;
    des9.innerHTML = data.items[9].snippet.title;

    //11
    img10.src = data.items[10].snippet.thumbnails.high.url;
    link10.href = `https://www.youtube.com/watch?v=${data.items[10].id.videoId}`;
    des10.innerHTML = data.items[10].snippet.title;

    //12
    img11.src = data.items[11].snippet.thumbnails.high.url;
    link11.href = `https://www.youtube.com/watch?v=${data.items[11].id.videoId}`;
    des11.innerHTML = data.items[11].snippet.title;

    //13
    img12.src = data.items[12].snippet.thumbnails.high.url;
    link12.href = `https://www.youtube.com/watch?v=${data.items[12].id.videoId}`;
    des12.innerHTML = data.items[12].snippet.title;

    //14
    img13.src = data.items[13].snippet.thumbnails.high.url;
    link13.href = `https://www.youtube.com/watch?v=${data.items[13].id.videoId}`;
    des13.innerHTML = data.items[13].snippet.title;

    //15
    img14.src = data.items[14].snippet.thumbnails.high.url;
    link14.href = `https://www.youtube.com/watch?v=${data.items[14].id.videoId}`;
    des14.innerHTML = data.items[14].snippet.title;

    //16
    img15.src = data.items[15].snippet.thumbnails.high.url;
    link15.href = `https://www.youtube.com/watch?v=${data.items[15].id.videoId}`;
    des15.innerHTML = data.items[15].snippet.title;
  }
  fetchAPI();
};

 document.addEventListener("DOMContentLoaded", () => {
   searchNews();
 });

 let filterInput = () => {
   if (userInput.value !== "") {
     return (userInput.value.split(" ").join("+"));
   } else {
     alert("plz Enter something before search");
   }
}; searchBtn.addEventListener("click", () => {
     searchNews(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=16&q=${filterInput()}&type=video&order=date&publishedAfter=2026-02-12T00:00:00Z&key=AIzaSyCLOW-7xBISLUcGEt44duWHxQgX7UrWuqs`,
   );
 });


 userInput.addEventListener("keydown", (e) => {
   if(e.key === "Enter") {
     searchNews(
       `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=16&q=${filterInput()}&type=video&order=date&publishedAfter=2026-02-12T00:00:00Z&key=AIzaSyCLOW-7xBISLUcGEt44duWHxQgX7UrWuqs`
     );
   }
 });



//===========================================TEHCHNLOGY PAGE=============================================================

let allTabs = document.querySelector(".navbar");

 


















//searchNews(`https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=16&q=give+me+technology+related+updates&type=video&order=date&publishedAfter=2026-02-12T00:00:00Z&key=AIzaSyCLOW-7xBISLUcGEt44duWHxQgX7UrWuqs`);