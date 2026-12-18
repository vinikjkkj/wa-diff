__d(
  "WAWebInlineThumbnailValidation",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    var e = 524288,
      s = [255, 216, 255],
      u = 192,
      c = 254,
      d = [137, 80, 78, 71, 13, 10, 26, 10];
    function m(t) {
      return t == null ||
        t.byteLength === 0 ||
        (p(new Uint8Array(t)) && t.byteLength <= e)
        ? t
        : o("WAWebABProps").getABPropConfigValue(
              "kaleidoscope_thumbnail_validation",
            )
          ? null
          : t;
    }
    function p(e) {
      return (
        (_(e, s) &&
          e.length > s.length &&
          e[s.length] >= u &&
          e[s.length] <= c) ||
        _(e, d)
      );
    }
    function _(e, t) {
      return (
        e.length >= t.length &&
        t.every(function (t, n) {
          return e[n] === t;
        })
      );
    }
    ((l.MAX_INLINE_THUMBNAIL_BYTES = e), (l.screenInlineThumbnail = m));
  },
  98,
);
