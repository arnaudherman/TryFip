export default function App() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-900">
      <div className="p-10 bg-white rounded-xl shadow-2xl text-center transform hover:scale-105 transition duration-300">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 mb-4">
          Succès ! 🚀
        </h1>
        <p className="text-gray-500 text-lg">
          Ton environnement Laravel + React + Tailwind est parfaitement configuré.
        </p>
        <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 font-semibold">
          On commence ?
        </button>
      </div>
    </div>
  )
}