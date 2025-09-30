import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/use-theme";

export default function StarfieldBackground() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const stars: { x: number; y: number; radius: number; opacity: number; speed: number }[] = [];
    const starCount = 150;

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        opacity: Math.random(),
        speed: Math.random() * 0.5 + 0.2,
      });
    }

    let animationFrameId: number;
    const trail: { x: number; y: number; life: number }[] = [];
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      for (let i = 0; i < 4; i++) trail.push({ x, y, life: 1 });
    };
    window.addEventListener("mousemove", onMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        star.opacity += star.speed * 0.01;
        if (star.opacity > 1) star.opacity = 0;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        const starColor = theme === "dark" ? "147, 197, 253" : "30, 64, 175"; // blue-300 vs blue-800
        ctx.fillStyle = `rgba(${starColor}, ${star.opacity})`;
        ctx.fill();
      });

      // cursor trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        ctx.beginPath();
        ctx.arc(t.x, t.y, 2.5 * t.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.5 * t.life})`;
        ctx.fill();
        t.life -= 0.02;
        if (t.life <= 0) trail.splice(i, 1);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" aria-hidden="true" />
    </>
  );
}
