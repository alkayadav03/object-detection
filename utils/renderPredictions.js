// import { throttle } from "lodash";

// export const renderPredictions = (predictions, context) => {
//     context.clearRect(0, 0, context.canvas.width, context.canvas.height);

//     // Font options.
//     const font = "16px sans-serif";
//     context.font = font;
//     context.textBaseline = "top";
//     predictions.forEach((prediction) => {
//         const [x,y,width,height] = prediction["bbox"];

//         const isPerson = prediction.class === "person";

//         // Draw the bounding box.
//         context.strokeStyle = isPerson ?  "#FF0000" : "#00FFFF" ;
//         context.lineWidth = 4;
//         context.strokeRect(x, y, width, height);
    
//         // fill in the box with a background color
//         // context.fillStyle = `rgba(255, 0, 0, ${isPerson ? 0.2 : 0})`;
//         context.fillStyle = isPerson
//         ? "rgba(255, 0, 0, 0.2)"
//         : "rgba(0, 255, 255, 0.2)";
//         context.fillRect(x, y, width, height);

//         // draw the label background.
//         context.fillStyle = isPerson ? "#FF0000" : "#00FFFF";
//         const textWidth = context.measureText(prediction.class).width;
//         const textHeight = parseInt(font, 10);
//         context.fillRect(x, y, textWidth + 4, textHeight + 4);

//         // draw the text last to ensure it's on top.
//         context.fillStyle = "#000000";
//         context.fillText(prediction.class, x, y);

//         if(isPerson) {
//             playAudio();
//         }

//     });
// };

// // const playAudio =throttle (() => {
// //     const audio = new Audio("/tithuh-warning-545568.mp3");
// //     audio.play();
// // },2000)

// const audio = new Audio("/tithuh-warning-545568.mp3");

// const playAudio = throttle(() => {
//     if (audio.paused) {
//         audio.play();
//     }
// }, 2000);



let audio = null;
let isPlaying = false;
let stopTimer = null;

export const renderPredictions = (predictions, context) => {
  context.clearRect(0, 0, context.canvas.width, context.canvas.height);

  const font = "16px sans-serif";
  context.font = font;
  context.textBaseline = "top";

  let personDetected = false;

  predictions.forEach((prediction) => {
    const [x, y, width, height] = prediction.bbox;

    const isPerson = prediction.class === "person";

    if (isPerson) {
      personDetected = true;
    }

    // Draw box
    context.strokeStyle = isPerson ? "#FF0000" : "#00FFFF";
    context.lineWidth = 4;
    context.strokeRect(x, y, width, height);

    // Fill box
    context.fillStyle = isPerson
      ? "rgba(255,0,0,0.2)"
      : "rgba(0,255,255,0.2)";
    context.fillRect(x, y, width, height);

    // Label background
    context.fillStyle = isPerson ? "#FF0000" : "#00FFFF";

    const textWidth = context.measureText(prediction.class).width;
    const textHeight = parseInt(font, 10);

    context.fillRect(x, y, textWidth + 6, textHeight + 4);

    // Label text
    context.fillStyle = "#000";
    context.fillText(prediction.class, x + 2, y + 2);
  });

  // ---------- Alarm ----------
  if (personDetected) {
    playAlarm();
  } else {
    stopAlarm();
  }
};

// function playAlarm() {
//   if (!audio) {
//     audio = new Audio("/tithuh-warning-545568.mp3");
//     audio.loop = true;
//   }

//   if (!isPlaying) {
//     audio.play();
//     isPlaying = true;
//   }
// }
function playAlarm() {

  if (stopTimer) {
    clearTimeout(stopTimer);
    stopTimer = null;
  }

  if (!audio) {
    audio = new Audio("/tithuh-warning-545568.mp3"); // Use your exact filename
    audio.loop = true;
  }

  if (!isPlaying) {
    audio.play().catch(err => console.log(err));
    isPlaying = true;
  }
}










// function stopAlarm() {
//   if (audio && isPlaying) {
//     audio.pause();
//     audio.currentTime = 0;
//     isPlaying = false;
//   }
// }
function stopAlarm() {

  if (stopTimer) return;

  stopTimer = setTimeout(() => {

    if (audio && isPlaying) {
      audio.pause();
      audio.currentTime = 0;
      isPlaying = false;
    }

    stopTimer = null;

  }, 1000); // Wait 1 second before stopping
}












export function resetAlarm() {
  stopAlarm();
}



