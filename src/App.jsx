import React, { useState, useMemo, useRef } from "react";

// ------------------- LEVELS WITH FIXED IMAGE LINKS -------------------
const LEVELS = [
  {
    id: 1,
    words: [
      { word: "dog", img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Collage_of_Nine_Dogs.jpg" },
      { word: "cat", img: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" },
      { word: "lion", img: "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg" },
      { word: "tiger", img: "https://upload.wikimedia.org/wikipedia/commons/5/56/Tiger.50.jpg" },
      { word: "elephant", img: "https://upload.wikimedia.org/wikipedia/commons/3/37/African_Bush_Elephant.jpg" },
      { word: "bear", img: "https://upload.wikimedia.org/wikipedia/commons/7/79/2010-kodiak-bear-1.jpg" },
      { word: "fox", img: "https://upload.wikimedia.org/wikipedia/commons/1/19/2012_Red_Fox.jpg" },
    ],
  },
  {
    id: 2,
    words: [
      { word: "apple", img: "https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg" },
      { word: "banana", img: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg" },
      { word: "grape", img: "https://upload.wikimedia.org/wikipedia/commons/1/15/Red_grapes.jpg" },
      { word: "mango", img: "https://upload.wikimedia.org/wikipedia/commons/9/90/Hapus_Mango.jpg" },
      { word: "orange", img: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg" },
      { word: "pear", img: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Pear_DS.jpg" },
      { word: "pineapple", img: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Pineapple_and_cross_section.jpg" },
    ],
  },
  {
    id: 3,
    words: [
      { word: "car", img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Tesla_Model_3_parked%2C_front_driver_side.jpg" },
      { word: "bus", img: "https://upload.wikimedia.org/wikipedia/commons/1/13/Stagecoach_in_Hull_bus_37141_2018_Plaxton_Panther.jpg" },
      { word: "train", img: "https://upload.wikimedia.org/wikipedia/commons/8/80/Intercity_Express_train.jpg" },
      { word: "plane", img: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Airplane_flying_overhead.jpg" },
      { word: "ship", img: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Cargo_Ship.jpg" },
      { word: "bike", img: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Bicycle_in_Uppsala.jpg" },
      { word: "truck", img: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Volvo_FM_Truck.jpg" },
    ],
  },
  {
    id: 4,
    words: [
      { word: "chair", img: "https://upload.wikimedia.org/wikipedia/commons/3/30/Wooden_chair_2011.jpg" },
      { word: "table", img: "https://upload.wikimedia.org/wikipedia/commons/5/55/Wooden_table_with_glass_top.jpg" },
      { word: "bed", img: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Modern_bed.jpg" },
      { word: "sofa", img: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Sofa_in_a_living_room.jpg" },
      { word: "lamp", img: "https://upload.wikimedia.org/wikipedia/commons/3/30/Table_lamp.jpg" },
      { word: "door", img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Door_in_Morocco.jpg" },
      { word: "window", img: "https://upload.wikimedia.org/wikipedia/commons/6/60/Window_in_San_Gimignano.jpg" },
    ],
  },
  {
    id: 5,
    words: [
      { word: "sun", img: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Solar_sys8.jpg" },
      { word: "moon", img: "https://upload.wikimedia.org/wikipedia/commons/e/e1/FullMoon2010.jpg" },
      { word: "star", img: "https://upload.wikimedia.org/wikipedia/commons/9/95/Starsinthesky.jpg" },
      { word: "cloud", img: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Clouds_in_the_sky.jpg" },
      { word: "rain", img: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Rain_on_window.jpg" },
      { word: "snow", img: "https://upload.wikimedia.org/wikipedia/commons/3/36/Snow_on_trees.jpg" },
      { word: "tree", img: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Tree_in_field.jpg" },
    ],
  },
    {
    id: 4,
    words: [
      { word: "chair", img: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Chair.jpg" },
      { word: "table", img: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Table_green.jpg" },
      { word: "bed", img: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Modern_bed.jpg" },
      { word: "sofa", img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Sofa_in_a_room.jpg" },
      { word: "lamp", img: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Table_lamp.jpg" },
    ],
  },
  {
    id: 5,
    words: [
      { word: "tree", img: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Tree_in_field.jpg" },
      { word: "flower", img: "https://upload.wikimedia.org/wikipedia/commons/4/40/Flower_in_garden.jpg" },
      { word: "mountain", img: "https://upload.wikimedia.org/wikipedia/commons/6/62/Mountain_range.jpg" },
      { word: "river", img: "https://upload.wikimedia.org/wikipedia/commons/0/0e/River_in_forest.jpg" },
      { word: "sun", img: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Solar_sys8.jpg" },
    ],
  },
  {
    id: 6,
    words: [
      { word: "pizza", img: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Supreme_pizza.jpg" },
      { word: "burger", img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Classic_burger.jpg" },
      { word: "rice", img: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Rice_in_bowl.jpg" },
      { word: "bread", img: "https://upload.wikimedia.org/wikipedia/commons/0/05/Bread_%28white%29.jpg" },
      { word: "milk", img: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Milk_glass.jpg" },
    ],
  },

];

// ------------------- MAIN APP -------------------
export default function App() {
  const [levelId, setLevelId] = useState(1);
  const level = useMemo(() => LEVELS.find((l) => l.id === levelId), [levelId]);

  const [index, setIndex] = useState(0);
  const target = level?.words[index];

  const [input, setInput] = useState("");
  const [stars, setStars] = useState(0);
  const [lives, setLives] = useState(3);
  const [message, setMessage] = useState(null);
  const inputRef = useRef(null);

  // Custom popup
  const showMessage = (text, type = "info") => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 2000);
  };

  // Check spelling
  const check = () => {
    if (!target) return;
    if (input.toLowerCase().trim() === target.word) {
      setStars((s) => s + 1);
      showMessage("✅ Correct! ⭐ +1", "success");
      nextWord();
    } else {
      setLives((l) => l - 1);
      if (lives - 1 <= 0) {
        showMessage("💀 Game Over! Restarting...", "error");
        restart();
      } else {
        showMessage("❌ Wrong! Life -1", "error");
      }
    }
    setInput("");
    inputRef.current?.focus();
  };

  // Next word or next level
  const nextWord = () => {
    if (!level) return;
    if (index + 1 < level.words.length) {
      setIndex(index + 1);
    } else {
      if (levelId < LEVELS.length) {
        showMessage(`🎉 Level ${levelId} complete!`, "info");
        setLevelId(levelId + 1);
        setIndex(0);
      } else {
        showMessage("🏆 You finished all levels!", "success");
        restart();
      }
    }
  };

  // Restart
  const restart = () => {
    setLevelId(1);
    setIndex(0);
    setLives(3);
    setStars(0);
    setInput("");
  };

  // Pronunciation
  const pronounce = () => {
    if (!target) return;
    const utter = new SpeechSynthesisUtterance(target.word);
    speechSynthesis.speak(utter);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 p-4 sm:p-6">
      {/* Alert */}
      {message && (
        <div
          className={`fixed top-6 px-4 sm:px-6 py-2 sm:py-3 rounded-xl shadow-lg text-white font-bold text-sm sm:text-lg animate-bounce z-50
            ${message.type === "success" ? "bg-gradient-to-r from-green-400 to-green-600" : ""}
            ${message.type === "error" ? "bg-gradient-to-r from-red-400 to-red-600" : ""}
            ${message.type === "info" ? "bg-gradient-to-r from-blue-400 to-indigo-600" : ""}
          `}
        >
          {message.text}
        </div>
      )}

      {/* Game Card */}
      <div className="bg-white bg-opacity-90 shadow-2xl rounded-3xl p-4 sm:p-8 w-full max-w-sm sm:max-w-md md:max-w-lg text-center backdrop-blur">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
          Spelling Game 📝
        </h1>

        <p className="mb-2 text-base sm:text-lg">
          ⭐ Stars: <span className="text-yellow-500">{stars}</span> | ❤️ Lives:{" "}
          <span className="text-red-500">{lives}</span>
        </p>
        <p className="mb-6 text-purple-600 font-semibold text-sm sm:text-base">
          Level {levelId} / {LEVELS.length}
        </p>

        {target && (
          <>
            <img
              src={target.img}
              alt={target.word}
              className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 object-cover rounded-2xl mx-auto mb-6 shadow-xl border-4 border-white"
            />

            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && check()}
              placeholder="Type spelling..."
              className="border-2 border-purple-400 focus:border-purple-600 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-base sm:text-lg w-full mb-4 outline-none shadow-md"
            />

            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <button
                onClick={check}
                className="px-4 sm:px-5 py-2 sm:py-3 rounded-xl font-bold text-white shadow-lg bg-gradient-to-r from-indigo-500 to-indigo-700 hover:scale-105 transform transition"
              >
                ✅ Check
              </button>
              <button
                onClick={pronounce}
                className="px-4 sm:px-5 py-2 sm:py-3 rounded-xl font-bold text-white shadow-lg bg-gradient-to-r from-green-400 to-green-600 hover:scale-105 transform transition"
              >
                🔊 Pronounce
              </button>
              <button
                onClick={restart}
                className="px-4 sm:px-5 py-2 sm:py-3 rounded-xl font-bold text-white shadow-lg bg-gradient-to-r from-pink-500 to-red-600 hover:scale-105 transform transition"
              >
                🔄 Restart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
