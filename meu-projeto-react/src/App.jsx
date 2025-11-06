import React, { useState, useEffect, useRef } from "react";

export default function TimerEstudo() {
  const [minutosInput, setMinutosInput] = useState(25);
  const [segundosRestantes, setSegundosRestantes] = useState(25 * 60);
  const [ativo, setAtivo] = useState(false);
  const [sessoesCompletas, setSessoesCompletas] = useState(0);
  const [tempoTotalEstudado, setTempoTotalEstudado] = useState(0); 
  const intervaloRef = useRef(null);

  // Controla o intervalo de contagem
  useEffect(() => {
    if (ativo && segundosRestantes > 0) {
      intervaloRef.current = setInterval(() => {
        setSegundosRestantes((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(intervaloRef.current);
    }

    return () => clearInterval(intervaloRef.current);
  }, [ativo]);

  // Detecta quando o tempo chega a zero
  useEffect(() => {
    if (segundosRestantes === 0 && ativo) {
      setAtivo(false);
      setSessoesCompletas((prev) => prev + 1);
      setTempoTotalEstudado((prev) => prev + minutosInput * 60); // acumula segundos estudados
      alert("⏰ Tempo encerrado! Boa sessão de estudos!");
    }
  }, [segundosRestantes, ativo, minutosInput]);

  // Formata o tempo como MM:SS
  const formatarTempo = () => {
    const minutos = Math.floor(segundosRestantes / 60);
    const segundos = segundosRestantes % 60;
    return `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;
  };

  // Handlers
  const iniciar = () => setAtivo(true);
  const pausar = () => setAtivo(false);
  const resetar = () => {
    setAtivo(false);
    setSegundosRestantes(minutosInput * 60);
  };

  const alterarMinutos = (e) => {
    const valor = Number(e.target.value);
    setMinutosInput(valor);
    setSegundosRestantes(valor * 60);
  };

  // Cor de alerta quando faltar menos de 1 minuto
  const estiloTempo = {
    color: segundosRestantes <= 60 ? "red" : "black",
    fontSize: "3rem",
    fontWeight: "bold",
  };

  // Converter tempo total estudado para formato legível
  const formatarTempoTotal = () => {
    const totalMin = Math.floor(tempoTotalEstudado / 60);
    const horas = Math.floor(totalMin / 60);
    const minutos = totalMin % 60;
    if (horas > 0) return `${horas}h ${minutos}min`;
    return `${minutos}min`;
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "sans-serif" }}>
      <h1>🎓 Temporizador de Estudo</h1>

      <div style={{ marginBottom: "15px" }}>
        <label>Minutos: </label>
        <input
          type="number"
          value={minutosInput}
          onChange={alterarMinutos}
          disabled={ativo}
          style={{ width: "60px", textAlign: "center" }}
        />
      </div>

      <div style={estiloTempo}>{formatarTempo()}</div>

      <div style={{ marginTop: "20px" }}>
        {!ativo ? (
          <button onClick={iniciar}>Iniciar</button>
        ) : (
          <button onClick={pausar}>Pausar</button>
        )}
        <button onClick={resetar} style={{ marginLeft: "10px" }}>
          Resetar
        </button>
      </div>

      <hr style={{ margin: "30px 0" }} />

      <div>
        <h3>📊 Estatísticas</h3>
        <p>Sessões completas: {sessoesCompletas}</p>
        <p>Tempo total estudado: {formatarTempoTotal()}</p>
      </div>
    </div>
  );
}
