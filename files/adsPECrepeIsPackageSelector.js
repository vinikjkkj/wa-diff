__d(
  "adsPECrepeIsPackageSelector",
  [
    "adsCreateSelector",
    "adsMgmtCurrentLevelSelectedIdsSelector",
    "adsMgmtCurrentLevelSelectedStrongIDsSelector",
    "adsPECrepePackageConfigForAdObjectIDSelector",
    "first",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsMgmtCurrentLevelSelectedIdsSelector"),
          r("adsMgmtCurrentLevelSelectedStrongIDsSelector"),
          r("adsPECrepePackageConfigForAdObjectIDSelector"),
        ],
        function (t, n, o) {
          var e;
          if (r("gkx")("24808")) {
            var a;
            return (
              ((a = o({ strongAdObjectID: r("first")(n) })) == null
                ? void 0
                : a.id) != null
            );
          }
          return (
            ((e = o({ objectID: r("first")(t) })) == null ? void 0 : e.id) !=
            null
          );
        },
        { name: i.id + ".adsPECrepeIsPackageSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
