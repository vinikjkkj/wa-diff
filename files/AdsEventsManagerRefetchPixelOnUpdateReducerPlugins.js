__d(
  "AdsEventsManagerRefetchPixelOnUpdateReducerPlugins",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n, r) {
          var e = n.dataSourceID,
            o = n.error,
            a = r.urlData;
          if (o != null) return t;
          var i = { businessID: a.params.businessID, pixelID: e };
          return t.set(i, t.setKeyStale(i).get(i));
        },
      },
      l = {
        reduce: function (t, n, r) {
          var e = n.dataSourceObject,
            o = r.urlData,
            a = e.dataSourceType,
            i = e.id;
          if (a !== "CRM") return t;
          var l = { businessID: o.params.businessID, pixelID: i };
          return t.set(l, t.setKeyStale(l).get(l));
        },
      };
    ((i.onFinishRefetchPixel = e), (i.onCreateRefetchCRM = l));
  },
  66,
);
