__d(
  "WAWebLogBizBroadcastAudienceDuplicateCheck",
  [
    "WALogger",
    "WAWebBizBroadcastAudienceFailureKind",
    "WAWebBusinessBroadcastUserJourneyLogger",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new Set(),
      c = new Set();
    function d(t, n, r) {
      n.catch(function (n) {
        return (
          u.has(t) ||
            (u.add(t),
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:audience] Duplicate audience check failed at ",
                  ": ",
                  "",
                ])),
              t,
              o(
                "WAWebBizBroadcastAudienceFailureKind",
              ).getAudienceFailureKindForLogging(n),
            )),
          { status: "unavailable" }
        );
      })
        .then(function (e) {
          return o(
            "WAWebBusinessBroadcastUserJourneyLogger",
          ).BusinessBroadcastUserJourneyLogger.coreAudienceDuplicateCheck(
            t,
            e,
            r,
          );
        })
        .catch(function (e) {
          c.has(t) ||
            (c.add(t),
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:audience] Could not log the duplicate audience check at ",
                  ": ",
                  "",
                ])),
              t,
              o(
                "WAWebBizBroadcastAudienceFailureKind",
              ).getAudienceFailureKindForLogging(e),
            ));
        });
    }
    l.logCoreAudienceDuplicateCheck = d;
  },
  98,
);
