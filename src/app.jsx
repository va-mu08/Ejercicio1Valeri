import { useState } from 'react';

function MiContador() {
  const [count, setCount] = useState(0);

  const incrementar = () => {
    if (count < 10) {
      setCount(count + 1);
    }
  };

 const decrementar = () => {
  if (count > 0) {
    setCount(count - 1);
  } else {
    alert("El contador no puede bajar de 0");
  }
};

  const reiniciar = () => {
    setCount(0);
  };

  let mensaje = "Empieza a sumar";

  if (count > 5 && count < 10) {
    mensaje = "sigue sumandooo!";
  } else if (count >= 10) {
    mensaje = "Haz llegado al limite";
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Contador React</h1>

      <h2>Valor actual: {count}</h2>

      <p>{mensaje}</p>

      <button onClick={incrementar} disabled={count >= 10}>
        Incrementar
      </button>

      <button onClick={decrementar}>
        Decrementar
      </button>

      <button onClick={reiniciar}>
        Reiniciar
      </button>
    </div>
  );
}

export default MiContador;