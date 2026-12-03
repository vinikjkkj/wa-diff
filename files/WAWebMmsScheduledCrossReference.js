__d(
  "WAWebMmsScheduledCrossReference",
  ["WAWebABProps", "err"],
  function (t, n, r, o, a, i, l) {
    var e =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
    function s(t) {
      return t != null && t.length === 36 && e.test(t);
    }
    function u(e) {
      if (s(e)) {
        if (!c(e)) throw r("err")("Scheduled media downloads are disabled");
        return "/scheduled/" + e;
      }
      if (!e.startsWith("/") && !/^https?:\/\//i.test(e))
        throw r("err")("Invalid media download locator");
      return e;
    }
    function c(e) {
      return (
        s(e) &&
        o("WAWebABProps").getABPropConfigValue(
          "media_cross_reference_download_enabled",
        )
      );
    }
    ((l.isScheduledCrossReference = s),
      (l.getMediaDownloadPath = u),
      (l.shouldDownloadThroughCrossReference = c));
  },
  98,
);
