__d(
  "adsPreviewSharingCreativeSpecForImportCompatibilityCheckSelector",
  [
    "AdsPreviewSharingImportCreativeSpecProvider",
    "ImmutableRecordWithV4Types",
    "adsCreateSelector",
    "adsPreviewSharingKeyForImportSelector",
    "adsUEditorAccountIDSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("ImmutableRecordWithV4Types").Record({
        previewKey: null,
        adAccountID: null,
      }),
      s = r("adsCreateSelector")(
        [
          r("adsUEditorAccountIDSelector"),
          r("adsPreviewSharingKeyForImportSelector"),
        ],
        function (n, r) {
          return e({ adAccountID: n, previewKey: r });
        },
        { name: i.id + ".paramsRecordSelector" },
      ),
      u = r("adsCreateSelector")(
        [s, r("AdsPreviewSharingImportCreativeSpecProvider").toFluxSelector()],
        function (t, n) {
          return n.get(t);
        },
        {
          name:
            i.id +
            ".adsPreviewSharingCreativeSpecForImportCompatibilityCheckSelector",
        },
      ),
      c = u;
    l.default = c;
  },
  98,
);
