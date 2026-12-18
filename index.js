<!DOCTYPE html>
<html lang="tl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Love Heart ❤️</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      background-color: #050505;
      overflow: hidden;
      font-family: 'Segoe UI', Arial, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }
    canvas {
      display: block;
    }
    .bottom-text {
      position: fixed;
      bottom: 25px;
      width: 100%;
      text-align: center;
      color: #ff4d6d;
      font-size: 16px;
      font-weight: bold;
      letter-spacing: 2px;
      text-shadow: 0 0 10px rgba(255, 77, 109, 0.8);
      pointer-events: none;
    }
  </style>
</head>
<body>

  <canvas id="canvas"></canvas>
  <div class="bottom-text">I LOVE YOU SO MUCH ❤️</div>

  <script>
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    let width, height;
    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const loveWords = [
      "I love you",
      "Love",
      "Mahal kita",
      "I love you ❤️",
      "My love",
      "Love you",
      "Forever",
      "Baby"
    ];

    const colors = [
      "#ff1e42",
      "#ff4d6d",
      "#ff758f",
      "#ff8fa3",
      "#c9184a",
      "#ffb3c1"
    ];

    const points = [];
    const layers = 14;

    for (let i = 0; i < layers; i++) {
      const t = (i / layers) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

      const ringCount = 6;
      for (let j = 0; j < ringCount; j++) {
        const ringAngle = (j / ringCount) * Math.PI * 2;
        const z = Math.sin(ringAngle) * 4.5;
        const xOffset = Math.cos(ringAngle) * 2.5;

        points.push({
          ox: x + xOffset,
          oy: y,
          oz: z,
          word: loveWords[(i + j) % loveWords.length],
          color: colors[(i + j) % colors.length]
        });
      }
    }

    let angle = 0;

    function drawHeart(centerX, centerY, scale, rotationOffset) {
      const currentAngle = angle + rotationOffset;
      const projected = [];

      points.forEach(p => {
        const rotX = p.ox * Math.cos(currentAngle) - p.oz * Math.sin(currentAngle);
        const rotZ = p.oz * Math.cos(currentAngle) + p.ox * Math.sin(currentAngle);

        const perspective = 32 / (32 + rotZ);
        const screenX = centerX + rotX * scale * perspective;
        const screenY = centerY + p.oy * scale * perspective;

        projected.push({
          x: screenX,
          y: screenY,
          z: rotZ,
          scale: perspective,
          word: p.word,
          color: p.color
        });
      });

      projected.sort((a, b) => b.z - a.z);

      projected.forEach(pt => {
        const fontSize = Math.max(8, Math.round((scale * 0.72) * pt.scale));
        ctx.font = `bold ${fontSize}px 'Segoe UI', sans-serif`;
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.max(0.25, Math.min(1, pt.scale));
        ctx.textAlign = "center";
        ctx.fillText(pt.word, pt.x, pt.y);
      });
      ctx.globalAlpha = 1;
    }

    function animate() {
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      angle += 0.015;

      if (width > height) {
        const scale = Math.min(width / 85, height / 42);
        drawHeart(width * 0.28, height * 0.48, scale, 0);
        drawHeart(width * 0.72, height * 0.48, scale, Math.PI / 2);
      } else {
        const scale = Math.min(width / 42, height / 85);
        drawHeart(width * 0.5, height * 0.27, scale, 0);
        drawHeart(width * 0.5, height * 0.70, scale, Math.PI / 2);
      }

      requestAnimationFrame(animate);
    }

    animate();
  </script>
</body>
</html>
