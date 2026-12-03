__d(
  "AdsPixelDataManager",
  [
    "invariant",
    "AdsAccountDataDispatcher",
    "AdsAccountStore",
    "AdsGraphAPI",
    "AdsPixelDataManagerLoader",
    "AdsPixelFields",
    "AdsPixelServerActions",
    "AdsPixelServerReceivePixelStatsErrorDataAction",
    "AdsPixelStatsTypes",
    "AdsPixelStatusUtils",
    "AsyncTypedRequest",
    "CustomAudienceTosUtils",
    "GraphAPIPaging",
    "SignalsAdAccountPixelIDListStore",
    "SignalsHomeAdAccountAddPixelAction",
    "SignalsOptimizationSourceContainer",
    "StatsTypeToAggregationType",
    "XAdsDefaultPixelControllerRouteBuilder",
    "XAdsPixelDefaultConversionControllerRouteBuilder",
    "isFalsey",
    "isTruthy",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 50;
    function u() {
      var e = r("CustomAudienceTosUtils").getTosRequirements()
          .website_custom_audience,
        t = r("AdsAccountStore").getSelectedAccountIDX();
      r("promiseDone")(
        o("AdsGraphAPI")
          .get(i.id)
          .adaccount(t)
          .edge("customaudiencestos")
          .post({ accountId: t, tos_id: e }),
        function (e) {
          r("AdsAccountDataDispatcher").loadAccountData(t);
        },
        function (e) {
          return r("AdsPixelServerActions").receiveError(e, "acceptTOS");
        },
      );
    }
    function c(e) {
      var t = e.adAccountID,
        n = e.errorCallback,
        a = e.name,
        l = e.successCallback;
      (r("AdsPixelServerActions").waitForServerResponse(),
        r("promiseDone")(
          o("AdsGraphAPI")
            .get(i.id)
            .adaccount(
              t != null ? t : r("AdsAccountStore").getSelectedAccountIDX(),
            )
            .edge("adspixels")
            .post({ name: a.toString() }),
          function (e) {
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .object("adspixels", e.id)
                .get({ fields: o("AdsPixelFields").PIXEL_FIELDS }),
              function (e) {
                (r("AdsPixelServerActions").createPixel(e),
                  r("AdsPixelServerActions").updatePixels([e]),
                  l && l(e),
                  r("isTruthy")(t) &&
                    (r("SignalsAdAccountPixelIDListStore").clearKeyLater(t),
                    r("SignalsHomeAdAccountAddPixelAction").dispatch(
                      { adAccountID: t, name: a.toString(), pixelID: e.id },
                      {
                        line: "150",
                        module: "AdsPixelDataManager.js",
                        moduleID: i.id,
                      },
                    )));
              },
              function (e) {
                (r("AdsPixelServerActions").receiveError(
                  e,
                  "createPixelFetchFields",
                ),
                  n && n(e));
              },
            );
          },
          function (e) {
            (r("AdsPixelServerActions").receiveError(e, "createPixel"),
              n && n(e));
          },
        ));
    }
    function d(e, t, n, a) {
      var l = [babelHelpers.extends({ id: e }, t)];
      r("promiseDone")(
        o("AdsGraphAPI").get(i.id).object("adspixel", e).post(t),
        function (e) {
          (n && n(e), e.success && r("AdsPixelServerActions").updatePixels(l));
        },
        function (e) {
          (a && a(e), r("AdsPixelServerActions").receiveError(e, "editPixel"));
        },
      );
    }
    function m(e) {
      r("promiseDone")(
        o("AdsGraphAPI")
          .get(i.id)
          .object("customaudience", e)
          .get({ fields: o("AdsPixelFields").AUDIENCE_FIELDS }),
        function (t) {
          r("AdsPixelServerActions").updateAudiences(e, t);
        },
        function (e) {
          return r("AdsPixelServerActions").receiveError(e, "loadAudience");
        },
      );
    }
    function p(e) {
      var t = r("XAdsDefaultPixelControllerRouteBuilder").buildUri({
        account_id: r("AdsAccountStore").getSelectedAccountIDX(),
        domains: e,
        source: "CREATION",
      });
      new (r("AsyncTypedRequest"))()
        .setURI(t)
        .setPayloadHandler(function (e) {
          r("AdsPixelServerActions").updateDefaultPixelID(e);
        })
        .setErrorHandler(function (e) {
          return r("AdsPixelServerActions").receiveError(
            e,
            "loadDefaultPixelID",
          );
        })
        .send();
    }
    function _() {
      var e = r("AdsAccountStore").getSelectedAccountIDX(),
        t = r("XAdsPixelDefaultConversionControllerRouteBuilder").buildUri({
          account_id: e,
        });
      new (r("AsyncTypedRequest"))()
        .setURI(t)
        .setPayloadHandler(function (e) {
          r("AdsPixelServerActions").updateDefaultPromotedObject(e);
        })
        .setErrorHandler(function (e) {
          return r("AdsPixelServerActions").receiveError(
            e,
            "loadDefaultPromotedObject",
          );
        })
        .send();
    }
    function f(e) {
      r("isFalsey")(e) ||
        !/^\d+$/.test(e) ||
        r("promiseDone")(
          o("AdsGraphAPI")
            .get(i.id)
            .object("adspixel", e)
            .batched()
            .get({ fields: o("AdsPixelFields").PIXEL_FIELDS }),
          function (t) {
            var n,
              o = (n = t.name) != null ? n : "",
              a = {
                hasBAPIDomains: t.has_bapi_domains,
                id: e,
                isUnavailable: t.is_unavailable,
                lastFiredTime: t.last_fired_time,
                name: o,
                ownerBusiness: t.owner_business,
                serverLastFiredTime: t.server_last_fired_time,
              };
            (t.owner_ad_account != null &&
              (a = babelHelpers.extends({}, a, {
                ownerAdAccount: { accountID: t.owner_ad_account.account_id },
              })),
              t.owner_business != null &&
                (a = babelHelpers.extends({}, a, {
                  ownerBusiness: t.owner_business,
                })));
            var i = new (r("SignalsOptimizationSourceContainer"))(
              a.id,
            ).fromPixelRawData(a);
            r("AdsPixelServerActions").updatePixels([i]);
          },
          function (e) {
            return r("AdsPixelServerActions").receiveError(e, "loadPixel");
          },
        );
    }
    function g() {
      r("promiseDone")(
        o("AdsPixelDataManagerLoader")
          .loadPixels(r("AdsAccountStore").getSelectedAccountIDX())
          .then(o("GraphAPIPaging").allPages()),
        function (e) {
          return r("AdsPixelServerActions").updatePixels(e.data);
        },
        function (e) {
          return r("AdsPixelServerActions").receiveError(e, "loadPixels");
        },
      );
    }
    function h(e) {
      var t = e.aggregationPagingLimit,
        n = e.aggregationPagingStart,
        a = e.event,
        l = e.eventsSourceFilter,
        u = e.maxTimeRange,
        c = u === void 0 ? !0 : u,
        d = e.pixelID,
        m = e.receivingAutomaticEvents,
        p = m === void 0 ? !1 : m,
        _ = e.sanitizeURL,
        f = _ === void 0 ? !0 : _,
        g = e.shouldUnixTimestamp,
        h = g === void 0 ? !1 : g,
        y = e.statsType;
      y in r("StatsTypeToAggregationType") || s(0, 1793, y);
      var C = c
          ? o("AdsPixelStatusUtils").getStatsMaximumStartTimeForPixel()
          : o("AdsPixelStatusUtils").getStatsStartTime(),
        b = y === r("AdsPixelStatsTypes").EVENT ? l : null;
      r("promiseDone")(
        o("AdsGraphAPI")
          .get(i.id)
          .object("adspixel", d)
          .edge("stats")
          .get({
            aggregation: r("StatsTypeToAggregationType")[y],
            aggregation_paging_limit: t,
            aggregation_paging_start: n,
            date_format: h ? "U" : void 0,
            event: a,
            event_source: b,
            fields: o("AdsPixelFields").PIXEL_STATS_FIELDS,
            receiving_automatic_events: p,
            sanitize_url: f,
            start_time: C,
          }),
        function (e) {
          r("AdsPixelServerActions").updatePixelStats({
            event: a,
            eventsSourceFilter: b,
            isUnixTime: h,
            pixelID: d,
            stats: e.data,
            statsType: y,
          });
        },
        function (e) {
          (r("AdsPixelServerReceivePixelStatsErrorDataAction").dispatch(
            {
              error: e,
              event: a,
              eventsSourceFilter: b,
              pixelID: d,
              statsType: y,
            },
            { line: "357", module: "AdsPixelDataManager.js", moduleID: i.id },
          ),
            r("AdsPixelServerActions").receiveError(e, "loadStats"));
        },
      );
    }
    function y(e) {
      var t = e.maxTimeRange,
        n = t === void 0 ? !0 : t,
        a = e.pixelID,
        l = e.sanitizeURL,
        s = l === void 0 ? !0 : l,
        u = e.shouldUnixTimestamp,
        c = u === void 0 ? !1 : u,
        d = n
          ? o("AdsPixelStatusUtils").getStatsMaximumStartTimeForPixel()
          : o("AdsPixelStatusUtils").getStatsStartTime();
      return new Promise(function (e, t) {
        r("promiseDone")(
          o("AdsGraphAPI")
            .get(i.id)
            .object("adspixel", a)
            .edge("stats")
            .get({
              aggregation: "event_detection_method",
              date_format: c ? "U" : void 0,
              fields: o("AdsPixelFields").PIXEL_STATS_FIELDS,
              sanitize_url: s,
              start_time: d,
            }),
          function (t) {
            e({ stats: t.data });
          },
          function (e) {
            (r("AdsPixelServerReceivePixelStatsErrorDataAction").dispatch(
              {
                error: e,
                event: null,
                eventsSourceFilter: null,
                pixelID: a,
                statsType: null,
              },
              { line: "403", module: "AdsPixelDataManager.js", moduleID: i.id },
            ),
              r("AdsPixelServerActions").receiveError(
                e,
                "loadStatsByEventAndDetectionType",
              ),
              t(e));
          },
        );
      });
    }
    async function C(t) {
      var n = t.eventsSourceFilter,
        r = t.onProgress,
        a = t.pixelID,
        l = await o("AdsGraphAPI")
          .get(i.id)
          .object("adspixel", a)
          .edge("stats")
          .get({
            aggregation: "event_total_counts",
            date_format: "U",
            eventsSourceFilter: n,
            fields: o("AdsPixelFields").PIXEL_STATS_FIELDS,
          }),
        s = l.data;
      if (s.length !== 1) return [];
      var u = s[0].data
          .sort(function (e, t) {
            return e.count > t.count ? -1 : 1;
          })
          .slice(0, e),
        c = u.map(async function (e) {
          var t = e.value,
            l = await o("AdsGraphAPI")
              .get(i.id)
              .object("adspixel", a)
              .edge("stats")
              .get({
                aggregation: "event",
                date_format: "U",
                event: t,
                eventsSourceFilter: n,
                fields: o("AdsPixelFields").PIXEL_STATS_FIELDS,
              }),
            s = l.data;
          return (r(s), s);
        });
      return (await Promise.all(c)).flatMap(function (e) {
        return e;
      });
    }
    ((l.acceptCustomAudienceTOS = u),
      (l.createPixel = c),
      (l.editPixel = d),
      (l.loadAudience = m),
      (l.loadDefaultPixelID = p),
      (l.loadDefaultPromotedObject = _),
      (l.loadPixel = f),
      (l.loadPixels = g),
      (l.loadStats = h),
      (l.loadStatsByEventAndDetectionType = y),
      (l.loadStatsEventByEvent = C));
  },
  98,
);
