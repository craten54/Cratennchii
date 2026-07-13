import "@testing-library/jest-dom";

// jsdom does not implement scrollIntoView, which several components call.
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = jest.fn();
}

// jsdom does not implement the canvas 2d context. The canvas components handle
// a null context gracefully; returning null here keeps test output clean.
// Tests that exercise the drawing logic override this with their own stub.
HTMLCanvasElement.prototype.getContext = jest.fn(
  () => null
) as unknown as HTMLCanvasElement["getContext"];
