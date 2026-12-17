__d(
  "WAWebVoipVideoEffectsWorkerMessageTypes",
  [
    "WAWebVoipBackgroundBlurLevel",
    "WAWebVoipBackgroundBlurStrength",
    "WAWebVoipBackgroundSegmentationSize",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e == null || typeof e != "object"
        ? null
        : e.type === "init"
          ? u(e.assets, e.maxShortSide)
          : e.type === "processFrame"
            ? c(e.id, e.frame)
            : e.type === "setEffect"
              ? d(e.effect)
              : e.type === "setImageBlur"
                ? m(e.strength)
                : e.type === "setModelSize"
                  ? p(e.shortSide)
                  : null;
    }
    function s(e) {
      if (!(e == null || typeof e != "object")) {
        e.frame instanceof VideoFrame && e.frame.close();
        var t = e.effect;
        if (t != null && typeof t == "object" && Array.isArray(t.tiles))
          for (var n of t.tiles) n instanceof ImageBitmap && n.close();
      }
    }
    function u(e, t) {
      return e != null &&
        typeof e == "object" &&
        typeof e.modelUrl == "string" &&
        typeof e.wasmBinaryUrl == "string" &&
        typeof e.wasmLoaderUrl == "string"
        ? {
            type: "init",
            assets: {
              modelUrl: e.modelUrl,
              wasmBinaryUrl: e.wasmBinaryUrl,
              wasmLoaderUrl: e.wasmLoaderUrl,
            },
            maxShortSide:
              typeof t == "number" &&
              o("WAWebVoipBackgroundSegmentationSize").isValidSegmentationSize(
                t,
              )
                ? t
                : void 0,
          }
        : null;
    }
    function c(e, t) {
      return typeof e == "number" && t instanceof VideoFrame
        ? { type: "processFrame", id: e, frame: t }
        : null;
    }
    function d(e) {
      var t = _(e);
      return t != null ? { type: "setEffect", effect: t } : null;
    }
    function m(e) {
      var t = o("WAWebVoipBackgroundBlurStrength").parseBlurStrength(e);
      return t != null ? { type: "setImageBlur", strength: t } : null;
    }
    function p(e) {
      return typeof e == "number" &&
        o("WAWebVoipBackgroundSegmentationSize").isValidSegmentationSize(e)
        ? { type: "setModelSize", shortSide: e }
        : null;
    }
    function _(e) {
      return e == null || typeof e != "object"
        ? null
        : e.kind === "blur"
          ? h(e.level, e.strength)
          : e.kind === "image"
            ? f(e.blur, e.columns, e.rows, e.tiles, e.pickSequence)
            : null;
    }
    function f(e, t, n, r, a) {
      var i,
        l = y(t),
        s = y(n);
      if (l == null || s == null || !Array.isArray(r) || r.length !== l * s)
        return null;
      var u = [];
      for (var c of r) {
        if (!(c instanceof ImageBitmap)) return null;
        u.push(c);
      }
      return {
        blur:
          (i = o("WAWebVoipBackgroundBlurStrength").parseBlurStrength(e)) !=
          null
            ? i
            : 0,
        columns: l,
        kind: "image",
        rows: s,
        pickSequence: g(a),
        tiles: u,
      };
    }
    function g(e) {
      return typeof e == "number" && Number.isSafeInteger(e) ? e : void 0;
    }
    function h(e, t) {
      var n,
        r = o("WAWebVoipBackgroundBlurLevel").parseBackgroundBlurLevel(e);
      return r == null
        ? null
        : {
            kind: "blur",
            level: r,
            strength:
              (n = o("WAWebVoipBackgroundBlurStrength").parseBlurStrength(t)) !=
              null
                ? n
                : o("WAWebVoipBackgroundBlurStrength").getBlurLevelStrength(r),
          };
    }
    function y(e) {
      return typeof e == "number" && Number.isInteger(e) && e > 0 ? e : null;
    }
    ((l.parseMainToWorkerMessage = e), (l.closeDroppedMessage = s));
  },
  98,
);
