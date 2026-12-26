__d(
  "AdsPEColumnsStoreCustomPlaceholderMigrationUtils",
  [
    "AdsCustomPresetLocalStorageUtil",
    "AdsMgmtColumnPresetStoreWrapper",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      (r("observeRuntimeType")(
        e,
        "AdsPEColumnsStoreCustomPlaceholderMigrationUtils.getCustomPlaceholderMigrationAction.accountID",
      ),
        r("observeRuntimeType")(
          t,
          "AdsPEColumnsStoreCustomPlaceholderMigrationUtils.getCustomPlaceholderMigrationAction.attributionWindows",
        ),
        r("observeRuntimeType")(
          n,
          "AdsPEColumnsStoreCustomPlaceholderMigrationUtils.getCustomPlaceholderMigrationAction.currentPreset",
        ));
      var o = r(
        "AdsCustomPresetLocalStorageUtil",
      ).getCustomPresetMetricsLocalStorage();
      if (!Array.isArray(o) || o.length === 0)
        return r("observeRuntimeType")(
          { type: "skip" },
          "AdsPEColumnsStoreCustomPlaceholderMigrationUtils.getCustomPlaceholderMigrationAction.return",
        );
      var a = r("AdsMgmtColumnPresetStoreWrapper").findByContent(e, o, t, !1);
      return a != null
        ? (r(
            "AdsCustomPresetLocalStorageUtil",
          ).updateCustomPresetMetricsLocalStorage([]),
          r("observeRuntimeType")(
            { type: "already_migrated" },
            "AdsPEColumnsStoreCustomPlaceholderMigrationUtils.getCustomPlaceholderMigrationAction.return",
          ))
        : r("observeRuntimeType")(
            {
              type: "migrate",
              columnIDs: o,
              shouldSaveAsDefault: n === "CUSTOM_PLACEHOLDER",
            },
            "AdsPEColumnsStoreCustomPlaceholderMigrationUtils.getCustomPlaceholderMigrationAction.return",
          );
    }
    l.getCustomPlaceholderMigrationAction = e;
  },
  98,
);
