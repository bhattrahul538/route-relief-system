const graph = require('./graph');

function dijkstra(start, end) {
  const distances = {};
  const visited = new Set();
  const previous = {};

  for (let node in graph) {
    distances[node] = Infinity;
    previous[node] = null;
  }

  distances[start] = 0;

  while (visited.size < Object.keys(graph).length) {
    let current = null;

    for (let node in distances) {
      if (!visited.has(node)) {
        if (current === null || distances[node] < distances[current]) {
          current = node;
        }
      }
    }

    if (current === end) break;

    visited.add(current);

    for (let neighbor in graph[current]) {
      const newDistance = distances[current] + graph[current][neighbor];

      if (newDistance < distances[neighbor]) {
        distances[neighbor] = newDistance;
        previous[neighbor] = current;
      }
    }
  }

  const path = [];
  let currentNode = end;

  while (currentNode) {
    path.unshift(currentNode);
    currentNode = previous[currentNode];
  }

  return {
    shortestDistance: distances[end],
    shortestPath: path
  };
}

module.exports = dijkstra;