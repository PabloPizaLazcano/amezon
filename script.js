const darkModeBtn = document.getElementById('darkModeBtn');
darkModeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

function mostrarDetalle(nombre, precio, imagenURL) {
  document.getElementById('productName').textContent = nombre;
  document.getElementById('productPrice').textContent = 'Precio: ' + precio;
  document.getElementById('productImage').src = imagenURL;
  document.getElementById('productDetail').style.display = 'block';
}