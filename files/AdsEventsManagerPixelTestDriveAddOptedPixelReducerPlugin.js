__d(
  "AdsEventsManagerPixelTestDriveAddOptedPixelReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e, r;
          return {
            isBusinessOptedIn:
              t.isBusinessOptedIn ||
              ((e = n.isBusinessOptedIn) != null ? e : !1),
            optedInPixels: t.optedInPixels.concat(
              (r = n.pixelID) != null ? r : [],
            ),
          };
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
