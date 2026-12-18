__d(
  "MAIBAHtmlResponseEnabled",
  ["FBLogger", "cr:37568", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return n("cr:37568")() && r("gkx")("15672");
    }
    function s(t) {
      if (t == null || !n("cr:37568")()) return !1;
      if (e()) return !0;
      var o = t.trim(),
        a = /^(?:\s*<tool-call[^\/]*\/>)*<html[\s>]/i.test(o),
        i = /<\/html>$/i.test(o);
      return (
        ((a && !i) || (!a && i)) &&
          r("FBLogger")("maiba").warn(
            "MAIBAHtmlResponseEnabled: incomplete HTML snippet: " + o,
          ),
        a || i
      );
    }
    ((l.MAIBAHtmlResponseEnabled = e), (l.isMAIBAHtmlResponse = s));
  },
  98,
);
