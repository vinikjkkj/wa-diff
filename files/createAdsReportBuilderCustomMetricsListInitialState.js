__d(
  "createAdsReportBuilderCustomMetricsListInitialState",
  [
    "AdsReportBuilderCustomMetricKey",
    "AdsReportBuilderCustomMetricsLoadedHelper",
    "AdsReportBuilderManageCustomMetricsDataManager",
    "LoadObject",
    "LoadObjectMap",
    "immutable",
    "mapSet",
    "promiseDone",
    "promiseLoadObjectsFromKeys",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      e(function (e) {
        return e.merge(
          r("mapSet")(t.keys, function (t) {
            return [t, e.get(t).loading()];
          }),
        );
      });
    }
    function s(e, t) {
      e(function (e) {
        return e.merge(
          r("mapSet")(t.keys, function (e) {
            return [
              e,
              r("LoadObject").withError(t.error, { creatorModuleID: i.id }),
            ];
          }),
        );
      });
    }
    function u(t) {
      return r("LoadObjectMap").createKeyed(
        function (n) {
          (e(t, { keys: n }),
            r("promiseDone")(
              r("promiseLoadObjectsFromKeys")(n, function (e) {
                return r(
                  "AdsReportBuilderManageCustomMetricsDataManager",
                ).fetch(e.scopeType, e.scopeID);
              }),
              function (e) {
                (t(function (t) {
                  return t.withMutations(function (t) {
                    e.forEach(function (e, n) {
                      var o = e.map(function (e) {
                        return r("immutable").Set.isSet(e)
                          ? e.map(function (e) {
                              return e.id;
                            })
                          : e instanceof Error
                            ? r("LoadObject").withError(e, {
                                creatorModuleID: i.id,
                              })
                            : r("LoadObject").empty({ creatorModuleID: i.id });
                      });
                      t.set(
                        r("AdsReportBuilderCustomMetricKey").hashCode(n),
                        o,
                      );
                    });
                  });
                }),
                  r("AdsReportBuilderCustomMetricsLoadedHelper")(e));
              },
              function (e) {
                s(t, { keys: n, error: e });
              },
            ));
        },
        function (e) {
          return e.getHash();
        },
      );
    }
    l.default = u;
  },
  98,
);
