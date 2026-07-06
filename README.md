# Thief Detection Alarm 🚨

A real-time object detection application built with **Next.js** and **TensorFlow.js** that uses your webcam to detect people and trigger an alarm sound when unauthorized individuals are detected. Perfect for security monitoring and surveillance purposes.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [How It Works](#how-it-works)
- [Configuration](#configuration)
- [Available Scripts](#available-scripts)
- [Dependencies](#dependencies)
- [File Descriptions](#file-descriptions)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

- **Real-time Object Detection**: Uses COCO-SSD model to detect objects in live webcam feed
- **Person Detection**: Specifically identifies and highlights people with red bounding boxes
- **Alarm System**: Automatically triggers an audio alarm when a person is detected
- **Visual Feedback**: 
  - Red boxes for detected people (suspicious)
  - Cyan boxes for other detected objects
  - Live confidence score labels
- **Responsive UI**: Works seamlessly on desktop and mobile devices
- **Stop Alarm Button**: Manual control to stop the alarm at any time
- **Smooth Performance**: Detection runs at ~10 FPS (100ms intervals)

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.2.10 | React framework for production |
| **React** | 19.2.4 | UI library |
| **TensorFlow.js** | 4.22.0 | JavaScript ML library |
| **COCO-SSD** | 2.2.3 | Pre-trained object detection model |
| **React Webcam** | 7.2.0 | Webcam component wrapper |
| **Tailwind CSS** | 4 | Utility-first CSS framework |
| **Lodash** | 4.18.1 | Utility library |
| **ESLint** | 9 | Code quality linter |

---

## 📁 Project Structure

```
object-detection/
├── app/
│   ├── page.js              # Main home page component
│   ├── layout.js            # Root layout with metadata
│   └── globals.css          # Global styles and Tailwind directives
├── components/
│   └── ObjectDetection.js   # Main detection component with webcam setup
├── utils/
│   └── renderPredictions.js # Prediction rendering and alarm logic
├── public/
│   └── (static assets like audio files)
├── package.json             # Project dependencies and scripts
├── next.config.mjs          # Next.js configuration
├── jsconfig.json            # JavaScript path aliases
├── postcss.config.mjs       # PostCSS configuration for Tailwind
├── eslint.config.mjs        # ESLint rules configuration
└── README.md                # This file
```

---

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Webcam access enabled in browser

### Steps

1. **Clone or navigate to the project:**
   ```bash
   cd object-detection
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Add audio file (if needed):**
   - Place your alarm sound file (`tithuh-warning-545568.mp3`) in the `public/` folder
   - The app will use this file when a person is detected

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Navigate to `http://localhost:3000`
   - Grant webcam access when prompted
   - Allow microphone access for audio playback

---

## 🎯 Usage

1. **Allow Permissions**: When the app loads, grant permission to access your webcam
2. **Wait for Model Loading**: The COCO-SSD model will load (shows "Loading AI Model...")
3. **View Live Detection**:
   - Webcam feed displays in the center
   - Bounding boxes appear around detected objects
   - Red boxes = Detected people
   - Cyan boxes = Other objects
4. **Alarm Triggers**: When a person enters the frame, the alarm sounds
5. **Stop Alarm**: Click the "Stop Alarm" button to silence the sound

---

## 🧠 How It Works

### Detection Pipeline

1. **Model Loading** (`ObjectDetection.js`):
   - COCO-SSD model is loaded when component mounts
   - Model is optimized for real-time detection (~60-100ms per frame)

2. **Detection Loop** (`runobjectDetection` function):
   - Runs every 100ms (10 FPS)
   - Feeds webcam video frame to the model
   - Confidence threshold set to 0.6 (60% confidence)
   - Returns array of detected objects with bounding boxes

3. **Rendering** (`renderPredictions.js`):
   - Clears canvas from previous frame
   - Iterates through detected objects
   - Draws bounding boxes and labels
   - Checks for person class detection

4. **Alarm Control**:
   - **Play Alarm**: If person is detected
     - Creates audio element if not exists
     - Sets loop to true for continuous sound
     - Clears any pending stop timers
   - **Stop Alarm**: 
     - Waits 1 second after person leaves (debouncing)
     - Pauses audio and resets playback position
     - Prevents rapid on/off cycles

### Detection Classes

The COCO-SSD model can detect 90+ object classes, including:
- person (primary focus - triggers alarm)
- car, truck, bus
- dog, cat, bird
- bottle, cup, plate
- And many more...

---

## ⚙️ Configuration

### Adjustable Parameters

**In `ObjectDetection.js`:**
```javascript
// Detection interval (lower = faster, higher = smoother)
detectInterval = setInterval(() => {
  runobjectDetection(net)
}, 100); // Change from 100ms to adjust FPS

// Confidence threshold (0-1, higher = stricter)
const detectedObjects = await net.detect(
  webcamRef.current.video,
  undefined, 
  0.6  // Change to adjust sensitivity
);
```

**In `renderPredictions.js`:**
```javascript
// Debounce delay before stopping alarm (milliseconds)
stopTimer = setTimeout(() => {
  // Stop logic
}, 1000); // Adjust delay here
```

### Audio File

Replace the alarm sound by:
1. Adding your audio file to the `public/` folder
2. Updating the path in `renderPredictions.js`:
   ```javascript
   audio = new Audio("/your-sound-file.mp3");
   ```

---

## 🚀 Available Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server (http://localhost:3000) |
| `npm run build` | Build project for production |
| `npm run start` | Run production build |
| `npm run lint` | Run ESLint code quality checks |

---

## 📚 Dependencies

### Production Dependencies
- **@tensorflow-models/coco-ssd**: Pre-trained object detection model
- **@tensorflow/tfjs**: TensorFlow.js core library
- **react-webcam**: Webcam wrapper component
- **lodash**: Utility functions library
- **next & react**: Framework and UI library

### Development Dependencies
- **tailwindcss**: Utility-first CSS framework
- **eslint**: Code quality tool
- **postcss**: CSS transformation tool

---

## 📄 File Descriptions

### `app/page.js`
- Main home page component
- Displays the "Thief Detection Alarm" title with gradient styling
- Renders the ObjectDetection component

### `app/layout.js`
- Root layout wrapper
- Applies Geist font family
- Sets up metadata and HTML structure
- Applies global styles

### `components/ObjectDetection.js`
- "use client" directive for client-side rendering
- Manages webcam reference and canvas drawing
- Loads COCO-SSD model
- Runs detection loop (100ms intervals)
- Renders webcam feed and detection canvas
- Handles component lifecycle with useEffect
- Loading state management

### `utils/renderPredictions.js`
- Core rendering logic for drawing bounding boxes
- Class detection logic (checks for "person")
- Alarm management functions:
  - `playAlarm()`: Starts audio alarm with debouncing
  - `stopAlarm()`: Stops audio with 1-second delay
  - `resetAlarm()`: Export function to manually stop alarm
- Canvas drawing styles and labels

---

## 🔧 Troubleshooting

### Issue: "Loading AI Model..." never finishes
**Solution**:
- Check browser console for errors (F12)
- Ensure internet connection for model download
- Clear browser cache and reload
- Try a different browser

### Issue: Webcam not showing
**Solution**:
- Grant webcam permission in browser settings
- Check if another app is using the webcam
- Restart browser and try again

### Issue: Alarm not playing
**Solution**:
- Check browser volume settings
- Verify audio file exists in `public/` folder
- Check browser console for audio errors
- Ensure browser allows audio autoplay (some browsers have restrictions)

### Issue: High CPU usage
**Solution**:
- Increase detection interval (change 100ms to 200ms or higher)
- Close other browser tabs
- Reduce video resolution in webcam settings
- Use a faster computer

### Issue: Object detection not working
**Solution**:
- Ensure good lighting in the room
- Keep objects 1-2 meters from webcam
- Verify TensorFlow.js model loaded successfully
- Check browser console for errors
- Increase confidence threshold to reduce false positives

---

## 📝 Notes

- The application requires **HTTPS** in production (except localhost) due to webcam API security requirements
- Browser support: Chrome, Firefox, Safari, Edge (latest versions)
- Model inference time: ~60-100ms per frame
- Memory usage: ~300-400MB (due to TensorFlow.js models)
- No data is stored or sent to external servers

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TensorFlow.js Guide](https://www.tensorflow.org/js)
- [COCO-SSD Model](https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd)
- [React Webcam](https://github.com/mozmorris/react-webcam)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 📄 License

This project is open source and available under the MIT License.

---

**Created with ❤️ for real-time object detection and security monitoring**
