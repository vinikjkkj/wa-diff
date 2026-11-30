__d(
  "AdsValidOptimizationSubEventsDataProviderPlugin",
  [
    "AdsValidOptimizationSubEventsLoadedAction",
    "AsyncRequest",
    "LoadObjectMap",
    "mapSet",
    "promiseDone",
    "promiseLoadObjectsFromKeys",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")(
      "XAdsValidOptimizationSubEventsPerObjectiveAsyncControllerRouteBuilder",
    ).__setRef("AdsValidOptimizationSubEventsDataProviderPlugin");
    function s(e, t) {
      e(function (e) {
        return e.merge(
          r("mapSet")(t.accountIDs, function (t) {
            return [t, e.get(t).loading()];
          }),
        );
      });
    }
    var u = {
      initialState: function (t) {
        return r("LoadObjectMap").create(function (e) {
          (s(t, { accountIDs: e }),
            r("promiseDone")(
              r("promiseLoadObjectsFromKeys")(e, c),
              function (e) {
                r("AdsValidOptimizationSubEventsLoadedAction").dispatch(
                  { valid_optimization_sub_events: e },
                  {
                    line: "60",
                    module:
                      "AdsValidOptimizationSubEventsDataProviderPlugin.js",
                    moduleID: i.id,
                  },
                );
              },
            ));
        });
      },
    };
    async function c(t) {
      var n = await e.load(),
        o = n.buildUri({ act: t });
      return new (r("AsyncRequest"))()
        .setURI(o)
        .setMethod("GET")
        .setReadOnly(!0)
        .exec()
        .then(function (e) {
          return e.payload;
        });
    }
    var d = u;
    l.default = d;
  },
  98,
);
