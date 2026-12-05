__d(
  "WAWebReceivedStickerLimits",
  ["WAWebMediaLoadErrors"],
  function (t, n, r, o, a, i, l) {
    var e = 1048576,
      s = 1e4,
      u = 1024,
      c = 2e3,
      d = 256 * 1024 * 1024,
      m = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, "sticker exceeds limits: " + t) || this),
            (n.name = "StickerExceedsLimitsError"),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WAWebMediaLoadErrors").MediaUnsupportedError);
    function p(e) {
      return Math.min(e, s);
    }
    ((l.STICKER_MAX_FILE_BYTES = e),
      (l.STICKER_MAX_ANIMATION_DURATION_MS = s),
      (l.STICKER_MAX_SIDE_PX = u),
      (l.STICKER_MAX_FRAMES = c),
      (l.STICKER_MAX_DECODED_FRAME_BYTES = d),
      (l.StickerExceedsLimitsError = m),
      (l.clampStickerAnimationDurationMs = p));
  },
  98,
);
