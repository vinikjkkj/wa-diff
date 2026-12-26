__d(
  "AdsInsightsSourceStackUtil",
  ["areEqual", "observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsSourceStackUtil.repr.sourceStacks",
        ),
        r("observeRuntimeType")(
          e
            .map(function (e) {
              return e.join(">");
            })
            .join(", "),
          "AdsInsightsSourceStackUtil.repr.return",
        )
      );
    }
    function u(e, t) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsSourceStackUtil.pushOnStacks.sourceStacks",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsSourceStackUtil.pushOnStacks.frameName",
        ),
        r("observeRuntimeType")(
          e.map(function (e) {
            return [].concat(e, [t]);
          }),
          "AdsInsightsSourceStackUtil.pushOnStacks.return",
        )
      );
    }
    function c(t, n) {
      (r("observeRuntimeType")(
        t,
        "AdsInsightsSourceStackUtil.unionWith.sourceStacks",
      ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsSourceStackUtil.unionWith.sourceStack",
        ),
        t.some(function (t) {
          return (e || (e = r("areEqual")))(t, n);
        }) || t.push(n));
    }
    ((l.repr = s), (l.pushOnStacks = u), (l.unionWith = c));
  },
  98,
);
