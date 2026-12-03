__d(
  "MIMediaUrl",
  ["CurrentEnvironment", "WABase64", "WAHttpUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "/messenger_eb",
      s = new Set([
        "https://www.facebook.com",
        "https://web.facebook.com",
        "https://www.messenger.com",
      ]),
      u = 50 * 1024 * 1024;
    function c(e) {
      return e >= u ? { use_oil_handle: "1" } : {};
    }
    function d() {
      return s.has(self.location.origin);
    }
    function m(e) {
      if (!e && d()) return [self.location.origin, "/uploads"];
      var t = r("CurrentEnvironment").messengerdotcom
        ? "https://rupload.messenger.com"
        : "https://rupload.facebook.com";
      return [t, ""];
    }
    function p(t, n, r, a, i) {
      var l = o("WABase64").encodeB64UrlSafe(n),
        s = o("WABase64").encodeB64UrlSafe(t),
        u = { direct_ip: 0, token: s };
      (a === !0 && (u.resume = 1), r != null && r > 0 && (u.bytestart = r));
      var c = m(i === !0),
        d = c[0],
        p = c[1];
      return o("WAHttpUtils").buildUrl(d, "" + p + e + "/" + l, u);
    }
    ((l.MI_UPLOAD_OIL_HANDLE_MIN_BYTES = u),
      (l.getMIUploadFlowHeaders = c),
      (l.isMIUploadSameOrigin = d),
      (l.buildMIUploadUrl = p));
  },
  98,
);
