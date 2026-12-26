__d(
  "adsRTAPublisherStandardBrandSafetyBootloadedSelector",
  ["AdsSelectorBootloadedStore", "JSResource", "adsCreateStoreSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
        return !1;
      },
      s = r("AdsSelectorBootloadedStore").create(
        r("JSResource")("adsRTAPublisherStandardBrandSafetySelector").__setRef(
          "adsRTAPublisherStandardBrandSafetyBootloadedSelector",
        ),
      ),
      u = r("adsCreateStoreSelector")(
        [s],
        function () {
          return function (t) {
            return s.onLoadedSelector(e, void 0)(t);
          };
        },
        {
          name: i.id + ".adsRTAPublisherStandardBrandSafetyBootloadedSelector",
        },
      ),
      c = u;
    l.default = c;
  },
  98,
);
