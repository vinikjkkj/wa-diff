__d(
  "AdsPlacePageSetDataManager",
  [
    "AdsAsyncLocationsCheckerDataLoader",
    "AdsFlatPageSetLoadErrorAction",
    "AdsFlatPageSetLoadedAction",
    "AdsFlatPageSetStoreKey",
    "AdsGraphAPI",
    "AdsLocationMetaConstant",
    "AdsLocationPageIDsAndRoot",
    "AdsPlacePageSet",
    "AdsPlacePageSetActions",
    "AdsPlacePageSetInfoActions",
    "AdsPredefinedPlacePageSetLoadErrorDataAction",
    "AdsPredefinedPlacePageSetLoadSuccessDataAction",
    "AdsPredefinedPlacePageSetLoadingDataAction",
    "DateTime",
    "GraphAPIFieldUtils",
    "ODS",
    "Timezone",
    "err",
    "getErrorSafe",
    "immutable",
    "nullthrows",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "flat pageset",
      c = [
        (s = o("AdsLocationMetaConstant")).SUBFIELD_AUDIENCE,
        s.SUBFIELD_FIXED_RADIUS,
        s.SUBFIELD_EXTRA_DATA,
        s.SUBFIELD_CUSTOM,
      ],
      d = [
        "creation_time",
        "id",
        o("GraphAPIFieldUtils").getFieldWithSubfields("parent_page", ["id"]),
        "location_types",
        o("GraphAPIFieldUtils").getFieldWithSubfields("metadata", c),
        "name",
        "pages_count",
        "pages_selection",
        "state",
        "targeted_area_type",
      ];
    function m(e, t) {
      return (
        t != null
          ? o("AdsGraphAPI")
              .get(i.id)
              .object("ad_place_page_set", t)
              .get({ fields: d })
              .catch(function () {
                return null;
              })
          : Promise.resolve(void 0)
      ).then(function (t) {
        return [e, t];
      });
    }
    var p = (function () {
        function t() {
          var e = this;
          ((this.fetchMostRecentPageSet = async function (e, t) {
            var n = "custom";
            r("AdsPredefinedPlacePageSetLoadingDataAction").dispatch(
              { accountID: e, pageID: t, pagesSelection: n },
              {
                line: "245",
                module: "AdsPlacePageSetDataManager.js",
                moduleID: i.id,
              },
            );
            try {
              var a = await o("AdsGraphAPI")
                  .get(i.id)
                  .adaccount(e)
                  .edge("ad_place_page_sets")
                  .get({
                    fields: ["id"],
                    limit: 100,
                    min_pages_count: 1,
                    page_id: t,
                    since: r("DateTime")
                      .now(o("Timezone").UTC)
                      .subtractDays(7)
                      .valueOf(),
                    pages_selection: n,
                  }),
                l = [].concat(a.data, [{ id: null }]),
                s = l[0].id,
                u = null;
              if (s) {
                var c = await o("AdsAsyncLocationsCheckerDataLoader").load(
                    new (r("AdsLocationPageIDsAndRoot"))({ page_set_id: s }),
                  ),
                  d = c.get("permanently_closed") || [];
                d.length === 0 && (u = s);
              }
              r("AdsPredefinedPlacePageSetLoadSuccessDataAction").dispatch(
                { accountID: e, pageID: t, pageSetID: u, pagesSelection: n },
                {
                  line: "281",
                  module: "AdsPlacePageSetDataManager.js",
                  moduleID: i.id,
                },
              );
            } catch (o) {
              r("AdsPredefinedPlacePageSetLoadErrorDataAction").dispatch(
                {
                  accountID: e,
                  error: r("getErrorSafe")(o),
                  pageID: t,
                  pagesSelection: n,
                },
                {
                  line: "288",
                  module: "AdsPlacePageSetDataManager.js",
                  moduleID: i.id,
                },
              );
            }
          }),
            (this.getOrCreateFlatPageSetID = async function (t, n) {
              var o = null,
                a = null;
              try {
                o = await e.fetchMostRecentFlatPageSet(t, n);
              } catch (e) {
                a = e;
              }
              if (o == null)
                try {
                  var l = await e.createNewFlatPageset(t, n);
                  o = l.id;
                } catch (e) {
                  a = e;
                }
              if (a != null && o == null) {
                r("AdsFlatPageSetLoadErrorAction").dispatch(
                  {
                    key: new (r("AdsFlatPageSetStoreKey"))({
                      accountID: t,
                      dlaParentPageID: n,
                    }),
                    error: r("getErrorSafe")(a),
                  },
                  {
                    line: "328",
                    module: "AdsPlacePageSetDataManager.js",
                    moduleID: i.id,
                  },
                );
                return;
              }
              r("AdsFlatPageSetLoadedAction").dispatch(
                {
                  key: new (r("AdsFlatPageSetStoreKey"))({
                    accountID: t,
                    dlaParentPageID: n,
                  }),
                  pageSetID: r("nullthrows")(o),
                  pageSetName: u,
                },
                {
                  line: "339",
                  module: "AdsPlacePageSetDataManager.js",
                  moduleID: i.id,
                },
              );
            }),
            (this.fetchMostRecentFlatPageSet = async function (e, t) {
              var n = "custom";
              try {
                var r = await o("AdsGraphAPI")
                    .get(i.id)
                    .adaccount(e)
                    .edge("ad_place_page_sets")
                    .get({
                      fields: [
                        "id",
                        o("GraphAPIFieldUtils").getFieldWithSubfields(
                          "parent_page",
                          ["id"],
                        ),
                        "pages_count",
                        "targeted_area_type",
                      ],
                      limit: 100,
                      page_id: t,
                      pages_selection: n,
                    }),
                  a = r.data;
                return (
                  (a = a.filter(function (e) {
                    return (
                      e.pages_count === 0 && e.targeted_area_type === "none"
                    );
                  })),
                  Promise.resolve(a.length > 0 ? a[0].id : null)
                );
              } catch (e) {
                return Promise.reject(e);
              }
            }),
            (this.createNewFlatPageset = function (e, t) {
              return o("AdsGraphAPI")
                .get(i.id)
                .adaccount(e)
                .edge("ad_place_page_sets")
                .post({ parent_page: t, name: u });
            }));
        }
        var n = t.prototype;
        return (
          (n.fetchPlacePageSetInfo = function (t) {
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .object("ad_place_page_set", t)
                .get({
                  fields: [
                    "total_pages_count",
                    "visible_only_in_ads_pages_count",
                    "parent_page",
                  ],
                }),
              function (e) {
                o("AdsPlacePageSetInfoActions").pageSetsInfoLoadSuccess(t, {
                  count: e.total_pages_count,
                  parent_page_id: e.parent_page.id,
                  visible_only_in_ads_count: e.visible_only_in_ads_pages_count,
                });
              },
              function (e) {
                o("AdsPlacePageSetInfoActions").pageSetsInfoLoadError(
                  t,
                  r("err")(e.message),
                );
              },
            );
          }),
          (n.fetchPageSetListWithRetry = function (n) {
            var t = function () {
              return o("AdsGraphAPI")
                .get(i.id)
                .adaccount(n.accountID)
                .edge("ad_place_page_sets")
                .get({
                  fields: d,
                  limit: n.limit,
                  min_pages_count: n.minPagesCount,
                  page_id: n.pageID,
                  pages_selection: n.pagesSelection,
                  since: n.since,
                });
            };
            return t()
              .catch(function () {
                return (
                  (e || (e = o("ODS"))).bumpEntityKey(
                    8101,
                    "location_manager_store_sets",
                    "ad_place_page_sets_list_fetch_retry",
                  ),
                  t()
                );
              })
              .catch(function () {
                return (
                  (e || (e = o("ODS"))).bumpEntityKey(
                    8101,
                    "location_manager_store_sets",
                    "ad_place_page_sets_list_fetch_error",
                  ),
                  { data: [] }
                );
              });
          }),
          (n.fetchPageSetList = function (t) {
            var e = t.pageSetID;
            r("promiseDone")(
              this.fetchPageSetListWithRetry(t).then(function (t) {
                return m(t, e);
              }),
              function (e) {
                var n = e[0],
                  a = e[1],
                  i = r("immutable")
                    .OrderedMap(
                      [].concat(a != null ? [a] : [], n.data).map(function (e) {
                        return [
                          e.id,
                          o("AdsPlacePageSet").makeAdsPlacePageSet(e),
                        ];
                      }),
                    )
                    .toList();
                o("AdsPlacePageSetActions").pageSetsLoadSuccess(t, i);
              },
              function () {},
            );
          }),
          (n.fetchDefaultPageSet = async function (t, n) {
            var e = "country_default";
            r("AdsPredefinedPlacePageSetLoadingDataAction").dispatch(
              { accountID: t, pageID: n, pagesSelection: e },
              {
                line: "196",
                module: "AdsPlacePageSetDataManager.js",
                moduleID: i.id,
              },
            );
            try {
              var a = await o("AdsGraphAPI")
                  .get(i.id)
                  .adaccount(t)
                  .edge("ad_place_page_sets")
                  .get({ fields: ["id"], page_id: n, pages_selection: e }),
                l = [].concat(a.data, [{ id: null }]),
                s = l[0].id;
              r("AdsPredefinedPlacePageSetLoadSuccessDataAction").dispatch(
                { accountID: t, pageID: n, pageSetID: s, pagesSelection: e },
                {
                  line: "214",
                  module: "AdsPlacePageSetDataManager.js",
                  moduleID: i.id,
                },
              );
            } catch (o) {
              r("AdsPredefinedPlacePageSetLoadErrorDataAction").dispatch(
                {
                  accountID: t,
                  error: r("getErrorSafe")(o),
                  pageID: n,
                  pagesSelection: e,
                },
                {
                  line: "221",
                  module: "AdsPlacePageSetDataManager.js",
                  moduleID: i.id,
                },
              );
            }
          }),
          (n.deletePageSet = function (t) {
            return o("AdsGraphAPI")
              .get(i.id)
              .object("ad_place_page_set", t)
              .remove();
          }),
          t
        );
      })(),
      _ = new p();
    l.default = _;
  },
  98,
);
