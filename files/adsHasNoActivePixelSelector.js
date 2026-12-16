__d(
  "adsHasNoActivePixelSelector",
  [
    "AdsPixelStatusEnum",
    "SignalsWebsiteOptimizableSourceStatus",
    "adsCreateSelector",
    "adsSignalSourceContainersSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("adsSignalSourceContainersSelector").createSignalContainersSelector(
            "website",
          ),
        ],
        function (t) {
          return t.hasValueWithoutError()
            ? t.getValueEnforcing().find(function (e) {
                return (
                  new (r("SignalsWebsiteOptimizableSourceStatus"))(
                    e.lastFiredTime,
                  ).getStatus() === r("AdsPixelStatusEnum").ACTIVE
                );
              }) == null
            : !1;
        },
        { name: i.id + ".adsHasNoActivePixelSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
