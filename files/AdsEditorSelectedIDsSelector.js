__d(
  "AdsEditorSelectedIDsSelector",
  [
    "AdsPEDerivedSelectionStore",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsEditorSelectedIDsSelectorUtils",
    "bulkEditSelectedIDsThunkSelector",
    "bulkEditSelectedStrongIDsThunkSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [],
      s = r("adsCreateStoreSelector")(
        [r("AdsPEDerivedSelectionStore")],
        function (t) {
          return t == null ? [] : r("AdsPEDerivedSelectionStore").get(t);
        },
        { name: i.id + ".getTableViewSelectedIDsSelector" },
      ),
      u = r("adsCreateStoreSelector")(
        [r("AdsPEDerivedSelectionStore")],
        function (n) {
          return n == null ? e : r("AdsPEDerivedSelectionStore").getStrong(n);
        },
        { name: i.id + ".getTableViewSelectedStrongIDsSelector" },
      ),
      c = r("adsCreateSelector")(
        [s, r("bulkEditSelectedIDsThunkSelector")],
        function (t, n) {
          return n().size > 0 ? n().toArray() : t;
        },
        { name: i.id + ".AdsEditorSelectedIDsSelector" },
      ),
      d = r("adsCreateSelector")(
        [u, r("bulkEditSelectedStrongIDsThunkSelector")],
        function (t, n) {
          return o(
            "adsEditorSelectedIDsSelectorUtils",
          ).adsEditorSelectedStrongIDs(t, n().toArray());
        },
        { name: i.id + ".AdsEditorSelectedStrongIDsSelector" },
      );
    ((l.getTableViewSelectedStrongIDsSelector = u),
      (l.AdsEditorSelectedIDsSelector = c),
      (l.AdsEditorSelectedStrongIDsSelector = d));
  },
  98,
);
