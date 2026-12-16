__d(
  "BizWebCometWhatsAppManagerAudienceSizeUtils",
  ["fbt", "NumberFormat", "intlNumUtils"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._(/*BTDS*/ ""),
      u = 1e3,
      c = s._(/*BTDS*/ "", [
        s._param(
          "audience size threshold",
          o("intlNumUtils").formatNumberWithThousandDelimiters(u, 0),
        ),
      ]);
    function d(e) {
      return e != null && e <= u;
    }
    function m(e, t) {
      return (
        isNaN(Number(e)) || Number(e) <= 0 || isNaN(Number(t)) || Number(t) <= 0
      );
    }
    var p = 1e9,
      _ = 1e6;
    function f(e) {
      if (e >= p) {
        var t = e / p;
        return [
          o("intlNumUtils").formatNumberWithThousandDelimiters(t, 1),
          "billion",
        ];
      } else if (e >= _) {
        var n = e / _;
        return [
          o("intlNumUtils").formatNumberWithThousandDelimiters(n, 1),
          "million",
        ];
      }
      return [o("NumberFormat").formatInteger(e), ""];
    }
    function g(e, t, n) {
      var r;
      return m(t, n)
        ? "NOT_AVAILABLE"
        : d((r = e != null ? e : n) != null ? r : t)
          ? "BELOW_THRESHOLD"
          : "RANGE";
    }
    function h(t, n, r) {
      var o = g(t, n, r);
      if (o === "NOT_AVAILABLE") return String(e);
      if (o === "BELOW_THRESHOLD") return String(c);
      var a = f(Number(n)),
        i = a[0],
        l = a[1],
        s = f(Number(r)),
        u = s[0],
        d = s[1];
      if (l === d && l !== "") return i + " - " + u + " " + d;
      var m = l !== "" ? i + " " + l : i,
        p = d !== "" ? u + " " + d : u;
      return m + " - " + p;
    }
    ((l.getAudienceSizeLabelKind = g), (l.getFormattedAudienceSizeRange = h));
  },
  226,
);
