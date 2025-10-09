import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, Joystick, Trophy, Zap, Star, Sparkles } from 'lucide-react';

const AuthGuardPage = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const icons = [Gamepad2, Joystick, Trophy, Zap, Star, Sparkles];
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      Icon: icons[Math.floor(Math.random() * icons.length)],
      left: Math.random() * 100,
      animationDuration: 15 + Math.random() * 20,
      animationDelay: Math.random() * 5,
      size: 24 + Math.random() * 32,
      opacity: 0.1 + Math.random() * 0.3,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center p-8 text-center w-full min-h-screen text-white overflow-x-hidden">
      {/* Sfondo */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-sky-900 opacity-50"></div>

      {/* Particelle animate */}
      <div className="fixed inset-0 overflow-hidden">
        {particles.map((particle) => {
          const Icon = particle.Icon;
          return (
            <div
              key={particle.id}
              className="absolute"
              style={{
                left: `${particle.left}%`,
                bottom: '-10%',
                animation: `float ${particle.animationDuration}s linear infinite`,
                animationDelay: `${particle.animationDelay}s`,
                opacity: particle.opacity,
              }}
            >
              <Icon
                size={particle.size}
                className="text-white"
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.3))',
                }}
              />
            </div>
          );
        })}
      </div>

      <div className="relative z-10">
        <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
          IL GAMEPLAY INFINITO
        </h1>
        <div className="mb-8 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
            Accesso Riservato
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Per navigare nella nostra libreria di giochi, devi essere registrato o effettuare l'accesso.
          </p>
        </div>
        <div className="flex justify-center gap-4 mb-8">
          <Gamepad2 className="text-cyan-400 animate-bounce" size={40} />
          <Trophy className="text-yellow-400" size={40} style={{ animation: 'bounce 1s infinite 0.1s' }} />
          <Zap className="text-purple-400" size={40} style={{ animation: 'bounce 1s infinite 0.2s' }} />
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/register"
            className="group relative px-8 py-4 font-bold text-white transition-all duration-300 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-green-500/50 hover:scale-105 transform"
          >
            <span className="relative z-10 flex items-center gap-2 justify-center">
              <Sparkles size={20} />
              Registrati Ora
            </span>
          </Link>

          <Link
            to="/login"
            className="group relative px-8 py-4 font-bold text-white transition-all duration-300 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 shadow-lg hover:shadow-blue-500/50 hover:scale-105 transform"
          >
            <span className="relative z-10 flex items-center gap-2 justify-center">
              <Joystick size={20} />
              Accedi
            </span>
          </Link>
        </div>
        <p className="mt-8 text-lg text-gray-300 animate-pulse">
          🎮 Unisciti a migliaia di giocatori ora! 🎮
        </p>
      </div>
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-100vh) rotate(180deg);
          }
          100% {
            transform: translateY(-200vh) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default AuthGuardPage;