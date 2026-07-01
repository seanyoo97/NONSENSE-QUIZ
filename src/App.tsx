import React, { useState, useEffect, useRef } from "react";
import keeaLogo from "./KEEA CI_2. 마크+국문_가로형1.png";

const QUIZ_SETS = {
  game1: [
    { id: 1, question: "소가 계단을 올라가면?", answer: "소오름", emoji: "🐄" },
    { id: 2, question: "아몬드가 죽으면?", answer: "다이아몬드", emoji: "🥜" },
    { id: 3, question: "세상에서 가장 가난한 왕은?", answer: "최저임금", emoji: "👑" },
    { id: 4, question: "억울한 일들이 모여있는 도형은?", answer: "원통", emoji: "🔺" },
    { id: 5, question: "왕이 직접 주차를 하면?", answer: "파킹", emoji: "🚗" },
    { id: 6, question: "새우가 주인공인 사극 드라마는?", answer: "대하드라마", emoji: "🦐" },
    { id: 7, question: "세상에서 가장 뜨거운 과일은?", answer: "천도복숭아", emoji: "🍑" },
    { id: 8, question: "머리가 아플 때 약을 몇 통 먹어야 할까?", answer: "두통", emoji: "💊" },
    { id: 9, question: "자동차를 톡하고 치면?", answer: "카톡", emoji: "🚘" },
    { id: 10, question: "얼음이 죽으면?", answer: "다이빙", emoji: "🧊" }
  ],
  game2: [
    { id: 1, question: "왕이 궁에 가기 싫어서 하는 말은?", answer: "궁시렁", emoji: "🏰" },
    { id: 2, question: "초인종이 없어야 받을 수 있는 상은?", answer: "노벨상", emoji: "🔔" },
    { id: 3, question: "세상에서 가장 긴 음식은?", answer: "참기름", emoji: "🥢" },
    { id: 4, question: "남들이 이상해야 먹고 살 수 있는 직업은?", answer: "치과의사", emoji: "🦷" },
    { id: 5, question: "곰이 물구나무를 서면?", answer: "문", emoji: "🐻" },
    { id: 6, question: "양 중에서 가장 뜨거운 양은?", answer: "태양", emoji: "🐑" },
    { id: 7, question: "동물 중에 가장 비싼 동물은?", answer: "백조", emoji: "🦢" },
    { id: 8, question: "'곰돌이 푸'가 넘어지면?", answer: "쿵푸", emoji: "🍯" },
    { id: 9, question: "세상에서 가장 뜨거운 전화는?", answer: "화상전화", emoji: "☎️" },
    { id: 10, question: "귀가 불에 타면?", answer: "타이어", emoji: "👂" }
  ],
  game3: [
    { id: 1, question: "땅이 우는 소리는?", answer: "흙흙", emoji: "🌍" },
    { id: 2, question: "사람들이 즐겨먹는 피는?", answer: "커피", emoji: "☕" },
    { id: 3, question: "장사를 가장 잘하는 동물은?", answer: "판다", emoji: "🐼" },
    { id: 4, question: "직접 만든 총은?", answer: "손수건", emoji: "🔫" },
    { id: 5, question: "무가 자기소개할 때 하는 소개는?", answer: "나무", emoji: "🥕" },
    { id: 6, question: "차가 다닐 수 없는 나라는?", answer: "인도", emoji: "🚙" },
    { id: 7, question: "어린 물고기는?", answer: "영어", emoji: "🐟" },
    { id: 8, question: "세상에서 가장 예쁜 식물은?", answer: "뷰티풀", emoji: "🪴" },
    { id: 9, question: "공이 넘쳐나는 나라는?", answer: "남아공", emoji: "⚽" },
    { id: 10, question: "오리가 얼면?", answer: "언덕", emoji: "🦆" }
  ]
};

type GameSet = keyof typeof QUIZ_SETS;

interface LeaderboardEntry {
  id: number;
  name: string;
  score: number;
  dateStr: string;
  timestamp: number;
  gameSet: string;
}

export default function App() {
  const [step, setStep] = useState<"start" | "quiz" | "result">("start");
  const [name, setName] = useState("");
  const [selectedGame, setSelectedGame] = useState<GameSet>("game1");
  const [leaderboardTab, setLeaderboardTab] = useState<GameSet>("game1");
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentInput, setCurrentInput] = useState("");
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [completionDate, setCompletionDate] = useState("");
  
  const [feedback, setFeedback] = useState<"none" | "correct" | "incorrect">("none");
  const inputRef = useRef<HTMLInputElement>(null);

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("nonsense_leaderboard");
    if (saved) {
      try {
        setLeaderboard(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("이름을 입력해주세요! 😊");
      return;
    }
    setStartTime(Date.now());
    setStep("quiz");
  };

  const checkAnswer = (userInput: string, correctAnswer: string) => {
    const formattedInput = userInput.replace(/\s/g, "").trim();
    const formattedCorrect = correctAnswer.replace(/\s/g, "").trim();
    return formattedInput === formattedCorrect;
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (feedback === "none") {
      const isCorrect = checkAnswer(currentInput, QUIZ_SETS[selectedGame][currentIdx].answer);
      if (isCorrect) {
        setScore((prev) => prev + 10);
        setFeedback("correct");
      } else {
        setFeedback("incorrect");
      }
      return;
    }

    if (currentIdx < QUIZ_SETS[selectedGame].length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setCurrentInput("");
      setFeedback("none");
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      const now = new Date();
      const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      setCompletionDate(dateStr);

      const entry: LeaderboardEntry = {
        id: Date.now(),
        name: name.trim(),
        score: score,
        dateStr,
        timestamp: Date.now(),
        gameSet: selectedGame,
      };
      
      const updated = [...leaderboard, entry]
        .sort((a, b) => b.score - a.score || a.timestamp - b.timestamp)
        .slice(0, 50);
      
      setLeaderboard(updated);
      localStorage.setItem("nonsense_leaderboard", JSON.stringify(updated));

      // Automatically switch leaderboard tab to the game just played
      setLeaderboardTab(selectedGame);
      setStep("result");
    }
  };

  const handleRestart = () => {
    setStep("start");
    setCurrentIdx(0);
    setCurrentInput("");
    setScore(0);
    setStartTime(null);
    setCompletionDate("");
    setFeedback("none");
  };

  const currentQuizData = QUIZ_SETS[selectedGame];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-yellow-100 bg-[radial-gradient(#fbcfe8_2px,transparent_2px)] [background-size:24px_24px] font-sans text-gray-900 p-4 sm:p-8 flex flex-col relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="fixed top-10 left-10 text-5xl opacity-30 animate-[bounce_4s_infinite]">☁️</div>
      <div className="fixed top-40 right-20 text-4xl opacity-30 animate-[bounce_5s_infinite_reverse]">🕊️</div>
      <div className="fixed bottom-20 left-32 text-6xl opacity-30 animate-[pulse_4s_infinite]">🌷</div>
      <div className="fixed bottom-40 right-10 text-5xl opacity-30 animate-[bounce_6s_infinite]">✨</div>

      <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 flex-1 z-10">
        
        {/* Leaderboard Aside */}
        <aside className="w-full lg:w-80 flex flex-col gap-6 flex-shrink-0 order-2 lg:order-1">
          <div className="bg-white rounded-[2rem] p-6 border-4 border-pink-300 shadow-[8px_8px_0_0_#fbcfe8] flex-1 flex flex-col h-[500px] lg:h-auto overflow-hidden">
            <h3 className="text-2xl font-black mb-6 flex items-center gap-2 text-gray-900 justify-center">
              <span className="text-4xl animate-bounce">🏆</span> 명예의 전당
            </h3>
            
            <div className="flex gap-2 mb-4 bg-gray-100 p-1 rounded-2xl">
              {(Object.keys(QUIZ_SETS) as GameSet[]).map((game) => (
                <button
                  key={game}
                  onClick={() => setLeaderboardTab(game)}
                  className={`flex-1 py-2 rounded-xl text-xs font-black transition-all ${
                    leaderboardTab === game 
                      ? "bg-white shadow-sm text-indigo-600" 
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {game.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto pr-2">
              {leaderboard.filter(e => e.gameSet === leaderboardTab).length === 0 ? (
                <div className="text-center text-gray-400 font-medium py-12 text-sm leading-relaxed">
                  아직 기록이 없습니다.<br/>첫 번째 도전자가 되어보세요!
                </div>
              ) : (
                leaderboard.filter(e => e.gameSet === leaderboardTab).map((entry, idx) => (
                  <div key={entry.id} className={`flex items-center justify-between p-3 rounded-2xl border-2 transition-all ${
                    idx === 0 ? "bg-orange-50 border-orange-200 ring-2 ring-orange-100" :
                    idx === 1 ? "bg-gray-50 border-gray-200" :
                    idx === 2 ? "bg-orange-50/50 border-orange-100" :
                    "bg-white border-transparent hover:border-gray-100"
                  }`}>
                    <div className="flex items-center gap-3">
                      <span className={`font-black w-6 text-center text-lg ${
                        idx === 0 ? "text-orange-500" :
                        idx === 1 ? "text-gray-500" :
                        idx === 2 ? "text-orange-400" :
                        "text-gray-400"
                      }`}>{idx + 1}</span>
                      <div className="flex flex-col">
                        <span className="font-bold text-base text-gray-800">{entry.name}</span>
                        <span className="text-[11px] sm:text-xs text-gray-500 font-bold tracking-tight">{entry.dateStr}</span>
                      </div>
                    </div>
                    <span className={`font-black text-lg ${
                      idx === 0 ? "text-orange-600" : "text-gray-600"
                    }`}>{entry.score}</span>
                  </div>
                ))
              )}
            </div>
            
            <div className="mt-4 pt-4 border-t-2 border-gray-100 flex justify-center">
              <img src={keeaLogo} alt="KEEA Logo" className="h-10 object-contain" />
            </div>
          </div>
        </aside>

        {/* Main Content Section */}
        <section className="flex-1 flex flex-col items-center justify-center order-1 lg:order-2 min-h-[500px]">
          
          {step === "start" && (
            <div className="bg-white w-full max-w-lg rounded-[3rem] border-4 border-purple-300 shadow-[12px_12px_0_0_#d8b4fe] relative overflow-hidden flex flex-col items-center justify-center p-8 sm:p-12">
              <div className="absolute top-10 left-10 text-6xl opacity-30 animate-bounce">🎉</div>
              <div className="absolute bottom-10 right-10 text-6xl opacity-30 animate-pulse">✨</div>
              <div className="absolute top-20 right-12 text-5xl opacity-30 animate-[spin_4s_linear_infinite]">🍭</div>
              <div className="w-24 h-24 bg-purple-100 rounded-[2rem] flex items-center justify-center text-6xl mb-8 mx-auto shadow-inner border-4 border-purple-200 rotate-3">🦄</div>
              <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-4 text-center tracking-tight">
                신입사원 환영<br/><span className="text-pink-500 underline decoration-yellow-400 decoration-4 underline-offset-8">넌센스 퀴즈 대회!</span>
              </h1>
              <p className="text-gray-600 font-bold text-xl text-center mb-8">
                최고 점수에 도전하고<br/><span className="text-purple-500">소정의 상품</span>을 받아가세요! 🎁
              </p>
              
              <form onSubmit={handleStart} className="w-full space-y-6 z-10">
                <div>
                  <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 text-center">도전할 세트 선택</label>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {(Object.keys(QUIZ_SETS) as GameSet[]).map((game) => (
                      <button
                        key={game}
                        type="button"
                        onClick={() => setSelectedGame(game)}
                        className={`py-3 rounded-2xl font-black text-sm sm:text-xl border-4 transition-all transform ${
                          selectedGame === game
                            ? "bg-purple-100 border-purple-400 text-purple-700 shadow-[0_4px_0_0_#c084fc] scale-105"
                            : "bg-white border-pink-200 text-gray-500 hover:border-purple-300 hover:scale-105"
                        }`}
                      >
                        {game.toUpperCase().replace("GAME", "GAME ")}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <input
                    type="text"
                    placeholder="이름을 입력해주세요 ✏️"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 border-4 border-purple-200 rounded-[2rem] px-4 sm:px-6 py-4 sm:py-5 text-xl sm:text-2xl font-black text-center focus:outline-none focus:border-purple-400 focus:bg-white transition-colors shadow-inner placeholder:text-gray-400"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-5 rounded-[2rem] text-2xl font-black shadow-[0_8px_0_0_#9333ea] hover:shadow-[0_4px_0_0_#9333ea] hover:translate-y-1 transition-all active:shadow-none active:translate-y-2 border-4 border-white"
                >
                  퀴즈 시작하기 🚀
                </button>
              </form>
            </div>
          )}

          {step === "quiz" && (
            <div className="w-full max-w-3xl flex flex-col gap-6">
              <div className="flex items-center justify-between px-4">
                <div className="flex items-center gap-4">
                  <span className="bg-purple-500 text-white px-5 py-2 rounded-full font-black text-lg uppercase tracking-wider shadow-[0_4px_0_0_#7e22ce] border-2 border-white">
                    {selectedGame.toUpperCase().replace("GAME", "GAME ")} - Q{currentIdx + 1 < 10 ? `0${currentIdx + 1}` : currentIdx + 1}/{currentQuizData.length}
                  </span>
                  <div className="w-32 lg:w-48 h-5 bg-white rounded-full border-4 border-purple-200 overflow-hidden hidden sm:block shadow-inner">
                    <div 
                      className="h-full bg-gradient-to-r from-pink-400 to-purple-500 rounded-full transition-all duration-300" 
                      style={{ width: `${((currentIdx + 1) / currentQuizData.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white px-5 py-2 rounded-full border-4 border-yellow-300 shadow-[0_4px_0_0_#fef08a]">
                  <span className="text-orange-500 font-black text-3xl">{score}</span>
                  <span className="text-gray-500 font-bold uppercase text-sm tracking-widest hidden sm:inline">Points</span>
                </div>
              </div>
              
              <div className="bg-white flex-1 rounded-[3rem] border-4 border-pink-300 shadow-[12px_12px_0_0_#fbcfe8] relative overflow-hidden flex flex-col items-center justify-center p-8 sm:p-12 mt-4">
                <div className="absolute top-10 left-10 text-6xl opacity-30 animate-bounce">❓</div>
                <div className="absolute bottom-10 right-10 text-6xl opacity-30 animate-[spin_3s_linear_infinite]">🌟</div>
                
                <div className="text-center max-w-lg w-full">
                  <div className="w-28 h-28 bg-yellow-100 rounded-[2rem] flex items-center justify-center text-7xl mb-8 mx-auto shadow-inner border-4 border-yellow-300 transform -rotate-3">
                    {currentQuizData[currentIdx].emoji}
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight mb-4 break-keep">
                    {currentQuizData[currentIdx].question}
                  </h2>
                </div>
                
                <form onSubmit={handleNext} className="mt-8 sm:mt-12 w-full max-w-md space-y-6 relative z-10 flex flex-col items-center">
                  <div className="relative w-full flex justify-center">
                    <input
                      ref={inputRef}
                      type="text"
                      maxLength={currentQuizData[currentIdx].answer.replace(/\s/g, '').length}
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value.replace(/\s/g, ''))}
                      disabled={feedback !== "none"}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-text z-10"
                      autoFocus
                    />
                    <div className="flex justify-center gap-2 sm:gap-3 pointer-events-none">
                      {Array.from({ length: currentQuizData[currentIdx].answer.replace(/\s/g, '').length }).map((_, i) => {
                        const isFilled = currentInput.length > i;
                        const char = feedback !== "none" ? currentQuizData[currentIdx].answer.replace(/\s/g, '')[i] : (currentInput[i] || "");
                        return (
                          <div 
                            key={i} 
                            className={`w-14 h-14 sm:w-20 sm:h-20 flex items-center justify-center text-3xl sm:text-5xl font-black rounded-[1.5rem] border-4 transition-all duration-300 transform
                              ${feedback === "correct" ? "bg-green-100 border-green-400 text-green-600 scale-110 shadow-[0_6px_0_0_#4ade80]" : 
                                feedback === "incorrect" ? "bg-red-100 border-red-400 text-red-600 scale-110 shadow-[0_6px_0_0_#f87171]" : 
                                isFilled ? "bg-white border-purple-400 text-gray-900 scale-105 shadow-[0_6px_0_0_#c084fc]" : "bg-gray-50 border-gray-200 text-transparent scale-100"
                              }
                            `}
                          >
                            {char}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  {feedback !== "none" && (
                    <div className={`text-center font-black text-2xl sm:text-3xl animate-bounce mt-4 ${feedback === "correct" ? "text-green-500" : "text-red-500"}`}>
                      {feedback === "correct" ? "정답입니다! 🎉" : "오답입니다! 😢"}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={feedback === "none" && currentInput.length !== currentQuizData[currentIdx].answer.replace(/\s/g, '').length}
                    className="w-full bg-gradient-to-r from-pink-400 to-purple-500 disabled:from-gray-300 disabled:to-gray-300 disabled:text-gray-500 disabled:shadow-none text-white py-5 sm:py-6 rounded-[2rem] text-2xl font-black shadow-[0_8px_0_0_#9333ea] hover:shadow-[0_4px_0_0_#9333ea] hover:translate-y-1 transition-all active:shadow-none active:translate-y-2 border-4 border-white mt-4"
                  >
                    {feedback === "none" ? "정답 확인 🚀" : (currentIdx === currentQuizData.length - 1 ? "결과 보기 ✨" : "다음 문제로 넘어가기 ✨")}
                  </button>
                </form>
              </div>
            </div>
          )}

          {step === "result" && (
            <div className="bg-white rounded-[3rem] border-4 border-yellow-300 shadow-[12px_12px_0_0_#fef08a] relative overflow-hidden flex flex-col items-center justify-center p-8 sm:p-12 w-full max-w-lg z-10">
              <div className="absolute top-10 left-10 text-6xl animate-bounce">🎈</div>
              <div className="absolute top-20 right-10 text-6xl animate-bounce" style={{ animationDelay: '0.2s' }}>🎁</div>
              <div className="absolute bottom-10 left-20 text-6xl animate-bounce" style={{ animationDelay: '0.5s' }}>🎊</div>

              <div className="mb-4 text-center z-10">
                <span className="bg-purple-500 text-white px-5 py-2 rounded-full font-black text-lg uppercase tracking-wider mb-4 inline-block shadow-[0_4px_0_0_#7e22ce] border-2 border-white">
                  {selectedGame.toUpperCase().replace("GAME", "GAME ")} 결과
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mt-4">
                  <span className="text-pink-500 underline decoration-yellow-400 decoration-4 underline-offset-8">{name}</span>님의 성적표
                </h2>
              </div>

              <div className="py-8 bg-yellow-50 rounded-[2rem] mb-6 border-4 border-yellow-200 w-full text-center shadow-inner mt-4 z-10">
                <div className="text-7xl mb-4 animate-[bounce_2s_infinite]">🏆</div>
                <div className="text-6xl font-black text-orange-500">
                  {score}<span className="text-3xl text-orange-400 font-bold ml-2">점</span>
                </div>
              </div>

              <div className="bg-purple-50 rounded-[2rem] p-5 mb-8 flex justify-center items-center gap-4 border-4 border-purple-200 w-full z-10">
                <span className="text-purple-400 font-black uppercase text-lg tracking-widest">완료 일시:</span>
                <span className="font-black text-purple-700 text-xl sm:text-2xl">{completionDate}</span>
              </div>

              <button
                onClick={handleRestart}
                className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-6 rounded-[2rem] text-2xl font-black shadow-[0_8px_0_0_#9333ea] hover:shadow-[0_4px_0_0_#9333ea] hover:translate-y-1 transition-all active:shadow-none active:translate-y-2 border-4 border-white z-10"
              >
                다른 세트 도전하기 🚀
              </button>
            </div>
          )}

        </section>
      </div>
    </div>
  );
}
