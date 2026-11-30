__d(
  "AdsEventsManagerTypeCastUtils",
  ["HTML"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      return (n = Object.values(t).find(function (t) {
        return e === t;
      })) != null
        ? n
        : null;
    }
    function s(e) {
      if (e == null) return null;
      if (typeof e == "object" && e != null) {
        var t = e;
        if ("markup" in t) {
          var n = t.markup,
            o = r("HTML").replaceJSONWrapper(n);
          if (o instanceof r("HTML")) return o;
        }
      }
      return null;
    }
    function u(e) {
      return { __html: e };
    }
    function c(e) {
      if (e != null && typeof e == "object" && "x__html" in e) {
        var t = e.x__html;
        return typeof t == "string" ? u(t) : null;
      }
      var n = s(e);
      return n == null ? null : u(n.getContent());
    }
    ((l.tryCastToEnum = e),
      (l.tryCastToHTML = s),
      (l.tryCastToServerHtmlBlob = c));
  },
  98,
);
