__d(
  "SignalsPixelStatsProviderPlugin",
  [
    "AsyncTypedRequest",
    "SignalsAspectStatsDos",
    "XOffsiteSignalsStatsController",
    "immutable",
    "loadObjectMapProvider",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Record({
      adAccountID: null,
      businessID: null,
      endTime: null,
      eventName: null,
      pixelID: null,
      queryType: null,
      startTime: null,
    });
    async function s(e) {
      var t = e.adAccountID,
        n = e.businessID,
        o = e.endTime,
        a = e.eventName,
        i = e.pixelID,
        l = e.queryType,
        s = e.startTime,
        u = r("XOffsiteSignalsStatsController")
          .getURIBuilder()
          .setInt("start_time", s)
          .setInt("end_time", o)
          .setEnum("query_type", l)
          .setFBID("data_source_id", i)
          .setFBID("business_id", n)
          .setInt("account_id", t)
          .setString("event_name", a)
          .getURI(),
        c = await new (r("AsyncTypedRequest"))()
          .setURI(u)
          .setMethod("GET")
          .setReadOnly(!0)
          .promisePayload();
      return new (r("SignalsAspectStatsDos"))(c.data, c.metadata);
    }
    var u = { initialState: r("loadObjectMapProvider").keyed(s, e) },
      c = u;
    l.default = c;
  },
  98,
);
