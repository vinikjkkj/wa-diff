__d(
  "adsEventsManagerLoadUserSignals",
  [
    "AdsEventsManagerDataManagerLogger",
    "AsyncTypedRequest",
    "Promise",
    "XAdsEventsManagerUserSignalsControllerRouteBuilder",
    "adsObserveRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, o) {
      var a = { data_source_type: o };
      (t.accountID != null && (a.account_id = t.accountID),
        t.businessID != null && (a.business_id = t.businessID),
        t.businessAssetGroupID != null &&
          (a.business_asset_group_id = t.businessAssetGroupID),
        t.appCursor != null && (a.app_cursor_key = t.appCursor),
        t.eventNamesCursor != null &&
          (a.event_names_cursor_key = t.eventNamesCursor),
        t.dataSetCursor != null && (a.dataset_cursor_key = t.dataSetCursor),
        t.pixelCursor != null && (a.pixel_cursor_key = t.pixelCursor),
        t.queryString != null && (a.query_string = t.queryString),
        t.pageCursor != null && (a.page_cursor_key = t.pageCursor),
        t.customConversionCursor != null &&
          (a.custom_conversion_cursor_key = t.customConversionCursor));
      var i = r("XAdsEventsManagerUserSignalsControllerRouteBuilder").buildUri(
          a,
        ),
        l = new (e || (e = n("Promise")))(function (e, t) {
          new (r("AsyncTypedRequest"))(i)
            .setPayloadHandler(function (t) {
              var n = t.app_cursor_key,
                r = t.custom_conversion_cursor_key,
                o = t.data_sources,
                a = t.dataset_cursor_key,
                i = t.event_names_cursor_key,
                l = t.page_cursor_key,
                s = t.pixel_cursor_key;
              return e({
                cursorInfo: {
                  appCursor: n,
                  customConversionCursor: r,
                  dataSetCursor: a,
                  eventNamesCursor: i,
                  pageCursor: l,
                  pixelCursor: s,
                },
                dataSources: o.map(function (e) {
                  var t = e.associated_app_details,
                    n = e.business,
                    r = e.data_source_type,
                    o = e.has_insights_permission,
                    a = e.id,
                    i = e.is_associated_with_app,
                    l = e.is_consolidated_container,
                    s = e.is_disabled,
                    u = e.is_event_names_only,
                    c = e.is_loadable_by_system_user_and_business,
                    d = e.is_onboarded_to_quality_api,
                    m = e.last_fired_time,
                    p = e.name,
                    _ = e.recorded_data_source_id,
                    f = e.recorded_data_source_name,
                    g = e.show_app_aem_v2_check_eligibility_cta;
                  return {
                    associatedAppDetails: t,
                    business:
                      n != null
                        ? { id: n.id, name: n.name, pictureURL: n.pictureURL }
                        : null,
                    dataSourceType: r,
                    hasInsightsPermission: o,
                    id: a,
                    isAssociatedWithApp: i != null ? i : !1,
                    isConsolidatedContainer: l,
                    isDisabled: s,
                    isEventNamesOnly: u,
                    isLoadableBySystemUserAndBusiness: c,
                    isOnboardedToQualityApi: d,
                    lastFiredTime: m,
                    name: p,
                    recordedDataSourceID: _,
                    recordedDataSourceName: f,
                    shouldAppAEMv2CheckEligibilityCta: g,
                  };
                }),
              });
            })
            .setErrorHandler(function (e) {
              return t(e);
            })
            .setMethod("GET")
            .setReadOnly(!0)
            .send();
        });
      return r("AdsEventsManagerDataManagerLogger").logPromise(
        l,
        "AdsEventsManagerDataManager.loadUserSignalsWithType",
      );
    }
    function u(t) {
      o("adsObserveRuntimeType").adsObserveRuntimeType(
        "events_manager_load_user_signals_key",
        "SignalsKey",
        t,
      );
      var a = [
        { cursor: t.pixelCursor, type: "PIXEL" },
        { cursor: t.appCursor, type: "APP_EVENT" },
        { cursor: t.dataSetCursor, type: "DATA_SET" },
        { cursor: t.customConversionCursor, type: "UNKNOWN" },
      ];
      a = a.filter(function (e) {
        return e.cursor !== "COMPLETED";
      });
      var i = a.map(function (e) {
          return s(t, e.type);
        }),
        l = (e || (e = n("Promise"))).all(i).then(function (e) {
          if (e == null)
            return {
              cursorInfo: {
                appCursor: null,
                customConversionCursor: null,
                dataSetCursor: null,
                eventNamesCursor: null,
                pageCursor: null,
                pixelCursor: null,
              },
              dataSources: [],
            };
          var t = {
            appCursor: null,
            customConversionCursor: null,
            dataSetCursor: null,
            eventNamesCursor: null,
            pageCursor: null,
            pixelCursor: null,
          };
          for (var n of e) {
            var r, o, a, i, l, s;
            ((t.appCursor =
              (r = t.appCursor) != null ? r : n.cursorInfo.appCursor),
              (t.customConversionCursor =
                (o = t.customConversionCursor) != null
                  ? o
                  : n.cursorInfo.customConversionCursor),
              (t.dataSetCursor =
                (a = t.dataSetCursor) != null ? a : n.cursorInfo.dataSetCursor),
              (t.eventNamesCursor =
                (i = t.eventNamesCursor) != null
                  ? i
                  : n.cursorInfo.eventNamesCursor),
              (t.pageCursor =
                (l = t.pageCursor) != null ? l : n.cursorInfo.pageCursor),
              (t.pixelCursor =
                (s = t.pixelCursor) != null ? s : n.cursorInfo.pixelCursor));
          }
          var u = e.flatMap(function (e) {
              return e.dataSources;
            }),
            c = u.sort(function (e, t) {
              var n = e.lastFiredTime == null ? 0 : e.lastFiredTime,
                r = t.lastFiredTime == null ? 0 : t.lastFiredTime;
              return r - n;
            });
          return { cursorInfo: t, dataSources: c };
        });
      return r("AdsEventsManagerDataManagerLogger").logPromise(
        l,
        "AdsEventsManagerDataManager.loadUserSignals",
      );
    }
    l.default = u;
  },
  98,
);
