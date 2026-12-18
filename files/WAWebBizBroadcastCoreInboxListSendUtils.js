__d(
  "WAWebBizBroadcastCoreInboxListSendUtils",
  ["WAWebAudienceExpressionTypes", "WAWebBizBroadcastRecipientLimitCommon"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.currentEligibleLids,
        n = e.listId,
        r = e.originalRuleJson,
        a = e.savedRecipientLids;
      if (n === "" || r == null || a == null || t == null || !s(r, n))
        return !1;
      var i = new Set(
          a.map(function (e) {
            return e.toString();
          }),
        ),
        l = new Set(
          t.map(function (e) {
            return e.toString();
          }),
        );
      return (
        l.size >= o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS &&
        i.size === l.size &&
        Array.from(l).every(function (e) {
          return i.has(e);
        })
      );
    }
    function s(e, t) {
      try {
        var n = JSON.parse(e);
        if (
          (n == null ? void 0 : n.type) !==
            o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_PREDICATE ||
          n.predicateType !==
            o("WAWebAudienceExpressionTypes").PREDICATE_TYPE_LABEL
        )
          return !1;
        var r = n.excludedJids,
          a = n.params,
          i = a == null ? void 0 : a.labelIds;
        return (
          Array.isArray(i) &&
          i.length === 1 &&
          i[0] === t &&
          (r === void 0 || (Array.isArray(r) && r.length === 0)) &&
          u(e, n, a)
        );
      } catch (e) {
        return !1;
      }
    }
    function u(e, t, n) {
      if (
        Object.keys(t).length !== (t.excludedJids === void 0 ? 3 : 4) ||
        Object.keys(n).length !== 1
      )
        return !1;
      var r = e.replace(/\"(?:[^\"\\]|\\.)*\"|[\t\n\r ]+/g, function (e) {
        return e.startsWith('"') ? e : "";
      });
      return r === JSON.stringify(t);
    }
    function c(e, t) {
      var n = e.broadcastJid,
        r = e.listId,
        o = e.snapshot;
      if (
        t.isPro ||
        t.broadcastJid !== n ||
        r.trim() === "" ||
        !s(JSON.stringify(t.audienceExpression), r) ||
        !d(o, t.recipients, t.limit)
      )
        return null;
      var a = [].concat(o.recipientLids);
      return {
        broadcastJid: n,
        listId: r,
        snapshot: babelHelpers.extends({}, o, { recipientLids: a }),
      };
    }
    function d(e, t, n) {
      var r = e.limit,
        a = e.needsCapConfirmation,
        i = e.recipientLids;
      if (
        a !== !1 ||
        !Number.isSafeInteger(r) ||
        r !== n ||
        i.length < o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS ||
        i.length > r ||
        t.length !== i.length
      )
        return !1;
      var l = new Set(
        i.map(function (e) {
          return e.toString();
        }),
      );
      return t.every(function (e) {
        return e.isLid() && e.device == null && l.delete(e.toString());
      });
    }
    function m(e, t) {
      if (
        e == null ||
        !Number.isSafeInteger(t) ||
        t < o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS
      )
        return null;
      var n = new Map();
      for (var r of e) {
        var a = r.lastChatTimestamp,
          i = r.lid,
          l = i.toString(),
          s = f(a),
          u = n.get(l);
        (u == null || s > u.timestamp) && n.set(l, { lid: i, timestamp: s });
      }
      if (n.size < o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS)
        return null;
      var c = Array.from(n.entries())
        .sort(function (e, t) {
          var n = e[0],
            r = e[1],
            o = t[0],
            a = t[1];
          return r.timestamp !== a.timestamp
            ? a.timestamp - r.timestamp
            : n < o
              ? -1
              : +(n > o);
        })
        .slice(0, t)
        .map(function (e) {
          var t = e[1].lid;
          return t;
        });
      return {
        eligibleCount: n.size,
        snapshot: {
          limit: t,
          needsCapConfirmation: n.size > t,
          recipientLids: c,
        },
      };
    }
    function p(e, t, n) {
      var r = m(t, n);
      if (r == null) return "unavailable";
      var o = r.snapshot,
        a = new Set(
          e.recipientLids.map(function (e) {
            return e.toString();
          }),
        );
      return e.limit === o.limit &&
        e.needsCapConfirmation === o.needsCapConfirmation &&
        e.recipientLids.length === o.recipientLids.length &&
        o.recipientLids.every(function (e) {
          return a.has(e.toString());
        })
        ? "ready"
        : "review_required";
    }
    function _(e, t, n) {
      if (e == null || t == null || !Number.isSafeInteger(n)) return null;
      var r = e.recipientLids,
        a = new Set(
          t.map(function (e) {
            return e.toString();
          }),
        );
      return r.length >=
        o("WAWebBizBroadcastRecipientLimitCommon").MIN_RECIPIENTS &&
        Number.isSafeInteger(e.limit) &&
        r.length <= Math.min(e.limit, n) &&
        new Set(
          r.map(function (e) {
            return e.toString();
          }),
        ).size === r.length &&
        r.every(function (e) {
          return a.has(e.toString());
        })
        ? r
        : null;
    }
    function f(e) {
      return e != null && Number.isFinite(e) ? e : Number.NEGATIVE_INFINITY;
    }
    ((l.canReuseCoreInboxListAudience = e),
      (l.getCoreInboxListReviewPick = c),
      (l.planCoreInboxListRecipients = m),
      (l.revalidateCoreInboxListReview = p),
      (l.getCoreInboxListResumeRecipients = _));
  },
  98,
);
