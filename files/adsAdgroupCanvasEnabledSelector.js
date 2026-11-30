__d(
  "adsAdgroupCanvasEnabledSelector",
  [
    "AdsCanvasAdUtils",
    "adsCreateSelector",
    "adsUEditorAdObjectsForSelectedAdgroupsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsUEditorAdObjectsForSelectedAdgroupsSelector")],
        function (t) {
          var e = t[0];
          return e == null
            ? !1
            : o("AdsCanvasAdUtils").isCanvasDestinationEnabled(e.adgroup);
        },
        { name: i.id + ".adsAdgroupCanvasEnabledSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
