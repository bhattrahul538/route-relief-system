async function findRoute() {
  const start = document.getElementById('start').value;
  const end = document.getElementById('end').value;

  const response = await fetch(
    `http://localhost:5000/route?start=${start}&end=${end}`
  );

  const data = await response.json();

  document.getElementById('result').innerHTML = `
    <h3>Best Route</h3>
    <p><strong>Path:</strong> ${data.shortestPath.join(' → ')}</p>
    <p><strong>Total Distance:</strong> ${data.shortestDistance} km</p>
  `;
}