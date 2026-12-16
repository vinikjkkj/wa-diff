__d(
  "WAWebCommsE2ESmaxOutgoingInterceptor",
  ["WAWap"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
      return function (a) {
        try {
          t(e(o("WAWap").encodeStanza(a)));
        } catch (e) {
          return (n(e), r === !0 ? [] : void 0);
        }
        return [];
      };
    }
    l.createOutgoingInterceptor = e;
  },
  98,
);
