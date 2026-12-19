__d(
  "WAWebVoipSelfPreviewPositionUtils",
  ["WAWebVoIPSelfPreviewConsts"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e
        ? o("WAWebVoIPSelfPreviewConsts").SELF_PREVIEW_POPOUT_INSETS
        : o("WAWebVoIPSelfPreviewConsts").SELF_PREVIEW_INLINE_INSETS;
    }
    var s = 56;
    function u(t) {
      var n = t.height,
        r = t.isPopout,
        o = t.showEffectsButton,
        a = t.stageHeight,
        i = t.width,
        l = e(r);
      if (!o) return { height: n, top: l.top, width: i };
      var u = s,
        d = Math.max(1, Math.floor(a - u - l.bottom));
      return a <= 0 || d >= n
        ? { height: n, top: u, width: i }
        : { height: d, top: u, width: c(Math.round((i * d) / n), d) };
    }
    function c(e, t) {
      var n = t >= 76 && t > e;
      return Math.max(e, n ? 68 : 104);
    }
    function d(e) {
      return e === "top-left"
        ? "left top"
        : e === "top-right"
          ? "right top"
          : e === "bottom-left"
            ? "left bottom"
            : e === "bottom-right"
              ? "right bottom"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function m(e, t) {
      return {
        scaleX: t.width > 0 ? e.width / t.width : 1,
        scaleY: t.height > 0 ? e.height / t.height : 1,
      };
    }
    function p(t, n, r) {
      if (r == null || !r.enabled) return n < t / 2 ? "top" : "bottom";
      var o = t - e(r.isPopout).bottom;
      return o <= s
        ? r.corner.startsWith("top")
          ? "top"
          : "bottom"
        : n < (s + o) / 2
          ? "top"
          : "bottom";
    }
    function _(e) {
      var t = e.containerHeight,
        n = e.containerWidth,
        r = e.effectsDock,
        o = e.previewHeight,
        a = e.previewWidth,
        i = e.x,
        l = e.y,
        s = i + a / 2 < n / 2,
        u = p(t - o, l, r);
      return u === "top"
        ? s
          ? "top-left"
          : "top-right"
        : s
          ? "bottom-left"
          : "bottom-right";
    }
    function f(e) {
      var t = e.containerHeight,
        n = e.containerWidth,
        r = e.corner,
        o = e.insets,
        a = e.previewHeight,
        i = e.previewWidth,
        l = n - i - o.right,
        s = t - a - o.bottom,
        u = Math.max(0, Math.min(o.top, t - a));
      return r === "top-left"
        ? { x: o.left, y: u }
        : r === "top-right"
          ? { x: l, y: u }
          : r === "bottom-left"
            ? { x: o.left, y: s }
            : r === "bottom-right"
              ? { x: l, y: s }
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      r,
                  );
                })();
    }
    ((l.getSelfPreviewInsets = e),
      (l.getSelfPreviewLayout = u),
      (l.getTransformOriginForCorner = d),
      (l.getSelfPreviewSizeFlipInversion = m),
      (l.getCornerFromPosition = _),
      (l.getPositionFromCorner = f));
  },
  98,
);
