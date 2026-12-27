__d(
  "GenericAssignAssetDialogTypeNavV2.brands",
  [
    "AdsSelectorUtils",
    "AssignAssetStrings.brands",
    "BusinessStore.brands",
    "FluxContainer",
    "GenericAssignAssetDialogAssetTypeListV2.brands.react",
    "GenericAssignAssetsTasksStore.brands",
    "bizSelectedAssetsCountSelector",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = e || (e = o("react")),
      c = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        (babelHelpers.inheritsLoose(t, e),
          (t.getStores = function () {
            return [].concat(
              (s || (s = o("AdsSelectorUtils"))).getStores([
                r("bizSelectedAssetsCountSelector"),
              ]),
              [
                r("BusinessStore.brands"),
                r("GenericAssignAssetsTasksStore.brands"),
              ],
            );
          }),
          (t.calculateState = function (t, n) {
            return {
              business: r("BusinessStore.brands").get(n.businessID),
              selectedAssetCounts: r("bizSelectedAssetsCountSelector")(
                n.assetTypeList,
              ),
              selectedPermissions: r(
                "GenericAssignAssetsTasksStore.brands",
              ).getSelectedPermissions(),
            };
          }));
        var n = t.prototype;
        return (
          (n.render = function () {
            var e = this.props,
              t = e.assetTypeList,
              n = e.businessID,
              a = e.extraInfoForAssetType,
              i = e.infoComponent,
              l = e.isClassicPagesSelected,
              s = e.onAssetTypeChange,
              c = e.onPageSectionChange,
              d = e.selectedAssetType,
              m = e.targetType,
              p = e.title,
              _ = e.tooltip,
              f =
                p == null
                  ? o("AssignAssetStrings.brands")
                      .SELECT_ASSET_TYPE_SECTION_TITLE
                  : p,
              g = this.state.business,
              h = g.getValue(),
              y = !1,
              C = !1,
              b = "enabled";
            return (
              !g.isLoading() &&
                g.hasValueWithoutError() &&
                h &&
                ((b = h.sharingEligibilityStatus),
                (y = h.isBusinessVerificationEligible),
                (C = h.isTierRestricted)),
              u.jsx(r("GenericAssignAssetDialogAssetTypeListV2.brands.react"), {
                assetTypeList: t,
                businessID: n,
                businessSharingEligibilityStatus: b,
                extraInfoForAssetType: a,
                infoComponent: i,
                isBusinessVerificationEligible: y,
                isClassicPagesSelected: l,
                isTierRestricted: C,
                onAssetTypeChange: s,
                onPageSectionChange: c,
                selectedAssetCounts: this.state.selectedAssetCounts,
                selectedAssetType: d,
                selectedPermissions: this.state.selectedPermissions,
                targetType: m,
                title: f,
                tooltip: _,
              })
            );
          }),
          t
        );
      })(u.PureComponent),
      d = r("FluxContainer").create(c, { withProps: !0 });
    l.default = d;
  },
  98,
);
