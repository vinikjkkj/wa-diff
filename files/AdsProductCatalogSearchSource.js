__d(
  "AdsProductCatalogSearchSource",
  [
    "AdsAccountCatalogSearchSourceWrapper",
    "AdsAccountCatalogSearchUtils",
    "AdsDynamicCampaignAdditionalCatalogOptions",
    "SearchableEntry",
    "catalogCreateSearchableEntry",
    "isFalsey",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
        function e() {
          this.init();
        }
        var t = e.prototype;
        return (
          (t.init = function () {
            ((this.$1 = null), (this.$2 = null));
          }),
          (t.$4 = function (t, n, o, a, i) {
            var e =
              t.length +
              (r("isTruthy")(n) ? 1 : 0) +
              (r("isTruthy")(o) ? 1 : 0);
            return (
              r("isTruthy")(this.$2) &&
              this.$2.length === e &&
              (this.$2.length === 0 ||
                a == null ||
                this.$2[0].getAuxiliaryData().ownerBusinessID === a) &&
              this.$3 === i
            );
          }),
          (t.getSearchSource = function (t, n, a, i, l, s, u, c, d, m, p, _) {
            if (
              (m === void 0 && (m = !1),
              t.length === 0 && r("isFalsey")(i) && r("isFalsey")(p))
            )
              return null;
            if (this.$4(t, n, i, s, _)) return this.$1;
            this.$3 = _;
            var e = o(
              "AdsAccountCatalogSearchUtils",
            ).filterAndSortCatalogsForAdsAccountCatalogSelectorComponent(t, u);
            if (
              ((this.$2 = e.map(function (e, t, n) {
                return o(
                  "catalogCreateSearchableEntry",
                ).catalogCreateSearchableEntry(e, !0, t, c, d);
              })),
              n === !0 && this.$2 != null)
            ) {
              var f,
                g =
                  _ != null
                    ? _
                    : a === !0
                      ? m
                        ? o("AdsDynamicCampaignAdditionalCatalogOptions")
                            .AdsDynamicCampaignAdditionalCatalogOptions
                            .DO_NOT_USE_OPTION.subtitle
                        : o("AdsDynamicCampaignAdditionalCatalogOptions")
                            .AdsDynamicCampaignAdditionalCatalogOptions
                            .NOT_CONNECTED_OPTION.subtitle
                      : o("AdsDynamicCampaignAdditionalCatalogOptions")
                          .NONE_OPTION_SUBTITLE;
              (f = this.$2) == null ||
                f.unshift(
                  new (r("SearchableEntry"))({
                    uniqueID: o("AdsDynamicCampaignAdditionalCatalogOptions")
                      .AdsDynamicCampaignAdditionalCatalogOptions.NONE_OPTION
                      .id,
                    title:
                      a === !0
                        ? m
                          ? o("AdsDynamicCampaignAdditionalCatalogOptions")
                              .AdsDynamicCampaignAdditionalCatalogOptions
                              .DO_NOT_USE_OPTION.title
                          : o("AdsDynamicCampaignAdditionalCatalogOptions")
                              .AdsDynamicCampaignAdditionalCatalogOptions
                              .NOT_CONNECTED_OPTION.title
                        : o("AdsDynamicCampaignAdditionalCatalogOptions")
                            .AdsDynamicCampaignAdditionalCatalogOptions
                            .NONE_OPTION.title,
                    subtitle: g,
                    keywordString: "None",
                  }),
                );
            }
            return (
              i === !0 &&
                this.$2 != null &&
                this.$2.unshift(
                  new (r("SearchableEntry"))({
                    uniqueID: o("AdsDynamicCampaignAdditionalCatalogOptions")
                      .AdsDynamicCampaignAdditionalCatalogOptions.MANUAL_OPTION
                      .id,
                    title: o("AdsDynamicCampaignAdditionalCatalogOptions")
                      .AdsDynamicCampaignAdditionalCatalogOptions.MANUAL_OPTION
                      .title,
                    subtitle: o("AdsDynamicCampaignAdditionalCatalogOptions")
                      .AdsDynamicCampaignAdditionalCatalogOptions.MANUAL_OPTION
                      .subtitle,
                    keywordString: "Manual",
                  }),
                ),
              this.$2 != null &&
                (this.$1 = new (r("AdsAccountCatalogSearchSourceWrapper"))(
                  this.$2,
                  l,
                  !0,
                )),
              this.$1
            );
          }),
          (t.getProductCatalogEntry = function (t) {
            return !this.$2 || t == null || !this.$2
              ? null
              : this.$2.find(function (e) {
                  return e.getUniqueID() === t;
                });
          }),
          (t.getNoneOptionEntry = function (t) {
            return new (r("SearchableEntry"))({
              uniqueID: o("AdsDynamicCampaignAdditionalCatalogOptions")
                .AdsDynamicCampaignAdditionalCatalogOptions.NONE_OPTION.id,
              title: o("AdsDynamicCampaignAdditionalCatalogOptions")
                .AdsDynamicCampaignAdditionalCatalogOptions.NONE_OPTION.title,
              subtitle:
                t != null
                  ? t
                  : o("AdsDynamicCampaignAdditionalCatalogOptions")
                      .NONE_OPTION_SUBTITLE,
              keywordString: "None",
            });
          }),
          (t.getNotConnectedOptionEntry = function (t, n) {
            return (
              t === void 0 && (t = !1),
              new (r("SearchableEntry"))({
                uniqueID: o("AdsDynamicCampaignAdditionalCatalogOptions")
                  .AdsDynamicCampaignAdditionalCatalogOptions.NONE_OPTION.id,
                title: t
                  ? o("AdsDynamicCampaignAdditionalCatalogOptions")
                      .AdsDynamicCampaignAdditionalCatalogOptions
                      .DO_NOT_USE_OPTION.title
                  : o("AdsDynamicCampaignAdditionalCatalogOptions")
                      .AdsDynamicCampaignAdditionalCatalogOptions
                      .NOT_CONNECTED_OPTION.title,
                subtitle:
                  n != null
                    ? n
                    : t
                      ? o("AdsDynamicCampaignAdditionalCatalogOptions")
                          .AdsDynamicCampaignAdditionalCatalogOptions
                          .DO_NOT_USE_OPTION.subtitle
                      : o("AdsDynamicCampaignAdditionalCatalogOptions")
                          .NONE_OPTION_SUBTITLE,
                keywordString: "NotConnected",
              })
            );
          }),
          e
        );
      })(),
      s = new e();
    l.default = s;
  },
  98,
);
