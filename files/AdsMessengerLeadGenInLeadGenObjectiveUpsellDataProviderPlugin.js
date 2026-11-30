__d(
  "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataProviderPlugin",
  [
    "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataLoadedAction",
    "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataManager",
    "LoadObjectMap",
    "promiseDone",
    "promiseLoadObjects",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: function (t) {
          return r("LoadObjectMap").createKeyed(
            function (e) {
              var t = new Map();
              (e.forEach(function (e) {
                return t.set(
                  e,
                  r(
                    "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataManager",
                  ).getEligibility(e.pageID, e.accountID),
                );
              }),
                r("promiseDone")(r("promiseLoadObjects")(t), function (e) {
                  r(
                    "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataLoadedAction",
                  ).dispatch(
                    { upsell_eligibility: e },
                    {
                      line: "61",
                      module:
                        "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataProviderPlugin.js",
                      moduleID: i.id,
                    },
                  );
                }));
            },
            function (e) {
              return e.accountID + "_" + e.pageID;
            },
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
