let windows = [];

function addWindow() {
  const raum = document.getElementById('raum').value;
  const aussen = document.getElementById('aussen').value;
  const innen = document.getElementById('innen').value;
  const stich_ai = document.getElementById('stich_ai').value;
  const stich_ia = document.getElementById('stich_ia').value;
  const aufkantung = document.getElementById('aufkantung').value;
  const fenstertyp = document.getElementById('fenstertyp').value;
  const foto = document.getElementById('foto').files[0];

  const windowData = {
    raum, aussen, innen, stich_ai, stich_ia, aufkantung, fenstertyp, fotoName: foto ? foto.name : "kein Foto"
  };

  windows.push(windowData);
  renderWindows();
}

function renderWindows() {
  const list = document.getElementById('windowList');
  list.innerHTML = '';
  windows.forEach((w, index) => {
    const li = document.createElement('li');
    li.textContent = `${index+1}. Raum: ${w.raum}, Außen: ${w.aussen}, Innen: ${w.innen}, Typ: ${w.fenstertyp}, Foto: ${w.fotoName}`;
    list.appendChild(li);
  });
}

function downloadPDF() {
  alert("PDF-Export kommt in v17.");
}
