__d(
  "AdsUserSignalsCreatedKeysReducerPlugins",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      reduce: function (t, n) {
        var e,
          r = n.dataSourceObject,
          o = r.id;
        return t.every(function (e) {
          var t = e.queryString;
          return t !== o;
        })
          ? (e = [
              {
                appCursor: null,
                customConversionCursor: null,
                dataSetCursor: null,
                eventNamesCursor: null,
                pageCursor: null,
                pixelCursor: null,
                queryString: o,
              },
            ]).concat.apply(e, t)
          : t;
      },
    };
    i.onCreate = e;
  },
  66,
);
