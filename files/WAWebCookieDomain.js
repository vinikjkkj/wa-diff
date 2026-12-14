__d(
  "WAWebCookieDomain",
  ["gkx"],
  function (t, n, r, o, a, i, l) {
    var e = ".web.whatsapp.com";
    (r("gkx")("26258") || (e = ".dev-web.whatsapp.com"),
      self.location.hostname === "web-fallback.whatsapp.com" &&
        (e = ".web-fallback.whatsapp.com"));
    var s = e;
    l.COOKIE_DOMAIN = s;
  },
  98,
);
