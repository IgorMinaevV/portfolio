// Проекция узла-трилистника. Рисуем сечения от дальних к ближним.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const {sin, cos, PI, atan2, hypot} = Math;
const path = t => [
  500 + 143 * (sin(t) + 2 * sin(2*t)),
  466 + 124 * (cos(t) - 2 * cos(2*t)),
  -120 * sin(3*t)
];
const rings = Array.from({length: 260}, (_, i) => {
  const t = i * 2 * PI / 260;
  const [x,y,z] = path(t);
  const [a,b,c] = path(t + .001);
  return {x,y,z, tilt:atan2(b-y,a-x), ratio:Math.abs(c-z)/hypot(a-x,b-y,c-z)};
});
ctx.translate(500,420);
ctx.scale(.82,.82);
ctx.rotate(-.27);
ctx.translate(-500,-450);
ctx.lineWidth = 2.4;
for (const {x,y,z,tilt,ratio} of rings.sort((a,b)=>a.z-b.z)) {
  ctx.beginPath();
  ctx.ellipse(x,y,Math.max(3,ratio*103),103,tilt,0,2*PI);
  ctx.fillStyle = '#fff1e8';
  ctx.fill();
  ctx.strokeStyle = `hsl(15 100% ${47 + z/17}%)`;
  ctx.stroke();
}
