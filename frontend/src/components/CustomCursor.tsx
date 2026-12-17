import { useEffect, useRef, useState } from "react";

const LERP = 0.18;

// The cursor's normal accent (emerald-600). It switches to black or white on backgrounds where it would blend in.
const ACCENT: RGB = [5, 150, 105];
const MIN_CONTRAST = 3;

type RGB = [number, number, number];

let colorCtx: CanvasRenderingContext2D | null = null;

// Converts any CSS colour (rgb, oklch, …) to RGBA by painting it onto a 1×1 canvas.
function toRgba(color: string): [number, number, number, number] | null {
  colorCtx ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!colorCtx) return null;
  colorCtx.clearRect(0, 0, 1, 1);
  colorCtx.fillStyle = "#000";
  colorCtx.fillStyle = color;
  colorCtx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = colorCtx.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
}

// The first mostly-opaque background colour at or above `el`.
function backgroundBehind(el: Element | null): RGB {
  for (let node = el; node; node = node.parentElement) {
    const rgba = toRgba(getComputedStyle(node).backgroundColor);
    if (rgba && rgba[3] >= 0.5) return [rgba[0], rgba[1], rgba[2]];
  }
  return [255, 255, 255];
}

function luminance([r, g, b]: RGB): number {
  const [lr, lg, lb] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

function contrast(a: RGB, b: RGB): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// null keeps the accent; otherwise black, or white only where black would be hard to see.
// Preferring black keeps the cursor black on every green (emerald) button, hover shades included.
function cursorColorFor(el: Element | null): string | null {
  const bg = backgroundBehind(el);
  if (contrast(ACCENT, bg) >= MIN_CONTRAST) return null;
  return contrast([0, 0, 0], bg) >= MIN_CONTRAST ? "#000000" : "#ffffff";
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const frame = useRef<number | null>(null);
  const visibleRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [textMode, setTextMode] = useState(false);
  const [disabledMode, setDisabledMode] = useState(false);
  const [contrastColor, setContrastColor] = useState<string | null>(null);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    document.documentElement.classList.add("custom-cursor-active");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCursorMode = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y);
      const isText = Boolean(
        el?.closest(
          "textarea, [contenteditable='true'], input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio']):not([type='file']):not([type='image']):not([type='hidden'])"
        )
      );
      const isDisabled = Boolean(
        el?.closest(
          "button:disabled, input:disabled, select:disabled, textarea:disabled, fieldset:disabled button, fieldset:disabled input, fieldset:disabled select, fieldset:disabled textarea, [aria-disabled='true']"
        )
      );
      const isInteractive = Boolean(
        !isText &&
          !isDisabled &&
          el?.closest("a, button, [role='button'], select, label, [data-cursor='pointer']")
      );
      setTextMode(isText);
      setDisabledMode(isDisabled);
      setInteractive(isInteractive);
      setContrastColor(isText || isInteractive ? cursorColorFor(el) : null);
    };

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!visibleRef.current) {
        // Jump straight to the pointer on first appearance instead of gliding in from the corner.
        position.current = { ...target.current };
      }
      visibleRef.current = true;
      setVisible(true);
      updateCursorMode(e.clientX, e.clientY);
      startAnimation();
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onViewportChange = () => {
      if (!visibleRef.current) return;
      updateCursorMode(target.current.x, target.current.y);
    };

    // Runs only while the cursor is catching up to the pointer, then stops until the next move.
    const animate = () => {
      const dx = target.current.x - position.current.x;
      const dy = target.current.y - position.current.y;
      const settled = reducedMotion.matches || Math.abs(dx) + Math.abs(dy) < 0.1;

      if (settled) {
        position.current = { ...target.current };
      } else {
        position.current.x += dx * LERP;
        position.current.y += dy * LERP;
      }

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${position.current.x}px, ${position.current.y}px, 0)`;
      }

      frame.current = settled ? null : requestAnimationFrame(animate);
    };

    function startAnimation() {
      if (frame.current === null) frame.current = requestAnimationFrame(animate);
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onViewportChange, { passive: true });
    window.addEventListener("resize", onViewportChange);
    // Hover backgrounds fade in, so check the colour again once a transition finishes.
    document.addEventListener("transitionend", onViewportChange);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
      document.removeEventListener("transitionend", onViewportChange);
      document.removeEventListener("mouseleave", onLeave);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden
      style={contrastColor ? ({ "--cursor-accent": contrastColor } as React.CSSProperties) : undefined}
      className={`custom-cursor ${visible ? "custom-cursor--visible" : ""} ${interactive ? "custom-cursor--interactive" : ""} ${textMode ? "custom-cursor--text" : ""} ${disabledMode ? "custom-cursor--disabled" : ""}`}
    >
      <svg
        className="custom-cursor__pointer"
        width="14"
        height="18"
        viewBox="0 0 12 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1 1L1 13.5L4.2 10.3L6.5 15.5L8.5 14.5L6.2 9.3L10.5 9.3L1 1Z"
          fill="currentColor"
          stroke="white"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="custom-cursor__pointer-hand"
        width="16"
        height="18"
        viewBox="-32 0 512 512"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M448 240v96c0 3.084-.356 6.159-1.063 9.162l-32 136C410.686 499.23 394.562 512 376 512H168a40.004 40.004 0 0 1-32.35-16.473l-127.997-176c-12.993-17.866-9.043-42.883 8.822-55.876 17.867-12.994 42.884-9.043 55.877 8.823L104 315.992V40c0-22.091 17.908-40 40-40s40 17.909 40 40v200h8v-40c0-22.091 17.908-40 40-40s40 17.909 40 40v40h8v-24c0-22.091 17.908-40 40-40s40 17.909 40 40v24h8c0-22.091 17.908-40 40-40s40 17.909 40 40zm-256 80h-8v96h8v-96zm88 0h-8v96h8v-96zm88 0h-8v96h8v-96z" />
      </svg>
      <svg
        className="custom-cursor__text"
        width="12"
        height="20"
        viewBox="0 0 12 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path
          d="M5 3h2v14H5V3ZM2 3h8v2H2V3ZM2 15h8v2H2v-2Z"
          fill="currentColor"
          stroke="white"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="custom-cursor__disabled"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <circle cx="12" cy="12" r="9" fill="white" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7.5 7.5L16.5 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {/* <p className="custom-cursor__label">Omkar</p> */}
    </div>
  );
}
