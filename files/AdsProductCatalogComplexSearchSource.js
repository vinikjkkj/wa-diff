__d(
  "AdsProductCatalogComplexSearchSource",
  [
    "fbt",
    "AdsAccountCatalogComplexSearchSourceWrapper",
    "AdsAccountCatalogSearchUtils",
    "AdsDynamicCampaignAdditionalCatalogOptions",
    "HierarchicalTreeSearchableEntry",
    "catalogCreateSearchableEntry",
    "isFalsey",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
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
            t.length + (r("isTruthy")(n) ? 1 : 0) + (r("isTruthy")(o) ? 1 : 0);
          return (
            r("isTruthy")(this.$2) &&
            this.$2.length === e &&
            (this.$2.length === 0 ||
              a == null ||
              this.$2[0].getAuxiliaryData().ownerBusinessID === a) &&
            this.$3 === i
          );
        }),
        (t.getSearchSource = function (t, n, a, i, l, u, d, m, p, _, f, g) {
          if (
            (_ === void 0 && (_ = !1),
            t.length === 0 && r("isFalsey")(i) && r("isFalsey")(f))
          )
            return null;
          if (this.$4(t, n, i, u, g)) return this.$1;
          this.$3 = g;
          var e = o(
              "AdsAccountCatalogSearchUtils",
            ).filterAndSortCatalogsForAdsAccountCatalogSelectorComponent(t, d),
            h = Object.entries(
              o("AdsAccountCatalogSearchUtils").groupCatalogsByBusiness(e),
            ).map(function (e) {
              var t = e[0],
                n = e[1],
                r = n.children
                  ? n.children.map(function (e) {
                      return {
                        uniqueID: e.item.id,
                        title: e.item.name,
                        item: e.item,
                      };
                    })
                  : [];
              return {
                uniqueID: t,
                title: n.title,
                subtitle: n.children
                  ? s._(/*BTDS*/ "", [s._plural(n.children.length, "number")])
                  : "",
                children: r,
              };
            });
          return (
            (this.$2 = c(h, m, p, l)),
            n === !0 &&
              this.$2 != null &&
              this.$2.unshift(
                new (r("HierarchicalTreeSearchableEntry"))({
                  uniqueID: o("AdsDynamicCampaignAdditionalCatalogOptions")
                    .AdsDynamicCampaignAdditionalCatalogOptions.NONE_OPTION.id,
                  title:
                    a === !0
                      ? _
                        ? o("AdsDynamicCampaignAdditionalCatalogOptions")
                            .AdsDynamicCampaignAdditionalCatalogOptions
                            .DO_NOT_USE_OPTION.title
                        : o("AdsDynamicCampaignAdditionalCatalogOptions")
                            .AdsDynamicCampaignAdditionalCatalogOptions
                            .NOT_CONNECTED_OPTION.title
                      : o("AdsDynamicCampaignAdditionalCatalogOptions")
                          .AdsDynamicCampaignAdditionalCatalogOptions
                          .NONE_OPTION.title,
                  subtitle:
                    g != null
                      ? g
                      : a === !0
                        ? _
                          ? o("AdsDynamicCampaignAdditionalCatalogOptions")
                              .AdsDynamicCampaignAdditionalCatalogOptions
                              .DO_NOT_USE_OPTION.subtitle
                          : o("AdsDynamicCampaignAdditionalCatalogOptions")
                              .AdsDynamicCampaignAdditionalCatalogOptions
                              .NOT_CONNECTED_OPTION.subtitle
                        : o("AdsDynamicCampaignAdditionalCatalogOptions")
                            .NONE_OPTION_SUBTITLE,
                  keywordString: "None",
                  pathFromRoot: new Array(0),
                }),
              ),
            i === !0 &&
              this.$2 != null &&
              this.$2.unshift(
                new (r("HierarchicalTreeSearchableEntry"))({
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
                  pathFromRoot: new Array(0),
                }),
              ),
            this.$2 != null &&
              (this.$1 = new (r("AdsAccountCatalogComplexSearchSourceWrapper"))(
                this.$2,
                l,
                !0,
              )),
            this.$1
          );
        }),
        (t.getProductCatalogEntry = function (t) {
          if (
            (this.$2 && (this.$2 = this.$5(this.$2)),
            !this.$2 || t == null || !this.$2)
          )
            return null;
          var e = [],
            n = this.$2.find(function (e) {
              return e.getUniqueID() === t;
            });
          return (n && e.push(n), e);
        }),
        (t.getNoneOptionEntry = function (t) {
          return [
            new (r("HierarchicalTreeSearchableEntry"))({
              uniqueID: o("AdsDynamicCampaignAdditionalCatalogOptions")
                .AdsDynamicCampaignAdditionalCatalogOptions.NONE_OPTION.id,
              title: o("AdsDynamicCampaignAdditionalCatalogOptions")
                .AdsDynamicCampaignAdditionalCatalogOptions.NONE_OPTION.title,
              keywordString: "None",
              pathFromRoot: [],
              subtitle: t,
            }),
          ];
        }),
        (t.getNotConnectedOptionEntry = function (t, n) {
          return (
            t === void 0 && (t = !1),
            [
              new (r("HierarchicalTreeSearchableEntry"))({
                uniqueID: o("AdsDynamicCampaignAdditionalCatalogOptions")
                  .AdsDynamicCampaignAdditionalCatalogOptions.NONE_OPTION.id,
                title: t
                  ? o("AdsDynamicCampaignAdditionalCatalogOptions")
                      .AdsDynamicCampaignAdditionalCatalogOptions
                      .DO_NOT_USE_OPTION.title
                  : o("AdsDynamicCampaignAdditionalCatalogOptions")
                      .AdsDynamicCampaignAdditionalCatalogOptions
                      .NOT_CONNECTED_OPTION.title,
                keywordString: "NotConnected",
                subtitle: n,
                pathFromRoot: new Array(0),
              }),
            ]
          );
        }),
        (t.$5 = function (t) {
          var e = [];
          for (var n of t)
            if (n != null && (e.push(n), n.getCategorySearchSource() != null)) {
              var r = n.getAuxiliaryData(),
                o = r.item,
                a =
                  o.children != null
                    ? o.children.map(function (e) {
                        return e.entry;
                      })
                    : [];
              e = [].concat(e, this.$5(a));
            }
          return e;
        }),
        e
      );
    })();
    function u(e, t, n, r) {
      return e.map(function (e, a, i) {
        var l = o(
          "catalogCreateSearchableEntry",
        ).catalogCreateHierarchicalTreeSearchableEntry(e.item, !0, a, t, n, r);
        return ((e.entry = l), l);
      });
    }
    function c(e, t, n, o, a) {
      var i = a != null ? a : new Array(0);
      return e.map(function (e) {
        var a = new (r("HierarchicalTreeSearchableEntry"))({
          title: e.title,
          subtitle: e.subtitle,
          uniqueID: e.uniqueID,
          auxiliaryData: { item: e },
          pathFromRoot: i,
        });
        return (
          a.setCategorySearchSource(
            e.children != null
              ? new (r("AdsAccountCatalogComplexSearchSourceWrapper"))(
                  u(e.children, t, n, [].concat(i, [a])),
                  o,
                  !0,
                )
              : null,
          ),
          (e.entry = a),
          a
        );
      });
    }
    var d = new e();
    l.default = d;
  },
  226,
);
