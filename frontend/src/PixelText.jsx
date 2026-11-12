import { useEffect, useRef } from "react";

function PixelText({
  text,
  font = "Arial",
  fontSize = 80,
  fontWeight = 400,
  pixelSize = 2,
  color = "#ffffff",
  threshold = 100,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function draw() {
      const fontStyle = `${fontWeight} ${fontSize}px "${font}"`;

      await document.fonts.load(fontStyle, text);

      if (cancelled) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const scale = Math.max(1, Math.round(pixelSize));

      ctx.font = fontStyle;
      ctx.direction = "rtl";

      const metrics = ctx.measureText(text);
      const padding = fontSize * 0.5;
      const width = Math.ceil(metrics.width + padding * 2);
      const height = Math.ceil(fontSize * 2);

      canvas.width = Math.ceil(width / scale);
      canvas.height = Math.ceil(height / scale);

      canvas.style.width = `${canvas.width * scale}px`;
      canvas.style.height = `${canvas.height * scale}px`;

      ctx.scale(1 / scale, 1 / scale);
      ctx.font = fontStyle;
      ctx.direction = "rtl";
      ctx.textAlign = "right";
      ctx.fillStyle = color;

      ctx.fillText(text, width - padding, fontSize * 1.25);

      const image = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
      );

      for (let i = 3; i < image.data.length; i += 4) {
        image.data[i] = image.data[i] >= threshold ? 255 : 0;
      }

      ctx.putImageData(image, 0, 0);
    }

    draw().catch(console.error);

    return () => {
      cancelled = true;
    };
  }, [text, font, fontSize, fontWeight, pixelSize, color, threshold]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={text}
      style={{
        display: "block",
        imageRendering: "pixelated",
        flexShrink: 0,
      }}
    />
  );
}

export default PixelText;