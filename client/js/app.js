import { fetchApod } from "./api.js";

const fetchBtn = document.getElementById("fetchBtn");
const datePicker = document.getElementById("datePicker");
const image = document.getElementById("iotdImage");
const video = document.getElementById("iotdVideo");
const iframe = document.getElementById("iotdIframe");
const title = document.getElementById("title");
const description = document.getElementById("description");
const hdLink = document.getElementById("hdLink");

// Get today's date in YYYY-MM-DD format
function getToday() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const today = getToday();

datePicker.value = today;
datePicker.min = "1996-01-01";
datePicker.max = today;

//loadApod();

console.log("Value: ", datePicker.value);
console.log("Min: ", datePicker.min);
console.log("Max: ", datePicker.max);

// Hide previous image or video
function hideMedia() {
  image.style.display = "none";
  video.style.display = "none";
  iframe.style.display = "none";
  hdLink.style.display = "none";

  // clear old media sources
  image.onload = null;
  image.onerror = null;
  image.removeAttribute("src");
  video.removeAttribute("src");
  iframe.removeAttribute("src");
}

// show current day as default
// async function loadApod(date = "") {
//   try {
//     // Show loading message
//     title.textContent = "Loading...";
//     description.textContent = "Fetching NASA's Astronomy Picture of the Day ... ";

//     // Hide previous image/video
//     hideMedia();

//     // Fetch data from the server
//     const result = await fetchApod(date);

//     // if date not found, use the first item in the array
//     const data = Array.isArray(result) ? result.find(item => item.date === today) || result[0] : result;
//   }
//   const today = new Date().toISOString().split("T")[0];

//   datePicker.value = today;

//   try {
//     title.textContent = "Loading...";
//     description.textContent = "";
    
//     const result = await fetchApod();

//     const data = Array.isArray(result) ? result.find(item => item.date === today) || result[0] : result;

//     if (!date) {
//       throw new Error("No APOD data found for today.");
//     }

//     displayApod(data);
//   } catch (error) {
//     console.error("Error loading today's APOD:", error);
//     title.textContent = "Error loading NASA's Astronomy Picture of the Day";
//     description.textContent = error.message;
//   }
//   /*
//     // Get APOD data from our server
//     const result = await fetchApod(date);

//     const data = Array.isArray(result)
//       ? result.find((item) => item.date === date)
//       : result;

//     if (!data) {
//       throw new Error("No APOD data found for the selected date.");
//     }

//     // Display title and explanation
//     title.textContent = data.title;
//     description.textContent = data.explanation;

//     // Display image or video
//     if (data.media_type === "image") {
//       image.onload = () => {
//         image.style.display = "block";
//       };

//       image.onerror = () => {
//         image.style.display = "none";
//         description.textContent +=
//           "\n\nThe image could not be loaded. Try opening it on NASA's website.";
//         hdLink.href = data.url;
//         hdLink.textContent = "View on NASA";
//         hdLink.style.display = "inline-block";
//       };

//       image.src = data.url;
//       image.alt = data.alt || data.title;

//       hdLink.href = data.hdurl || data.url;
//       hdLink.textContent = "View full-size image";
//       hdLink.style.display = "inline-block";

//     } else if (data.media_type === "video") {
//       const videoUrl = data.url;

//       // YouTube and other embedded videos
//       if (videoUrl.includes("youtube.com") ||
//           videoUrl.includes("youtu.be") ||
//           videoUrl.includes("vimeo.com")) {
            
//             iframe.src = videoUrl;
//             iframe.style.display = "block";


//             hdLink.href = data.permalink || data.url;
//             hdLink.textContent = "Watch on NASA";
//             hdLink.style.display = "inline-block";
//       } else {
//         description.textContent +=
//         "\n\nNo supported image or video is available.";
//     }
//   } catch (error) {
//     console.error("Error fetching APOD:", error);

//     title.textContent = "Error loading NASA's Astronomy Picture of the Day";
//     description.textContent = error.message;
//   }
//     */
// }

// fetch APOD when button is clicked
fetchBtn.addEventListener("click", async () => {
  const selectedDate = datePicker.value;

  if (!selectedDate) {
    title.textContent = "Please select a date.";
    return;
  }

  if (selectedDate < "1996-01-01" || selectedDate > getToday()) {
    alert("Please select a date between January 1, 1996 and today");
    return;
  }

  //loadApod(selectedDate);
});
