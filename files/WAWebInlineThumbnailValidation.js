__d(
  "WAWebInlineThumbnailValidation",
  ["WABase64UrlSafe", "WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    var e = 524288,
      s = [255, 216, 255],
      u = 192,
      c = 254,
      d = [137, 80, 78, 71, 13, 10, 26, 10],
      m = new ArrayBuffer(1);
    function p(t) {
      return t == null ||
        t.byteLength === 0 ||
        (g(new Uint8Array(t)) && t.byteLength <= e)
        ? t
        : o("WAWebABProps").getABPropConfigValue(
              "kaleidoscope_thumbnail_validation",
            )
          ? null
          : t;
    }
    function _(e) {
      return p(f(e)) != null ? e : null;
    }
    function f(e) {
      try {
        return o("WABase64UrlSafe").getBytesFromBase64(e).buffer;
      } catch (e) {
        return m;
      }
    }
    function g(e) {
      return (
        (h(e, s) &&
          e.length > s.length &&
          e[s.length] >= u &&
          e[s.length] <= c) ||
        h(e, d)
      );
    }
    function h(e, t) {
      return (
        e.length >= t.length &&
        t.every(function (t, n) {
          return e[n] === t;
        })
      );
    }
    ((l.MAX_INLINE_THUMBNAIL_BYTES = e),
      (l.screenInlineThumbnail = p),
      (l.screenBase64InlineThumbnail = _));
  },
  98,
);
