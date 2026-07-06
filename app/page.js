import ObjectDetection from "../components/ObjectDetection";
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8">
    <h1 className="bg-gradient-to-b from-white via-gray-300 to-gray-600 bg-clip-text text-transparent text-4xl md:text-6xl lg:text-8xl font-extrabold tracking-tighter md:px-6 text-center">
    Thief Detection Alarm
    </h1>
    <ObjectDetection />
    </main>
  );
}





