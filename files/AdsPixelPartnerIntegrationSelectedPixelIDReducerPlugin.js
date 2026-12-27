__d(
  "AdsPixelPartnerIntegrationSelectedPixelIDReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = n.pixelID;
          if (e != null && e != "") {
            var r = babelHelpers.extends({}, t);
            return (r.pixels.get(e), r);
          }
          return t;
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
