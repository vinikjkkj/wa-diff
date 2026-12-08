__d(
  "WAParseIqResponse",
  ["WAWap"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r = e.content;
      if (r && Array.isArray(r) && r[0]) {
        var a = r[0];
        if (a.tag === "error") {
          var i = a.attrs || {},
            l;
          n && (typeof n == "function" ? (l = n(e)) : (l = n.parseOrThrow(a)));
          var s = l,
            u = {
              success: !1,
              errorCode: parseInt(String(i.code), 10),
              errorText: o("WAWap").decodeAsString(i.text) || "",
              errorType: o("WAWap").decodeAsString(i.type) || "",
              errorBackoff: parseInt(String(i.backoff), 10),
              toString: function () {
                return "IqError " + u.errorCode + ": " + u.errorText;
              },
              customError: s,
            };
          return u;
        }
      }
      return typeof t == "function"
        ? { success: !0, result: t(e) }
        : { success: !0, result: t.parseOrThrow(e) };
    }
    l.parseIqResponse = e;
  },
  98,
);
