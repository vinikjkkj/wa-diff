__d(
  "AddAssetToInstagramAccountDialogModal.brands",
  [
    "AddAssetToInstagramAccountDialogFooter.brands.react",
    "DialogAssetInfo.brands.react",
    "GenericAssignAssetDialogConfig",
    "GenericAssignAssetDialogContainer.brands",
    "GeoModalHeader.react",
    "InstagramBusinessProfileUpgradeMessages.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.asset,
        n = e.businessID,
        a = e.currentStep,
        i = e.onCancel,
        l = e.onConfirm,
        u = e.onSkip,
        c = e.totalSteps,
        d = o("GenericAssignAssetDialogConfig").getAssetList(t.assetType);
      return s.jsx(r("GenericAssignAssetDialogContainer.brands"), {
        assetTypeList: d,
        businessID: n,
        footer: s.jsx(
          r("AddAssetToInstagramAccountDialogFooter.brands.react"),
          { asset: t, currentStep: a, onConfirm: l, onSkip: u, totalSteps: c },
        ),
        header: s.jsx(r("GeoModalHeader.react"), {
          heading: o(
            "InstagramBusinessProfileUpgradeMessages.react",
          ).assignAdAccountTitleText(),
        }),
        infoComponent: s.jsx(r("DialogAssetInfo.brands.react"), { asset: t }),
        loggerOptions: { sectionKey: "pane_" + t.assetType + "_add_asset" },
        onCancel: i,
        targetType: t.assetType,
      });
    }
    ((u.displayName = u.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);
