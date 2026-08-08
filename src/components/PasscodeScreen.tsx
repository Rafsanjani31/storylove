import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Delete, Lock, Sparkles } from 'lucide-react';

interface PasscodeScreenProps {
  passcodeTitle: string;
  passcode: string;
  passcodeHint: string;
  onSuccess: () => void;
}

export const PasscodeScreen: React.FC<PasscodeScreenProps> = ({
  passcodeTitle,
  passcode,
  passcodeHint,
  onSuccess,
}) => {
  const [inputCode, setInputCode] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const targetLength = passcode.length || 6;

  const handleKeyPress = (num: string) => {
    if (isError) setIsError(false);
    if (inputCode.length < targetLength) {
      const nextCode = inputCode + num;
      setInputCode(nextCode);
      if (nextCode.length === targetLength) {
        verifyCode(nextCode);
      }
    }
  };

  const handleDelete = () => {
    if (isError) setIsError(false);
    setInputCode((prev) => prev.slice(0, -1));
  };

  const verifyCode = (codeToVerify: string) => {
    if (codeToVerify === passcode) {
      setIsError(false);
      onSuccess();
    } else {
      setIsError(true);
      setErrorMsg('Kode rahasia salah, coba lagi ya 💕');
      setTimeout(() => {
        setInputCode('');
        setIsError(false);
      }, 1000);
    }
  };

  const handleSubmit = () => {
    if (inputCode.length === targetLength) {
      verifyCode(inputCode);
    } else {
      setIsError(true);
      setErrorMsg(`Masukkan ${targetLength} digit kode rahasia 💕`);
      setTimeout(() => setIsError(false), 1200);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen w-full flex flex-col items-center justify-center relative px-6 py-10 bg-gradient-to-b from-[#1f091a] via-[#2d0e26] to-[#180616] text-pink-50 overflow-hidden select-none"
    >
      {/* Soft radial romantic floral glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-gradient-to-tr from-pink-800/40 via-rose-900/50 to-amber-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Floral Corner Accents */}
      <div className="absolute top-4 left-4 text-3xl opacity-40 select-none animate-pulse">
        🌸🌺🌼
      </div>
      <div className="absolute top-4 right-4 text-3xl opacity-40 select-none animate-pulse">
        🌷🌹🌸
      </div>
      <div className="absolute bottom-4 left-4 text-3xl opacity-40 select-none animate-pulse">
        🌻🌼🌸
      </div>
      <div className="absolute bottom-4 right-4 text-3xl opacity-40 select-none animate-pulse">
        🌸🌺🌷
      </div>

      {/* Top Header Card */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-8 z-10 max-w-sm"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-pink-500/10 border border-pink-400/20 text-pink-300 mb-4 shadow-inner">
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>
        <h1 className="text-3xl md:text-4xl font-serif text-pink-100 font-normal tracking-wide leading-tight">
          {passcodeTitle}
        </h1>
        <p className="text-sm text-pink-200/70 mt-3 font-light tracking-wide flex items-center justify-center gap-1.5">
          Masukkan kode rahasia kita <span className="text-pink-400">🌸</span>
        </p>
      </motion.div>

      {/* Passcode Dots indicator */}
      <motion.div
        animate={isError ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-center gap-3.5 mb-10 z-10"
      >
        {Array.from({ length: targetLength }).map((_, index) => {
          const isFilled = index < inputCode.length;
          return (
            <motion.div
              key={index}
              animate={{ scale: isFilled ? [1, 1.2, 1] : 1 }}
              transition={{ duration: 0.2 }}
              className={`w-4 h-4 rounded-full border transition-all duration-300 ${
                isFilled
                  ? 'bg-gradient-to-tr from-pink-500 to-rose-400 border-pink-300 shadow-[0_0_12px_rgba(244,63,94,0.6)]'
                  : 'bg-white/5 border-pink-300/30'
              }`}
            />
          );
        })}
      </motion.div>

      {/* Error Message */}
      <AnimatePresence>
        {isError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs text-rose-300 bg-rose-950/60 border border-rose-500/30 px-4 py-1.5 rounded-full mb-6 z-10"
          >
            {errorMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keypad Grid */}
      <div className="grid grid-cols-3 gap-4 sm:gap-5 w-full max-w-[280px] z-10 mb-8">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
          <motion.button
            key={num}
            whileTap={{ scale: 0.92 }}
            onClick={() => handleKeyPress(num)}
            className="w-16 h-16 rounded-full bg-white/[0.06] hover:bg-white/[0.12] active:bg-pink-500/30 border border-white/10 flex items-center justify-center text-2xl font-light text-pink-50 shadow-sm transition-colors duration-150 mx-auto"
          >
            {num}
          </motion.button>
        ))}

        {/* Delete button */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={handleDelete}
          className="w-16 h-16 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 flex items-center justify-center text-pink-300/80 mx-auto transition-colors"
          title="Hapus"
        >
          <Delete className="w-5 h-5" />
        </motion.button>

        {/* Zero digit */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => handleKeyPress('0')}
          className="w-16 h-16 rounded-full bg-white/[0.06] hover:bg-white/[0.12] active:bg-pink-500/30 border border-white/10 flex items-center justify-center text-2xl font-light text-pink-50 shadow-sm transition-colors mx-auto"
        >
          0
        </motion.button>

        {/* Enter / Submit button */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={handleSubmit}
          className="w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 border border-sky-300/40 flex items-center justify-center text-white shadow-lg shadow-sky-900/40 mx-auto transition-all"
          title="Masuk"
        >
          <ArrowRight className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Passcode Hint Footer */}
      {passcodeHint && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xs text-pink-300/50 text-center font-light z-10"
        >
          Petunjuk: {passcodeHint}
        </motion.p>
      )}
    </motion.div>
  );
};
