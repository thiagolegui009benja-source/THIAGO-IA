document.body.innerHTML = `
  <div style="
    background:black;
    color:white;
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    font-family:Arial;
  ">
    <div style="
      background:#111;
      padding:30px;
      border-radius:20px;
      width:300px;
      text-align:center;
    ">
      <h1>IA de Thiago</h1>
      <p>Hola, soy tu inteligencia artificial.</p>

      <input 
        id="mensaje"
        placeholder="Escribí algo..."
        style="
          width:100%;
          padding:10px;
          border-radius:10px;
          border:none;
          margin-top:10px;
        "
      />

      <button 
        onclick="responder()"
        style="
          margin-top:10px;
          padding:10px;
          width:100%;
          border:none;
          border-radius:10px;
          background:white;
          color:black;
          font-weight:bold;
        "
      >
        Enviar
      </button>

      <p id="respuesta" style="margin-top:15px;"></p>
    </div>
  </div>
`;

(window as any).responder = function () {
  const input = document.getElementById('mensaje') as HTMLInputElement;
  const respuesta = document.getElementById('respuesta');

  if (respuesta) {
    respuesta.innerHTML = 'La IA dice: ' + input.value;
  }
};
