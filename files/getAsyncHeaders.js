__d(
  "getAsyncHeaders",
  [
    "BDHeaderConfig",
    "BootloaderConfig",
    "LSD",
    "SUZ",
    "ZeroCategoryHeader",
    "isFacebookURI",
    "justknobx",
    "requireWeak",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = {},
        n = r("isFacebookURI")(e);
      n &&
        r("ZeroCategoryHeader").value &&
        (t[r("ZeroCategoryHeader").header] = r("ZeroCategoryHeader").value);
      var a = s(e);
      a != null && a !== "" && (t["X-FB-LSD"] = a);
      var i = u(e);
      if (
        (i != null && i !== "" && (t["X-ASBD-ID"] = i),
        !c(e) &&
          r("justknobx")._("7189") &&
          (t["X-FB-Entry-Nonce"] = r("BootloaderConfig").nonce),
        !c(e) && r("justknobx")._("9203"))
      ) {
        var l = o("SUZ").getHeader();
        l != null && (t["x-suz"] = l);
      }
      return (
        r("requireWeak")("MessengerPWAVersionForUserAgent", function (n) {
          var r = n();
          r != null && !c(e) && (t["x-fb-pwa"] = "" + r);
        }),
        t
      );
    }
    function s(e) {
      return c(e) ? null : r("LSD").token;
    }
    function u(e) {
      return c(e) ? null : o("BDHeaderConfig").ASBD_ID;
    }
    function c(e) {
      var t,
        n,
        r,
        o =
          (t =
            (n = d()) == null || (n = n.location) == null
              ? void 0
              : n.origin) != null
            ? t
            : (r = window) == null || (r = r.location) == null
              ? void 0
              : r.origin;
      return o == null
        ? !0
        : !e.toString().startsWith("/") && e.getOrigin() !== o;
    }
    function d() {
      return typeof document != "undefined" ? document : null;
    }
    l.default = e;
  },
  98,
);
