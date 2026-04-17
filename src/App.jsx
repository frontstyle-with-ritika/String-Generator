import { useState, useCallback, useEffect} from "react"

function App(){
  const[stringValue, setStringValue] = useState("");
  const[length, setLength] = useState(16);
  const[useUppercase, setUseUppercase] = useState(true);
  const[useLowercase, setUseLowercase] = useState(true);
  const[useNumbers,setUseNumbers] = useState(true);
  const[useSymbols,setUseSymbols] = useState(true);
  const [generateCount, setGenerateCount] = useState(0);
  const [copied, setCopied] = useState(false);

  const generateString = useCallback(() => {
    let characters = "";

    if(useUppercase) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(useLowercase) characters += "abcdefghijklmnopqrstuvwxyz";
    if(useNumbers) characters += "0123456789";
    if(useSymbols) characters += "!@#$%^&*()_+-=[]{}|;:,.<>?/";

    if(!characters){
      setStringValue("")
      return;
    }

    let result = "";
    for(let i = 0;i<length;i++){
      const randomIndex = Math.floor(Math.random() * characters.length);
      result += characters[randomIndex];

    }

    setStringValue(result);
  },[length, useUppercase, useLowercase, useNumbers, useSymbols]);

    useEffect(() => {
      if (generateCount > 0) {
      generateString();
      }
    }, [generateCount]);

  const handleCopy = () => {
    navigator.clipboard.writeText(stringValue);
    setCopied(true)
    setTimeout(() => setCopied(false),2000)
  };

  return(
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center px-4">
      <div className="w-full max-w-xl rounded-3xl border border-white/60 bg-white/40 backdrop-blur-xl shadow-2xl p-6 sm:p-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
        String Generator
      </h1>
      <p className="text-sm text-slate-600 mt-1 mb-6">
        Random String Generator
      </p>

      <div className="flex gap-3 mb-5">
        <input type="text"
         value={stringValue}
         readOnly
         className="flex-1 rounded-xl border border-teal-200 bg-white/70 px-4 py-3 text-sm sm:text-base outline-none" />
          <button
            onClick={handleCopy}
            className="rounded-xl bg-teal-200 px-4 py-3 text-sm font-semibold text-teal-900 transition hover:bg-teal-300">
              {copied ? "✅ Copied!" : "Copy"}
          </button>
      </div>

      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-semibold text-slate-700">
          Length
        </label>
        <span className="text-sm font-semibold text-slate-700">
          {length}
        </span>
      </div>

      <input
        type="range"
        min="4"
        max="32"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}          
        className="w-full mb-6 accent-teal-300"
      />
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => setUseUppercase((prev) => !prev)}
        
          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
          useUppercase
          ? "border-teal-400 bg-teal-100 text-teal-900"
          : "border-slate-300 bg-white text-slate-600"
          }`}
        >
          Uppercase
        </button>

        <button
          onClick={() => setUseLowercase((prev) => !prev)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
          useLowercase
          ? "border-teal-400 bg-teal-100 text-teal-900"
          : "border-slate-300 bg-white text-slate-600"
          }`}
        >
            Lowercase
        </button>
        <button
          onClick={() => setUseNumbers((prev) => !prev)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
          useNumbers
          ? "border-teal-400 bg-teal-100 text-teal-900"
          : "border-slate-300 bg-white text-slate-600"
          }`}
        >
            Numbers
        </button>
        <button
          onClick={() => setUseSymbols((prev) => !prev)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
          useSymbols
          ? "border-teal-400 bg-teal-100 text-teal-900"
          : "border-slate-300 bg-white text-slate-600"
          }`}
        >
            Symbols
        </button>
      </div>

      <button
        type="button"
        onClick={() => setGenerateCount((prev) => prev + 1)}
        className="w-full rounded-xl bg-gradient-to-r from-teal-200 to-blue-100 py-3 font-semibold text-slate-700 transition hover:opacity-90"
      >
        Generate String
      </button>
      </div>
    </div>
  )
}

export default App;