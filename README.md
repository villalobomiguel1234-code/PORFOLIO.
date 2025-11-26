<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Generador de QR - GitHub Pages</title>

  <style>
    :root{ --bg:#f6f7fb; --card:#fff; --accent:#2b6ef6 }
    body{
      margin:0;
      font-family:system-ui,-apple-system,Segoe UI,Roboto,"Helvetica Neue",Arial;
      background:linear-gradient(180deg,#eef6ff 0%,var(--bg) 100%);
      min-height:100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      padding:24px;
      box-sizing:border-box;
    }
    .card{
      width:100%;
      max-width:720px;
      background:var(--card);
      border-radius:12px;
      box-shadow:0 8px 30px rgba(20,30,70,0.08);
      padding:20px;
    }
    h1{ margin:0 0 8px; font-size:1.4rem; color:#0f1724 }
    p { margin:0 0 16px; color:#334155; font-size:0.95rem }
    label{ display:block; font-size:0.85rem; color:#475569; margin-bottom:6px }
    .row{ display:flex; gap:8px; align-items:center; flex-wrap:wrap }
    input[type="text"]{
      flex:1;
      padding:10px 12px;
      border-radius:8px;
      border:1px solid #e6eefb;
      font-size:0.95rem;
      outline:none;
    }
    button{
      background:var(--accent);
      color:white;
      border:0;
      padding:10px 14px;
      border-radius:8px;
      cursor:pointer;
      font-weight:600;
    }
    button.secondary{
      background:#0ea5a4;
    }
    #qrcode{
      margin-top:18px;
      display:flex;
      align-items:center;
      justify-content:center;
      padding:14px;
      border-radius:8px;
      background:linear-gradient(180deg,#fff 0%,#fbfcff 100%);
      border:1px solid #eef5ff;
    }
    small { color:#64748b; display:block; margin-top:10px }
    .note { margin-top:12px; color:#7c8798; font-size:0.9rem }
  </style>
</head>
<body>
  <div class="card">
    <h1>Generador de QR para GitHub Pages</h1>
    <p>Pegá la URL pública de tu página de GitHub Pages y generá el QR. Por ejemplo: <code>https://usuario.github.io/REPO</code></p>

    <label for="url">URL (editar si hace falta)</label>
    <div class="row">
      <input id="url" type="text" value="https://villalobomiguel1234-code.github.io/PORFOLIO" />
      <button id="generar">Generar QR</button>
      <button id="descargar" style="display:none;">Descargar PNG</button>
    </div>

    <div id="qrcode" aria-live="polite" style="min-height:260px;">
      <!-- Aquí se renderiza el QR -->
    </div>

    <small>Si tu QR no abre la página: revisá que la URL sea exactamente la correcta (sin `./` extra al final).</small>
    <div class="note">Este generador usa una librería JavaScript simple y funciona directamente desde GitHub Pages.</div>
  </div>

  <!-- Librería QR (ligera) -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  <script>
    const input = document.getElementById('url');
    const generarBtn = document.getElementById('generar');
    const qrcodeContainer = document.getElementById('qrcode');
    const descargarBtn = document.getElementById('descargar');

    // Inicial: generar con la URL del input
    function crearQR(text) {
      // limpiar
      qrcodeContainer.innerHTML = '';
      // crear elemento donde qrcode.js dibuja
      const wrapper = document.createElement('div');
      qrcodeContainer.appendChild(wrapper);

      // generar (tamaño 250)
      new QRCode(wrapper, {
        text: text,
        width: 300,
        height: 300,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
      });

      // mostrar botón descargar si se genera correctamente
      // esperamos que qrcode.js haya creado un canvas o img
      setTimeout(()=> {
        const img = wrapper.querySelector('img');
        const canvas = wrapper.querySelector('canvas');
        if (img || canvas) {
          descargarBtn.style.display = 'inline-block';
          descargarBtn.dataset.generated = '1';
        } else {
          descargarBtn.style.display = 'none';
          descargarBtn.dataset.generated = '0';
        }
      }, 100);
    }

    // download function
    function descargarPNG() {
      const wrapper = qrcodeContainer.firstElementChild;
      if (!wrapper) return alert('No hay QR generado.');
      const img = wrapper.querySelector('img');
      const canvas = wrapper.querySelector('canvas');

      if (img) {
        // img tag -> convertir a canvas para descargar
        const temp = document.createElement('canvas');
        temp.width = img.naturalWidth;
        temp.height = img.naturalHeight;
        const ctx = temp.getContext('2d');
        // dibuja imagen en canvas
        const tmpImg = new Image();
        tmpImg.crossOrigin = 'anonymous';
        tmpImg.onload = () => {
          ctx.drawImage(tmpImg, 0, 0);
          const dataURL = temp.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = dataURL;
          a.download = 'qr.png';
          a.click();
        };
        tmpImg.src = img.src;
      } else if (canvas) {
        const dataURL = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = dataURL;
        a.download = 'qr.png';
        a.click();
      } else {
        alert('No se pudo generar la imagen para descargar.');
      }
    }

    // Eventos
    generarBtn.addEventListener('click', ()=> {
      const url = input.value.trim();
      if (!url) return alert('Ingresá una URL válida.');
      crearQR(url);
    });

    descargarBtn.addEventListener('click', descargarPNG);

    // Generar al cargar la página
    window.addEventListener('load', ()=> {
      crearQR(input.value.trim());
    });
  </script>
</body>
</html>
