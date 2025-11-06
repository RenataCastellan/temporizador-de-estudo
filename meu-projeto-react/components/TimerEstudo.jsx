import React, { useState, useEffect, useRef } from "react";

export default function TimerEstudo() {
  const [minutosInput, setMinutosInput] = useState(25);
  const [segundosRestantes, setSegundosRestantes] = useState(25 * 60);
  const [ativo, setAtivo] = useState(false);
  const [sessoesCompletas, setSessoesCompletas] = useState(0);
  const [tempoTotal, setTempoTotal] = useState(0);

  const intervaloRef = useRef(null);

  // EFEITO PRINCIPAL
  useEffect(() => {
    if (ativo) {
      intervaloRef.current = setInterval(() => {
        setSegundosRestantes((prev) => {
          if (prev <= 1) {
            clearInterval(intervaloRef.current);
            setAtivo(false);
            setSessoesCompletas((p) => p + 1);
            alert("⏰ Sessão concluída! Hora de uma pausa!");
            return 0;
          } else {
            return prev - 1;
          }
        });

        // Atualiza o tempo total corretamente
        setTempoTotal((p) => p + 1);
      }, 1000);
    }

    return () => clearInterval(intervaloRef.current);
  }, [ativo]);

  // CONTROLES
  const iniciar = () => {
    if (segundosRestantes > 0) setAtivo(true);
  };

  const pausar = () => {
    setAtivo(false);
    clearInterval(intervaloRef.current);
  };

  const resetar = () => {
    setAtivo(false);
    clearInterval(intervaloRef.current);
    setSegundosRestantes(minutosInput * 60);
  };

  const handleChange = (e) => {
    const valor = e.target.value;
    if (valor === "") {
      setMinutosInput("");
      setSegundosRestantes(0);
      return;
    }
    const numero = parseInt(valor, 10);
    if (!isNaN(numero) && numero > 0) {
      setMinutosInput(numero);
      setSegundosRestantes(numero * 60);
    }
  };

  // FORMATAÇÃO
  const minutos = Math.floor(segundosRestantes / 60);
  const segundos = segundosRestantes % 60;
  const tempoFormatado = `${String(minutos).padStart(2, "0")}:${String(
    segundos
  ).padStart(2, "0")}`;

  // COR QUANDO FALTAR 1 MINUTO
  const corTexto =
    segundosRestantes <= 60 && segundosRestantes > 0
      ? "text-red-600"
      : "text-green-600";

  return (
    <div className="flex flex-col items-center gap-4 p-6 max-w-sm mx-auto rounded-2xl shadow-lg bg-white">
      <h1 className="text-2xl font-bold text-center">⏳ Temporizador de Estudo</h1>

      <div className="flex gap-2 items-center">
        <label>Minutos:</label>
        <input
          type="number"
          min="1"
          value={minutosInput}
          onChange={handleChange}
          className="border rounded p-1 w-20 text-center"
          disabled={ativo}
        />
      </div>

      <div
        className={`text-5xl font-mono transition-colors duration-500 ${corTexto}`}
      >
        {tempoFormatado}
      </div>

      <div className="flex gap-2">
        {!ativo ? (
          <button
            onClick={iniciar}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Iniciar
          </button>
        ) : (
          <button
            onClick={pausar}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Pausar
          </button>
        )}
        <button
          onClick={resetar}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Resetar
        </button>
      </div>

      <div className="mt-4 text-center">
        <p>
          Sessões completas: <strong>{sessoesCompletas}</strong>
        </p>
        <p>
          Tempo total estudado:{" "}
          <strong>{Math.floor(tempoTotal / 60)} min</strong>
        </p>
      </div>
    </div>
  );
}
