__d(
  "Chromedome",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      if (document.domain == null) return null;
      var e = document.domain,
        t = /^intern\./.test(e);
      if (t) return null;
      var n = /(^|\.)facebook\.(com|sg)$/.test(e);
      if (n) return "facebook";
      var r = /(^|\.)instagram\.com$/.test(e);
      if (r) return "instagram";
      var o = /(^|\.)threads\.(com|net)$/.test(e);
      if (o) return "threads";
      var a = /(^|\.)messenger\.com$/.test(e);
      return a ? "messenger" : null;
    }
    function u(e) {
      return e === "instagram"
        ? s._(/*BTDS*/ "")
        : e === "threads"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function c(t) {
      if (top === window) {
        var n = e();
        if (n != null) {
          var r = s._(/*BTDS*/ ""),
            o = u(n),
            a = s._(/*BTDS*/ ""),
            i = "font-family:helvetica; font-size:20px; ";
          [
            [
              r,
              i +
                "font-size:50px; font-weight:bold; color:red; -webkit-text-stroke:1px black;",
            ],
            [o, i],
            [a, i],
            ["", ""],
          ].map(function (e) {
            window.setTimeout(
              console.log.bind(console, "\n%c" + e[0].toString(), e[1]),
            );
          });
        }
      }
    }
    l.start = c;
  },
  226,
);
