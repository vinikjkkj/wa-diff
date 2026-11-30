__d(
  "adsIsPACSupportedForAdWithExistingPostSelector",
  [
    "adsCreateSelector",
    "adsIsPACSupportedForAdWithExistingPost",
    "adsUEditorSelectedAdgroupPlainObjectsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
      [r("adsUEditorSelectedAdgroupPlainObjectsSelector")],
      function (t) {
        return s(t);
      },
      { name: i.id + ".adsIsPACSupportedForAdWithExistingPostSelector" },
    );
    function s(e) {
      return e.every(function (e) {
        return r("adsIsPACSupportedForAdWithExistingPost")(e);
      });
    }
    ((l.adsIsPACSupportedForAdWithExistingPostSelector = e),
      (l.adsIsPACSupportedForAdWithExistingPostBusinessLogic = s));
  },
  98,
);
