"use strict";

// On the (q, p) plane this is a radius-dependent rotation with unit Jacobian.
function twistPoint(q, p, strength) {
  const angle = strength * (q * q + p * p);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [q * cos - p * sin, q * sin + p * cos];
}

function drawTwist(canvas, context, strength) {
  const { width, height } = canvas.getBoundingClientRect();
  if (width === 0 || height === 0) return;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, width * pixelRatio / 2, height * pixelRatio / 2);
  const unit = Math.min(width / 5.4, height / 4.45);
  const xExtent = width / (2 * unit);
  const yExtent = height / (2 * unit);
  context.scale(unit, -unit);
  context.lineJoin = "round";
  context.lineCap = "round";

  function strokeLine(x1, y1, x2, y2) {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
  }

  context.strokeStyle = "#2b483c";
  context.lineWidth = 0.65 / unit;
  for (let q = Math.ceil(-2 * xExtent) / 2; q <= xExtent; q += 0.5) {
    strokeLine(q, -yExtent, q, yExtent);
  }
  for (let p = Math.ceil(-2 * yExtent) / 2; p <= yExtent; p += 0.5) {
    strokeLine(-xExtent, p, xExtent, p);
  }
  context.strokeStyle = "#63806c";
  context.lineWidth = 0.9 / unit;
  strokeLine(-xExtent, 0, xExtent, 0);
  strokeLine(0, -yExtent, 0, yExtent);
  context.strokeStyle = "#acbcaa";
  context.setLineDash([3.5 / unit, 4 / unit]);
  context.beginPath();
  context.arc(1, 0, 1, 0, 2 * Math.PI);
  context.stroke();
  context.setLineDash([]);

  // The nested material circles foliate the source disk centered at (1, 0).
  function diskCurve(radius) {
    context.beginPath();
    const segments = 300;
    for (let i = 0; i < segments; i++) {
      const angle = (2 * Math.PI * i) / segments;
      const [q, p] = twistPoint(1 + radius * Math.cos(angle), radius * Math.sin(angle), strength);
      if (i === 0) context.moveTo(q, p);
      else context.lineTo(q, p);
    }
    context.closePath();
  }
  diskCurve(1);
  context.fillStyle = "rgba(167, 201, 119, 0.10)";
  context.fill();
  for (let i = 1; i < 28; i++) {
    diskCurve(i / 28);
    context.lineWidth = 0.85 / unit;
    context.strokeStyle = "rgba(216, 236, 158, " + (0.4 + 0.48 * i / 28) + ")";
    context.stroke();
  }
  diskCurve(1);
  context.strokeStyle = "#e9f59f";
  context.lineWidth = 1.55 / unit;
  context.stroke();
  const [q, p] = twistPoint(1, 0, strength);
  context.fillStyle = "#eff7b3";
  context.beginPath();
  context.arc(q, p, 2.5 / unit, 0, 2 * Math.PI);
  context.fill();

  // Draw text in screen coordinates to keep it upright and legible at every size.
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.fillStyle = "#c0d1bd";
  context.font = "italic 15px Georgia, serif";
  context.fillText("q", width - 13, height / 2 - 6);
  context.fillText("p", width / 2 + 7, 13);
}

function enableTwist() {
  const canvas = document.getElementById("twist-canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  const slider = document.getElementById("twist-strength");
  const value = document.getElementById("twist-value");
  let frame = 0;
  function queueDrawing() {
    value.value = Number(slider.value).toFixed(2);
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      drawTwist(canvas, context, Number(slider.value));
    });
  }
  canvas.hidden = false;
  document.getElementById("twist-still").hidden = true;
  document.getElementById("twist-controls").hidden = false;
  slider.addEventListener("input", queueDrawing);
  if ("ResizeObserver" in window) new ResizeObserver(queueDrawing).observe(canvas.parentElement);
  else window.addEventListener("resize", queueDrawing);
  queueDrawing();
}

function enableMixer() {
  const slider = document.getElementById("temperature");
  const value = document.getElementById("temperature-value");
  const bars = document.querySelectorAll("[data-bar]");
  const shares = document.querySelectorAll("[data-share]");
  const weights = [0.2, 0.5, 0.8];
  function updateMix() {
    const temperature = Number(slider.value);
    value.value = temperature.toFixed(2);
    const exponents = weights.map(weight => Math.exp((weight - Math.max(...weights)) / temperature));
    const sum = exponents.reduce((a, b) => a + b, 0);
    exponents.forEach((exponent, i) => {
      const percent = (100 * exponent / sum).toFixed(1) + "%";
      bars[i].style.width = percent;
      shares[i].textContent = percent;
    });
  }
  slider.addEventListener("input", updateMix);
  document.getElementById("mix-controls").hidden = false;
  updateMix();
}

enableTwist();
enableMixer();
