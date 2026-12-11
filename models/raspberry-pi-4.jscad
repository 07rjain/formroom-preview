var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// cad/raspberry-pi-4.mjs
var raspberry_pi_4_exports = {};
__export(raspberry_pi_4_exports, {
  getParameterDefinitions: () => getParameterDefinitions,
  main: () => main
});
module.exports = __toCommonJS(raspberry_pi_4_exports);
var import_modeling = __toESM(require("@jscad/modeling"), 1);

// cad/pi-layout.js
var board = {
  size: [85, 56, 1.6],
  radius: 3,
  holeRadius: 1.375,
  holes: [[-39, -24.5], [-39, 24.5], [19, -24.5], [19, 24.5]],
  color: 1468998
};
var piParts = [
  { key: "gpio", name: "GPIO header", dimension: "height", aliases: /\b(?:gpio|header|pins)\b/, pivot: [-7, 23.2, 1.6], axes: [0, 0, 1] },
  { key: "usb", name: "USB ports", dimension: "height", aliases: /\busb(?:[- ]a)?\b(?![- ]c)/, pivot: [36, -9.5, 1.6], axes: [0, 0, 1] },
  { key: "ethernet", name: "Ethernet jack", dimension: "height", aliases: /\b(?:ethernet|rj[ -]?45)\b/, pivot: [35.8, 15.9, 1.6], axes: [0, 0, 1] },
  { key: "processor", name: "Processor", dimension: "size", aliases: /\b(?:processor|soc|cpu)\b/, pivot: [-4, 0, 1.6], axes: [1, 1, 0] }
];
var [gpio, usb, ethernet, processor] = piParts.map((_, index) => index + 1);
var silver = 12174020;
var dark = 2699061;
var gold = 14395991;
function buildPiComponents({ box, socket, ring }) {
  for (const [x, y] of board.holes) {
    ring([x, y, 1.61], 2.45, board.holeRadius, 0.09, gold);
  }
  for (const y of [-17, -2]) {
    socket({ center: [36, y, 9], size: [15, 13.4, 15], axis: "x", color: silver, part: usb });
    for (const z of [5.4, 12.6]) {
      box([37, y, z], [11, 11.6, 1.1], y === -17 ? 3704790 : dark, usb);
      for (let i = 0; i < 4; i++) box([41, y - 3.2 + i * 2.15, z + 0.66], [3.4, 0.48, 0.2], gold, usb);
    }
    box([36, y, 9], [14, 12.4, 0.6], silver, usb);
    box([38, y, 16.56], [6.8, 10.1, 0.13], 10398125, usb);
  }
  socket({ center: [35.8, 15.9, 8.3], size: [16, 16, 13.4], axis: "x", color: silver, part: ethernet });
  box([37, 15.9, 4.4], [11, 12.8, 2.5], dark, ethernet);
  for (let i = 0; i < 8; i++) box([40.8, 12.8 + i * 0.84, 5.9], [3.2, 0.32, 0.35], gold, ethernet);
  box([43.78, 10.6, 12.7], [0.2, 2.4, 1.2], 8627276, ethernet);
  box([43.78, 21.2, 12.7], [0.2, 2.4, 1.2], 15314243, ethernet);
  box([36.2, 15.9, 15.03], [10, 12, 0.14], 10003626, ethernet);
  for (const [x, w, h] of [[-27, 8.8, 3.3], [-12.9, 7.3, 3.6], [1.4, 7.3, 3.6]]) {
    socket({ center: [x, -24.8, 1.6 + h / 2], size: [w, 7.5, h], axis: "-y", color: silver });
    box([x, -25.4, 1.6 + h / 2], [w - 2, 5.6, 0.65], dark);
  }
  box([12.7, -23.3, 4.2], [6.9, 9.8, 5.2], dark);
  box([-7, 23.2, 2.8], [51, 5.1, 2.4], dark, gpio);
  for (let i = 0; i < 20; i++) {
    for (const y of [21.93, 24.47]) box([-31.13 + i * 2.54, y, 5.8], [0.65, 0.65, 4.2], gold, gpio);
  }
  box([-4, 0, 1.85], [15.4, 15.4, 0.5], dark, processor);
  box([-4, 0, 2.75], [14.2, 14.2, 2.3], 11253691, processor);
  box([-4, 0, 3.94], [12.5, 12.5, 0.14], 13029066, processor);
  for (let i = 0; i < 3; i++) box([-4, 2.05 - i * 1.4, 4.035], [6.8 - i * 0.95, 0.46, 0.05], 10398119, processor);
  box([-21, 4, 2.33], [12, 9, 1.46], dark);
  box([13.5, 5, 2.22], [8.6, 8.6, 1.24], dark);
  box([-25, 16, 2.18], [11, 6, 1.16], silver);
  box([-36, 0, 2.05], [4, 15, 0.9], 15194552);
  box([15, -12, 2.12], [13.5, 4, 1.04], 15194552);
  box([-28, 1, -0.75], [17, 13.5, 1.5], silver);
  for (let i = 0; i < 9; i++) {
    box([-15 + i * 2.1, -13.1, 1.97], [1.05, 2.5, 0.74], i % 2 ? dark : 12229746);
    box([-28.5 + i * 3.8, 14.7, 1.71], [1.2, 1.25, 0.22], 12827526);
  }
  for (const [x, y, count, step] of [[-25, -5, 7, 0.9], [10.1, 11, 6, 1.2], [-33.7, 10.1, 6, 1.1]]) {
    for (let i = 0; i < count; i++) {
      box([x + i * step, y, 1.63], [0.48, 0.87, 0.06], gold);
    }
  }
  for (const [x, y, width, height] of [
    [-34, -9, 8, 0.2],
    [-29.9, -6.9, 0.2, 4.3],
    [3.4, 15.1, 12.8, 0.2],
    [9.9, 13.35, 0.2, 3.7],
    [-11.2, 18.9, 22.4, 0.2],
    [-26, -18.4, 8, 0.2],
    [4.6, -16.8, 13.1, 0.2],
    [-16.2, 9.2, 8, 0.2]
  ]) box([x, y, 1.62], [width, height, 0.04], 7381626);
  for (const [x, y] of [[-33.8, -15], [-31.9, -15], [21, 7.8], [21, 9.4], [-21, 11.1], [-19.5, 11.1], [6, 7], [7.6, 7]]) {
    ring([x, y, 1.601], 0.47, 0.18, 0.045, gold);
  }
  for (const [x, y] of [[-32.5, -20.6], [-30.7, -20.6]]) {
    box([x, y, 1.78], [1.32, 1.7, 0.36], 15789534);
  }
  box([-32.5, -20.6, 2.02], [0.8, 1.1, 0.12], 13595469);
  box([-30.7, -20.6, 2.02], [0.8, 1.1, 0.12], 10273371);
}

// cad/raspberry-pi-4.mjs
var { booleans, colors, extrusions, primitives, transforms } = import_modeling.default;
var { subtract } = booleans;
var { colorize } = colors;
var { extrudeLinear } = extrusions;
var { circle, cuboid, roundedRectangle } = primitives;
var { scale, translate } = transforms;
function colorPart(hex, geometry) {
  return colorize([(hex >> 16) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255], geometry);
}
function getParameterDefinitions() {
  return piParts.map(({ key, name, dimension }) => ({
    name: key,
    caption: `${name} ${dimension} (%)`,
    type: "float",
    initial: 100,
    min: 65,
    max: 145,
    step: 5
  }));
}
function main(parameters = {}) {
  const [width, depth, thickness] = board.size;
  const profile = subtract(
    roundedRectangle({ size: [width, depth], roundRadius: board.radius, segments: 32 }),
    ...board.holes.map((center) => circle({ center, radius: board.holeRadius, segments: 16 }))
  );
  const parts = [colorPart(board.color, extrudeLinear({ height: thickness }, profile))];
  function add(color, geometry, partId) {
    const part = piParts[partId - 1];
    const input = Number(parameters[part?.key] ?? 100);
    const factor = Number.isFinite(input) ? Math.min(1.45, Math.max(0.65, input / 100)) : 1;
    if (part && factor !== 1) {
      const axes = part.axes.map((enabled) => enabled ? factor : 1);
      geometry = translate(part.pivot, scale(axes, translate(part.pivot.map((value) => -value), geometry)));
    }
    parts.push(colorPart(color, geometry));
  }
  buildPiComponents({
    box(center, size, color, part) {
      add(color, cuboid({ center, size }), part);
    },
    ring([x, y, z], radius, inner, height, color) {
      const annulus = subtract(circle({ radius, segments: 16 }), circle({ radius: inner, segments: 16 }));
      add(color, translate([x, y, z], extrudeLinear({ height }, annulus)));
    },
    socket({ center, size: [w, d, h], axis, color, part }) {
      const shell = cuboid({ center, size: [w, d, h] });
      const openingSize = axis === "x" ? [w + 1, d - 1.6, h - 1.3] : [w - 1.6, d + 1, h - 1.3];
      add(color, subtract(shell, cuboid({ center, size: openingSize })), part);
    }
  });
  return parts;
}
