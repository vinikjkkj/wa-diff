__d(
  "AdsDestinationWebsiteDestinationDataLoadedReducerPlugin",
  ["AdsDestinationTypes", "LoadObject", "WebsiteDestinationDataStoreKey"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = [e];
      return (
        t &&
          t.type === r("AdsDestinationTypes").EVENT &&
          t.event_ticket_uri != null &&
          t.event_ticket_uri !== "" &&
          t.id != null &&
          t.id !== "" &&
          n.push(
            new (r("WebsiteDestinationDataStoreKey"))({
              websiteURL: t.event_ticket_uri,
              minHeight: e.minHeight,
              minWidth: e.minWidth,
            }),
          ),
        n
      );
    }
    var s = {
        reduce: function (n, o) {
          var t = o.data,
            a = t.destinationData,
            l = t.key;
          return e(l, a).reduce(function (e, t) {
            return e.set(
              t,
              r("LoadObject").withValue(a, { creatorModuleID: i.id }),
            );
          }, n);
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
