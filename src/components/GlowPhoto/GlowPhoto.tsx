import { useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./GlowPhoto.module.css";

type GlowPhotoProps = {
  src: string;
  alt: string;
  /** Optional extras placed over the photo, such as the skill cards. */
  children?: ReactNode;
};

export function GlowPhoto({ src, alt, children }: GlowPhotoProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  // x and y run from -1 to 1. The CSS turns them into a small, slow shift.
  function pushGlow(x: number, y: number) {
    frameRef.current?.style.setProperty("--push-x", String(x));
    frameRef.current?.style.setProperty("--push-y", String(y));
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;

    const box = event.currentTarget.getBoundingClientRect();
    const radius = box.width / 2;
    const fromCenterX = (event.clientX - box.left - radius) / radius;
    const fromCenterY = (event.clientY - box.top - radius) / radius;

    // The cursor can be slightly outside the frame, so cap the distance at 1.
    const distance = Math.max(1, Math.hypot(fromCenterX, fromCenterY));

    // The minus signs send the glow the opposite way from the cursor.
    pushGlow(-fromCenterX / distance, -fromCenterY / distance);
  }

  return (
    <div
      ref={frameRef}
      className={styles.frame}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => pushGlow(0, 0)}
    >
      <div className={styles.ring}>
        <img className={styles.photo} src={src} alt={alt} width={800} height={800} />
      </div>
      {children}
    </div>
  );
}
