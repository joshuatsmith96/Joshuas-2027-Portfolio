import { useEffect, useRef } from "react";

// x and y are the resting spot, as a percentage of the photo's square.
const SKILLS = [
  { title: "Front end", detail: "React, TypeScript", x: 8, y: 16 },
  { title: "Back end", detail: "Node.js, PostgreSQL", x: 10, y: 92 },
  { title: "Design", detail: "Figma, Adobe", x: 92, y: 86 },
  { title: "AI Development", detail: "OpenAI, Ollama (Qwen3 and Apertus)", x: 90, y: 10 },
];

// The settings to play with. Distances are in pixels.
const DRIFT = 12; // how far a card wanders by itself
const HOME_PULL = 5; // how strongly a card is drawn to its own spot
const GRAVITY = 16; // the photo's extra pull on a card that gets too far away
const DRAG = 2; // higher settles sooner, lower floats for longer
const CURSOR_REACH = 140; // how close the cursor has to be to move a card
const CURSOR_PUSH = 1500; // how hard the cursor pushes

// Where the photo's gravity acts, as a share of its square's width.
const TOO_FAR = 0.64;
const TOO_CLOSE = 0.42; // keeps the cards off your face

export function FloatingSkills() {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Every position below is measured from the center of the photo.
    const cards = Array.from(list.children, (element, i) => ({
      element: element as HTMLElement,
      phase: i * 1.7, // so the cards don't drift in step
      homeX: 0,
      homeY: 0,
      x: 0,
      y: 0,
      speedX: 0,
      speedY: 0,
    }));
    let size = 0;
    let cursor: { x: number; y: number } | null = null;

    function measure() {
      size = list!.offsetWidth;
      for (const card of cards) {
        const offsetX = card.x - card.homeX;
        const offsetY = card.y - card.homeY;
        card.homeX = card.element.offsetLeft - size / 2;
        card.homeY = card.element.offsetTop - size / 2;
        card.x = card.homeX + offsetX;
        card.y = card.homeY + offsetY;
      }
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const box = list!.getBoundingClientRect();
      cursor = {
        x: event.clientX - box.left - box.width / 2,
        y: event.clientY - box.top - box.height / 2,
      };
    }

    function clearCursor() {
      cursor = null;
    }

    function step(card: (typeof cards)[number], time: number, dt: number) {
      // 1. A gentle pull toward a spot that is itself slowly wandering.
      const targetX = card.homeX + Math.sin(time * 0.7 + card.phase) * DRIFT;
      const targetY = card.homeY + Math.cos(time * 0.53 + card.phase * 2) * DRIFT;
      let forceX = (targetX - card.x) * HOME_PULL;
      let forceY = (targetY - card.y) * HOME_PULL;

      // 2. The photo's gravity: pull back when too far, hold off when too close.
      const distance = Math.hypot(card.x, card.y) || 1;
      const tooFar = Math.max(0, distance - size * TOO_FAR);
      const tooClose = Math.max(0, size * TOO_CLOSE - distance);
      const gravity = (tooClose - tooFar) * GRAVITY;
      forceX += (card.x / distance) * gravity;
      forceY += (card.y / distance) * gravity;

      // 3. The cursor pushes nearby cards away, harder the closer it is.
      if (cursor) {
        const awayX = card.x - cursor.x;
        const awayY = card.y - cursor.y;
        const gap = Math.hypot(awayX, awayY) || 1;
        const push = Math.max(0, 1 - gap / CURSOR_REACH) * CURSOR_PUSH;
        forceX += (awayX / gap) * push;
        forceY += (awayY / gap) * push;
      }

      // Forces change the speed, drag slows it, and the speed moves the card.
      const slowdown = Math.exp(-DRAG * dt);
      card.speedX = (card.speedX + forceX * dt) * slowdown;
      card.speedY = (card.speedY + forceY * dt) * slowdown;
      card.x += card.speedX * dt;
      card.y += card.speedY * dt;

      const moveX = card.x - card.homeX;
      const moveY = card.y - card.homeY;
      card.element.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }

    let frame = 0;
    let last = performance.now();

    function tick(now: number) {
      // Capped, so coming back to a sleeping tab doesn't fling the cards.
      const dt = Math.min(Math.max(now - last, 0) / 1000, 1 / 30);
      last = now;
      for (const card of cards) step(card, now / 1000, dt);
      frame = requestAnimationFrame(tick);
    }

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(list);
    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", clearCursor);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", clearCursor);
      for (const card of cards) card.element.style.transform = "";
    };
  }, []);

  return (
    <ul ref={listRef} className="pointer-events-none absolute inset-0">
      {SKILLS.map((skill) => (
        <li
          key={skill.title}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#bccbe6] bg-white/90 px-4 py-2.5 whitespace-nowrap shadow-lg will-change-transform dark:border-[#34507a] dark:bg-[#10192a]/90"
          style={{
            left: `clamp(3.5rem, ${skill.x}%, 100% - 3.5rem)`,
            top: `${skill.y}%`,
          }}
        >
          <p className="font-bold sm:text-xl">{skill.title}</p>
          <p className="text-xs text-gray-600 sm:text-sm dark:text-gray-300">
            {skill.detail}
          </p>
        </li>
      ))}
    </ul>
  );
}
