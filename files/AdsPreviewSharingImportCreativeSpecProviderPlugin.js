__d(
  "AdsPreviewSharingImportCreativeSpecProviderPlugin",
  ["AdPreviewerImportUtils", "Promise", "loadObjectMapProvider"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        initialState: r(
          "loadObjectMapProvider",
        ).withSingleKeyLoader_USE_SPARINGLY(function (t) {
          var r = t.adAccountID,
            a = t.previewKey;
          return a != null
            ? o("AdPreviewerImportUtils")
                .getCreativeSpecByImportKeyForObjectivesValidation(a, r)
                .then(function (e) {
                  return { adgroupSpec: e };
                })
            : (e || (e = n("Promise"))).resolve(null);
        }),
      },
      u = s;
    l.default = u;
  },
  98,
);
