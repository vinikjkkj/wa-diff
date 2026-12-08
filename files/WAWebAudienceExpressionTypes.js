__d(
  "WAWebAudienceExpressionTypes",
  [],
  function (t, n, r, o, a, i) {
    var e = "EXPLICIT",
      l = "PREDICATE",
      s = "LABEL",
      u = "CHATTED_RECENTLY",
      c = "NOT_MESSAGED_RECENTLY",
      d = "ALL_CONTACTS";
    function m(t) {
      var n;
      return (
        t != null &&
        t.type === e &&
        ((n = t.params) == null ? void 0 : n.retiredFromLabelID) != null
      );
    }
    function p(t) {
      return { type: e, userJids: t };
    }
    function _(e) {
      return { params: { labelIds: e }, predicateType: s, type: l };
    }
    function f(e) {
      if (e.type === l && e.predicateType === s) {
        var t, n;
        return (t = (n = e.params) == null ? void 0 : n.labelIds) != null
          ? t
          : [];
      }
      return [];
    }
    function g(e, t) {
      var n, r;
      return (
        e.type === l &&
        e.predicateType === s &&
        ((n =
          (r = e.params) == null || (r = r.labelIds) == null
            ? void 0
            : r.includes(t)) != null
          ? n
          : !1)
      );
    }
    function h(e) {
      var t,
        n = (t = e.broadcastMetadata) == null ? void 0 : t.audienceExpression;
      return n != null && n.type === l ? n : null;
    }
    function y(e) {
      return h(e) != null;
    }
    function C(e) {
      return JSON.stringify(e);
    }
    function b(t) {
      try {
        var n = JSON.parse(t);
        if ((n == null ? void 0 : n.type) === e) {
          var r,
            o = (r = n.params) == null ? void 0 : r.retiredFromLabelID;
          return typeof o == "string" && o !== ""
            ? { params: { retiredFromLabelID: o }, type: e, userJids: [] }
            : Array.isArray(n.userJids)
              ? p(n.userJids)
              : null;
        }
        return (n == null ? void 0 : n.type) === l && n.predicateType != null
          ? { params: n.params, predicateType: n.predicateType, type: l }
          : null;
      } catch (e) {
        return null;
      }
    }
    var v = p([]);
    ((i.EXPRESSION_TYPE_EXPLICIT = e),
      (i.EXPRESSION_TYPE_PREDICATE = l),
      (i.PREDICATE_TYPE_LABEL = s),
      (i.PREDICATE_TYPE_CHATTED_RECENTLY = u),
      (i.PREDICATE_TYPE_NOT_MESSAGED_RECENTLY = c),
      (i.PREDICATE_TYPE_ALL_CONTACTS = d),
      (i.isRetiredInboxListAudience = m),
      (i.createExplicitExpression = p),
      (i.createLabelPredicateExpression = _),
      (i.getLabelIdsFromExpression = f),
      (i.expressionUsesLabel = g),
      (i.getPredicateExpressionFromChat = h),
      (i.isPredicateAudience = y),
      (i.serializeAudienceExpression = C),
      (i.parseAudienceExpressionJson = b),
      (i.DEFAULT_AUDIENCE_EXPRESSION = v));
  },
  66,
);
