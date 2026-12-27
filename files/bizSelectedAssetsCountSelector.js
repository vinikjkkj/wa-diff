__d(
  "bizSelectedAssetsCountSelector",
  [
    "GenericAssignAssetsTasksStore.brands",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsStoreToSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsStoreToSelector")(r("GenericAssignAssetsTasksStore.brands")),
      s = r("adsCreateStoreSelector")(
        [],
        function (t) {
          return t;
        },
        { name: i.id + ".assetTypeListSelector" },
      ),
      u = r("adsCreateSelector")(
        [e, s],
        function (t, n) {
          var e = r("immutable").Map().asMutable();
          return (
            n.map(function (n) {
              var r = t.selectedAssets.get(n);
              e.set(n, r ? r.size : 0);
            }),
            e.asImmutable()
          );
        },
        { name: i.id + ".bizAssignAssetTasksSelectedAssetCountSelector" },
      ),
      c = u;
    l.default = c;
  },
  98,
);
