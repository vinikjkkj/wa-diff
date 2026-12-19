__d(
  "cometAsyncFetch",
  ["getCometAsyncFetchResponse"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = t != null ? t : { data: {}, method: "GET" };
      return r("getCometAsyncFetchResponse")(e, n).then(function (e) {
        return n.getFullPayload === !0
          ? e == null
            ? void 0
            : e.getFullResponsePayload()
          : e == null
            ? void 0
            : e.getResponsePayload();
      });
    }
    l.default = e;
  },
  98,
);
