/**
 * Scales a canvas to the device pixel ratio so drawings stay crisp on
 * high-density displays. Optionally pins the CSS size to the logical
 * dimensions.
 */
export const scaleCanvasToDpr = (
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  options?: { setStyleSize?: boolean },
): void => {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  if (options?.setStyleSize) {
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
  }
  ctx.scale(dpr, dpr);
};
