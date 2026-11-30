__d(
  "getAdsCTXViewerNameTokenRanges",
  ["AdsCTXViewerNameTokens", "escapeRegex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = o("AdsCTXViewerNameTokens")
        .ADS_CTX_VIEWER_NAME_TOKENS.map(function (e) {
          return r("escapeRegex")(e);
        })
        .join("|");
      return new RegExp("\\{\\{(" + e + ")\\}\\}", "g");
    }
    function s(t) {
      for (
        var n = e(),
          r = [],
          a = n.exec(t),
          i = function () {
            var e = a[1],
              i = o("AdsCTXViewerNameTokens").ADS_CTX_VIEWER_NAME_TOKENS.find(
                function (t) {
                  return t === e;
                },
              );
            (i != null &&
              r.push({ end: a.index + a[0].length, start: a.index, token: i }),
              (a = n.exec(t)));
          };
        a !== null;
      )
        i();
      return r;
    }
    l.default = s;
  },
  98,
);
