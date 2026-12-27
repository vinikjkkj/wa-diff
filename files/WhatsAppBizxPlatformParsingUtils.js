__d(
  "WhatsAppBizxPlatformParsingUtils",
  ["getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = t.logger,
        o = t.namespace,
        a = t.parser,
        i = "PARSING_NULLS";
      n.logQplEventString({
        pointName: i,
        actionType: 1,
        extraAnnotations: { namespace: o },
      });
      try {
        var l = a(e);
        return (
          n.logQplEventString({
            pointName: i,
            actionType: 2,
            extraAnnotations: { namespace: o },
          }),
          l
        );
      } catch (e) {
        var s = r("getErrorSafe")(e);
        throw (
          n.logQplEventString({
            pointName: i,
            actionType: 87,
            extraAnnotations: { namespace: o, errorMessage: s.message },
          }),
          s
        );
      }
    }
    l.parseWithLogging = e;
  },
  98,
);
