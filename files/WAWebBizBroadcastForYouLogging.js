__d(
  "WAWebBizBroadcastForYouLogging",
  ["WAWebBusinessBroadcastUserJourneyLogger", "WAWebWamEnumEntryPoint"],
  function (t, n, r, o, a, i, l) {
    var e = ["for_you_suggestion"],
      s = [
        o("WAWebWamEnumEntryPoint").ENTRY_POINT.DEEP_LINK,
        o("WAWebWamEnumEntryPoint").ENTRY_POINT.DEEP_LINK_CHAT_PSA,
      ],
      u = new WeakSet();
    function c(e, t) {
      var n = f(e);
      n == null ||
        u.has(e) ||
        (u.add(e),
        o(
          "WAWebBusinessBroadcastUserJourneyLogger",
        ).BusinessBroadcastUserJourneyLogger.forYouSuggestionViewed(n, t));
    }
    function d(e, t) {
      var n = f(e);
      if (n != null) {
        if (_()) {
          var r, a;
          o(
            "WAWebBusinessBroadcastUserJourneyLogger",
          ).BusinessBroadcastUserJourneyLogger.forYouCustomizeClicked(
            n,
            (r = o(
              "WAWebBusinessBroadcastUserJourneyLogger",
            ).BusinessBroadcastUserJourneyLogger.getEntryPoint()) != null
              ? r
              : t,
            (a = o(
              "WAWebBusinessBroadcastUserJourneyLogger",
            ).BusinessBroadcastUserJourneyLogger.getEntryPointDetails()) != null
              ? a
              : void 0,
          );
          return;
        }
        o(
          "WAWebBusinessBroadcastUserJourneyLogger",
        ).BusinessBroadcastUserJourneyLogger.forYouCustomizeClicked(
          n,
          t,
          "for_you_suggestion",
        );
      }
    }
    function m(e, t) {
      return async function (n) {
        var r = await t(n);
        return (
          r != null &&
            !n.aborted &&
            !_() &&
            (o(
              "WAWebBusinessBroadcastUserJourneyLogger",
            ).BusinessBroadcastUserJourneyLogger.setEntryPointDetails(e),
            n.addEventListener("abort", p, { once: !0 })),
          r
        );
      };
    }
    function p() {
      o(
        "WAWebBusinessBroadcastUserJourneyLogger",
      ).BusinessBroadcastUserJourneyLogger.dropEntryPointDetails(e);
    }
    function _() {
      var t = o(
        "WAWebBusinessBroadcastUserJourneyLogger",
      ).BusinessBroadcastUserJourneyLogger.getEntryPointDetails();
      return (
        s.includes(
          o(
            "WAWebBusinessBroadcastUserJourneyLogger",
          ).BusinessBroadcastUserJourneyLogger.getEntryPoint(),
        ) ||
        (t != null && !e.includes(t))
      );
    }
    function f(e) {
      var t;
      return (t = e.creationAttribution) == null ? void 0 : t.forYouSegment;
    }
    ((l.logForYouSuggestionViewed = c),
      (l.logForYouCustomizeClicked = d),
      (l.withForYouEntryPointDetails = m),
      (l.endForYouEntryPointDetails = p));
  },
  98,
);
