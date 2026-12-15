const times = [[58.415,3.400],[47.500,2.800],[192.955,4.805]];
const buttons = document.querySelectorAll('button');
buttons.forEach((button,i) => button.addEventListener('click', () => {
  const [py,cpp] = times[i];
  for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
  document.getElementById('ratio').textContent = (py/cpp).toFixed(2) + '×';
  document.getElementById('py').textContent = py.toFixed(3) + ' µs';
  document.getElementById('cpp').textContent = cpp.toFixed(3) + ' µs';
  document.getElementById('native').style.width = (100*cpp/py) + '%';
}));
fetch('coverage.json').then(r => r.json()).then(rows => {
  for (const [id,values] of Object.entries(rows)) {
    const grid = document.getElementById(id);
    for (const value of values) {
      const dot = document.createElement('i');
      if (value) dot.className = 'inside';
      grid.append(dot);
    }
  }
}).catch(() => document.querySelector('.key').hidden = true);
