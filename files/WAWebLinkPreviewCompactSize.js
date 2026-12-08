__d(
  "WAWebLinkPreviewCompactSize",
  ["WAWebABProps", "WAWebDisplayType"],
  function (t, n, r, o, a, i, l) {
    var e = 300,
      s = 220;
    function u(e) {
      var t = e.displayType,
        n = e.hasHighQualityImage,
        r = e.imageHeight,
        a = e.imageWidth;
      if (t !== o("WAWebDisplayType").DISPLAY_TYPE.NEWSLETTER || !n)
        return null;
      var i = c(a, r);
      return i == null || !m() ? null : i;
    }
    function c(t, n) {
      if (t == null || n == null || n <= 0) return null;
      var r = t / n;
      if (!d(r) || r > 1) return null;
      var o = Math.max(Math.round(e * r), s);
      return { height: Math.min(Math.round(o / r), e), width: o };
    }
    function d(e) {
      return e != null && Number.isFinite(e) && e > 0;
    }
    function m() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_large_screen_link_preview_compact_size_enabled",
      );
    }
    ((l.getCompactLinkPreviewImageBoxForSurface = u),
      (l.getCompactLinkPreviewImageBox = c));
  },
  98,
);
