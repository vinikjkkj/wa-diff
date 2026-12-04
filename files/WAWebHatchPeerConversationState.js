__d(
  "WAWebHatchPeerConversationState",
  ["WAWebHatchPeerConversationDecoder"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["type", "beforeSeq", "page"];
    function s() {
      return {
        hasMore: !1,
        isReading: !0,
        isUnavailable: !1,
        lastReadBeforeSeq: null,
        memberships: [],
        messages: [],
        newestMembershipSeq: null,
        newestReadSeq: null,
        oldestSeq: null,
        outcome: null,
        removedIds: new Set(),
      };
    }
    function u(t, n) {
      return (function (n) {
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "read_started" &&
          "beforeSeq" in n
        ) {
          var r = n.beforeSeq;
          return babelHelpers.extends({}, t, {
            isReading: !0,
            lastReadBeforeSeq: r,
          });
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "page_read" &&
          "beforeSeq" in n &&
          "page" in n
        ) {
          var o,
            a = n.beforeSeq,
            i = n.page,
            l = n.type,
            s = n.beforeSeq,
            u = n.page,
            c = babelHelpers.objectWithoutPropertiesLoose(n, e);
          return f(t, a, i, (o = c.memberships) != null ? o : []);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "read_failed" &&
          "beforeSeq" in n &&
          "outcome" in n
        ) {
          var g = n.beforeSeq,
            h = n.outcome;
          return d(t, g, h);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "live" &&
          "message" in n
        ) {
          var y = n.message;
          return m(t, y);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "live_membership" &&
          "row" in n
        ) {
          var C = n.row;
          return p(t, C);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "removed" &&
          "id" in n
        ) {
          var b = n.id;
          return _(t, b);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      })(n);
    }
    function c(e) {
      return e.hasMore ? e.oldestSeq : null;
    }
    function d(e, t, n) {
      var r = t == null && n === "not_found",
        o = r ? s() : e;
      return babelHelpers.extends({}, o, {
        isReading: !1,
        isUnavailable: e.isUnavailable || r,
        lastReadBeforeSeq: t,
        outcome: n,
      });
    }
    function m(e, t) {
      return e.isUnavailable || e.removedIds.has(t.id)
        ? e
        : babelHelpers.extends({}, e, {
            messages: o(
              "WAWebHatchPeerConversationDecoder",
            ).mergeHatchPeerConversationMessages(e.messages, [t]),
          });
    }
    function p(e, t) {
      return e.isUnavailable
        ? e
        : babelHelpers.extends({}, e, {
            memberships: o(
              "WAWebHatchPeerConversationDecoder",
            ).mergeMuseAgentChatMemberships(e.memberships, [t]),
            newestMembershipSeq: y(e.newestMembershipSeq, [t]),
          });
    }
    function _(e, t) {
      if (e.removedIds.has(t)) return e;
      var n = new Set([].concat(Array.from(e.removedIds), [t]));
      return babelHelpers.extends({}, e, {
        messages: C(e.messages, n),
        removedIds: n,
      });
    }
    function f(e, t, n, r) {
      var a,
        i = g(e, t, n),
        l =
          n.removedIds.length > 0
            ? new Set([].concat(Array.from(e.removedIds), n.removedIds))
            : e.removedIds;
      return {
        hasMore: i ? n.hasMore : e.hasMore,
        isReading: !1,
        isUnavailable: !1,
        lastReadBeforeSeq: t,
        memberships: o(
          "WAWebHatchPeerConversationDecoder",
        ).mergeMuseAgentChatMemberships(e.memberships, r),
        messages: C(
          o(
            "WAWebHatchPeerConversationDecoder",
          ).mergeHatchPeerConversationMessages(e.messages, n.messages),
          n.textlessIds.length > 0
            ? new Set([].concat(Array.from(l), n.textlessIds))
            : l,
        ),
        newestMembershipSeq:
          t == null ? y(e.newestMembershipSeq, r) : e.newestMembershipSeq,
        newestReadSeq: h(e.newestReadSeq, n),
        oldestSeq: i && (a = n.oldestSeq) != null ? a : e.oldestSeq,
        outcome: "ok",
        removedIds: l,
      };
    }
    function g(e, t, n) {
      var r = n.oldestSeq;
      return e.oldestSeq == null
        ? !0
        : r == null
          ? t != null
          : r <= e.oldestSeq ||
            (t == null && (e.newestReadSeq == null || r > e.newestReadSeq + 1));
    }
    function h(e, t) {
      var n = t.messages.map(function (e) {
        return e.seq;
      });
      return (
        t.oldestSeq != null && n.push(t.oldestSeq),
        e != null && n.push(e),
        n.length > 0 ? Math.max.apply(Math, n) : null
      );
    }
    function y(e, t) {
      return t.reduce(function (e, t) {
        var n = t.seq;
        return e == null || n > e ? n : e;
      }, e);
    }
    function C(e, t) {
      return t.size === 0
        ? e
        : e.filter(function (e) {
            return !t.has(e.id);
          });
    }
    ((l.initialHatchPeerConversationState = s),
      (l.reduceHatchPeerConversation = u),
      (l.getHatchPeerConversationEarlierPage = c));
  },
  98,
);
