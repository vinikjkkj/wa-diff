__d(
  "WAWebSuggestedAudienceResolution",
  [
    "WAWebAudienceExpressionTypes",
    "WAWebAudienceResolver",
    "WAWebBizBroadcastsRecipientUtils",
    "WAWebSuggestedAudienceCards",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return {
        createdAtMs: Date.now(),
        lastBroadcastResult: null,
        statusResult: null,
        statusResultAtMs: null,
        statusResultStartMs: null,
        statusSourceKey: null,
      };
    }
    async function s(e, t, n) {
      var r = await Promise.all(
          e.map(function (e) {
            return m(e, t, n);
          }),
        ),
        o = new Map();
      return (
        e.forEach(function (e, t) {
          var n = r[t];
          n != null && o.set(e.id, n);
        }),
        o
      );
    }
    async function u(t, n, a) {
      if (n.heldRecipients != null)
        return {
          predicateType: null,
          recipientIds: n.heldRecipients.map(function (e) {
            return e.user;
          }),
        };
      var i = await o("WAWebSuggestedAudienceCards").resolveCardExpression(
        t,
        e(),
      );
      if (i == null)
        throw r("err")("Suggested audience " + t.id + " is unavailable");
      var l = c(i);
      a == null || a(l);
      var s = await o("WAWebAudienceResolver").resolveAudienceExpression(i);
      return {
        predicateType: l,
        recipientIds: s.map(function (e) {
          return e.split("@")[0];
        }),
      };
    }
    function c(e) {
      return e.type ===
        o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_PREDICATE
        ? e.predicateType
        : null;
    }
    function d(e) {
      return e.resolvePress != null;
    }
    async function m(e, t, n) {
      var r = null;
      try {
        var a = await o("WAWebSuggestedAudienceCards").resolveCardExpression(
          e,
          t,
        );
        if (a == null) return null;
        r = c(a);
        var i = await o("WAWebAudienceResolver").resolveAudienceExpression(a);
        return o(
          "WAWebBizBroadcastsRecipientUtils",
        ).isSuggestedAudienceCountEligible(i.length)
          ? i.length
          : null;
      } catch (t) {
        return (n == null || n(e, r), null);
      }
    }
    ((l.createSuggestedAudienceSession = e),
      (l.resolveSuggestedAudienceCounts = s),
      (l.resolveSuggestedAudienceRecipients = u),
      (l.getSuggestedAudiencePredicateType = c),
      (l.isPrecomputedSuggestedAudienceCard = d));
  },
  98,
);
