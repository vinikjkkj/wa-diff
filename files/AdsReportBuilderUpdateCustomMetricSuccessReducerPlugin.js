__d(
  "AdsReportBuilderUpdateCustomMetricSuccessReducerPlugin",
  [
    "AdsDataAtom",
    "AdsReportBuilderCustomMetricRecord",
    "AdsReportBuilderEntryPointEventSources",
    "AdsReportBuilderRefreshTableAction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: function (n, a) {
          var t = n.get(a.id),
            l = a.creationTime,
            s = a.creator,
            u = a.deletionTime,
            c = a.deletor,
            d = a.description,
            m = a.format_type,
            p = a.formula,
            _ = a.id,
            f = a.metricType,
            g = a.name,
            h = a.permissionType,
            y = a.savedReportID,
            C = a.scopeID,
            b = a.scopeType,
            v = a.supportAttributionWindow,
            S = a.supportInlineAttributionWindow,
            R = o(
              "AdsReportBuilderCustomMetricRecord",
            ).makeAdsReportBuilderCustomMetricRecord({
              creationTime: l,
              creator: s,
              deletionTime: u,
              deletor: c,
              description: d,
              format_type: m,
              formula: p,
              id: _,
              metricType: f,
              name: g,
              permissionType: h,
              savedReportID: y,
              scopeID: C,
              scopeType: b,
              supportAttributionWindow: v,
              supportInlineAttributionWindow: S,
            });
          return (
            R.formula !== (t == null ? void 0 : t.formula) &&
              (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  r("AdsReportBuilderRefreshTableAction").dispatch(
                    {
                      eventSource: r("AdsReportBuilderEntryPointEventSources")
                        .REFRESH_ON_UPDATE_CUSTOM_METRICS,
                    },
                    {
                      line: "69",
                      module:
                        "AdsReportBuilderUpdateCustomMetricSuccessReducerPlugin.js",
                      moduleID: i.id,
                    },
                  );
                },
              ),
            n.set(a.id, R)
          );
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
