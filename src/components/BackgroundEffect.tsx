import { useEffect, useRef } from 'react';

export function BackgroundEffect() {
  const svgRef = useRef<SVGSVGElement>(null);
  let w: number;
  let h: number;
  let diag: number;
  let time = 0;
  const init = Date.now();
  const count = 5;
  const radius = 100;

  function createCircle(cx: number, cy: number, r: number) {
    return ` M ${cx} ${cy}
      m ${-r}, 0
      a ${r},${r} 0 1,1 ${r * 2},0
      a ${r},${r} 0 1,1 ${-r * 2},0 `;
  }

  function draw() {
    if (!svgRef.current) return;

    const circles: [number, number, number][] = [];
    for (let i = 0; i < count; i++) {
      const ii = i / count + time / count * 2/3;
      const ang = ii * Math.PI * 2;
      const cos = Math.cos(ang) * 2;
      const sin = Math.sin(ang) * 2;
      const c = 1/Math.tan(ang / 2);
      const x = cos * radius;
      const y = sin * radius;
      circles.push([w/2 + x, h/2 + y + 30 * c, 30 * c]);
    }
    if (Math.floor(time * 2/3) % 2) {
      circles.push([w/2, h/2, diag/2]);
    }

    const path = svgRef.current.querySelector('path');
    if (path) {
      path.setAttribute("d", circles.map(c => createCircle(...c)).join(' '));
      const r = -time * 70;
      path.setAttribute('transform', `rotate(${r}, ${w/2}, ${h/2})`);
    }
  }

  function loop() {
    time = (Date.now() - init) / 1000;
    draw();
    requestAnimationFrame(loop);
  }

  function resize() {
    if (!svgRef.current) return;
    w = window.innerWidth;
    h = window.innerHeight;
    diag = Math.hypot(w, h);
    draw();
  }

  useEffect(() => {
    window.addEventListener('resize', resize);
    resize();
    loop();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="fixed inset-0 w-full h-full z-0"
      style={{
        fill: '#2A67C0',
        strokeWidth: 5,
        strokeDasharray: 20,
      }}
    >
      <path fillRule="evenodd" />
    </svg>
  );
}