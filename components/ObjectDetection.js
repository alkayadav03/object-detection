"use client";
import React, { useEffect, useRef, useState } from "react";
import { renderPredictions,resetAlarm} from "../utils/renderPredictions";
import Webcam from "react-webcam";
import * as tf from "@tensorflow/tfjs";
import{load as cocoSSDLoad} from "@tensorflow-models/coco-ssd";
let detectInterval;


const ObjectDetection = () => {
  const[isLoading, setIsLoading] = useState(true);
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  const runCoco = async () => {
    // Load the COCO-SSD model
    const net = await cocoSSDLoad();
    setIsLoading(false);
    detectInterval = setInterval(() => {
      runobjectDetection(net)
      }, 100);
    };

    async function runobjectDetection(net) {
      if(
        canvasRef.current &&
        webcamRef.current!==null && 
        webcamRef.current.video?.readyState===4
      ) 
      {
        canvasRef.current.width = webcamRef.current.video.videoWidth;
        canvasRef.current.height = webcamRef.current.video.videoHeight;
      // find the object detection frame from the webcam
      const detectedObjects = await net.detect(webcamRef.current.video,undefined, 0.6);
        // console.log(detectedObjects);
        const context = canvasRef.current.getContext("2d");
        renderPredictions(detectedObjects, context);
      } 
    }

  const showmyVideo = () => {
    if (webcamRef.current!==null && webcamRef.current.video?.readyState===4) 
    {
      const myVideowidth = webcamRef.current.video.videoWidth;
      const myVideoheight = webcamRef.current.video.videoHeight;


      // webcamRef.current.video.videoWidth = myVideowidth;
      // webcamRef.current.video.videoHeight = myVideoheight;
      webcamRef.current.video.width = myVideowidth;
      webcamRef.current.video.height = myVideoheight;
    }
    };

    useEffect(() => {
      runCoco();
      showmyVideo();
      return () => clearInterval(detectInterval);
    }, []);




//   return (
//     <div className="mt-8">{
//       isLoading ? (
//         <div className="bg-gradient-to-b from-white via-gray-300 to-gray-600"> Loading AI Model... </div>
//       ):(
//         <>
//       <div className="relative flex justify-center items-center bg-gradient-to-b from-white via-gray-300 to-gray-600 p-1.5 rounded-md">
//         {/* {webcam} */}
//         <Webcam 
//         ref={webcamRef}
//           className="rounded-md w-full lg:h-[600px]" muted
//         />
//         {/* {canvas} */}
//         <canvas ref={canvasRef} className="absolute top-0 left-0 w-full z-[99999] lg:h-[600px]" />
//       </div>
//        <button
//         onClick={resetAlarm}
//         className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg">
//         Stop Alarm
//         </button>}
//         </>
//   )}
//     </div>
//   );
  

// export default ObjectDetection;


return (
  <div className="mt-8">
    {isLoading ? (
      <div className="bg-gradient-to-b from-white via-gray-300 to-gray-600">
        Loading AI Model...
      </div>
    ) : (
      <>
        <div className="relative flex justify-center items-center bg-gradient-to-b from-white via-gray-300 to-gray-600 p-1.5 rounded-md">
          <Webcam
            ref={webcamRef}
            className="rounded-md w-full lg:h-[600px]"
            muted
          />

          <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full z-[99999] lg:h-[600px]"
          />
        </div>

        <button
          onClick={resetAlarm}
          className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
        >
          Stop Alarm
        </button>
      </>
    )}
  </div>
);
};
export default ObjectDetection;
