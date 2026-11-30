__d(
  "adsMgmtCurrentLevelSelectedStrongIDsSelector",
  [
    "AdsEditorSelectedIDsSelector",
    "AdsObjectTypeUtils",
    "AdsSelectionLevelSelectors",
    "adsCreateStoreSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateStoreSelector")(
        [].concat(
          o("AdsSelectionLevelSelectors").adsEditorLevelSelector.getStores(),
          o(
            "AdsEditorSelectedIDsSelector",
          ).AdsEditorSelectedStrongIDsSelector.getStores(),
        ),
        function () {
          var e = o("AdsObjectTypeUtils").getAdLevelFromObjectLevel(
            o("AdsSelectionLevelSelectors").adsEditorLevelSelector(),
          );
          return e
            ? o(
                "AdsEditorSelectedIDsSelector",
              ).AdsEditorSelectedStrongIDsSelector(e)
            : [];
        },
        { name: i.id + ".adsMgmtCurrentLevelSelectedStrongIDsSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
