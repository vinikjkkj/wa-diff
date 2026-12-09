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
        museNames: new Map(),
        namelessLiveIds: new Set(),
        newestMembershipSeq: null,
        newestReadSeq: null,
        oldestSeq: null,
        outcome: null,
        removedIds: new Set(),
        statusChanges: 0,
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
            a,
            i = n.beforeSeq,
            l = n.page,
            s = n.type,
            u = n.beforeSeq,
            c = n.page,
            y = babelHelpers.objectWithoutPropertiesLoose(n, e);
          return h(
            t,
            i,
            l,
            (o = y.memberships) != null ? o : [],
            (a = y.hostRowSeqs) != null ? a : [],
          );
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "read_failed" &&
          "beforeSeq" in n &&
          "outcome" in n
        ) {
          var C = n.beforeSeq,
            b = n.outcome;
          return d(t, C, b);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "muse_page_read" &&
          "museId" in n &&
          "page" in n
        ) {
          var v = n.museId,
            S = n.page;
          return p(t, v, S);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "live" &&
          "message" in n
        ) {
          var R = n.message;
          return m(t, R);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "live_membership" &&
          "row" in n
        ) {
          var L = n.row;
          return _(t, L);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "live_host_row" &&
          "seq" in n
        ) {
          var E = n.seq;
          return f(t, E);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "removed" &&
          "id" in n
        ) {
          var k = n.id;
          return g(t, k);
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "status_changed"
        )
          return babelHelpers.extends({}, t, {
            statusChanges: t.statusChanges + 1,
          });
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
        museNames: e.museNames,
        namelessLiveIds: e.namelessLiveIds,
        outcome: n,
        statusChanges: e.statusChanges,
      });
    }
    function m(e, t) {
      if (e.isUnavailable || e.removedIds.has(t.id)) return e;
      var n =
        t.author === "peer_agent" &&
        t.sender != null &&
        E(t.sender) == null &&
        !e.messages.some(function (e) {
          var n = e.id;
          return n === t.id;
        })
          ? new Set([].concat(Array.from(e.namelessLiveIds), [t.id]))
          : e.namelessLiveIds;
      return babelHelpers.extends({}, e, {
        messages: S(
          o(
            "WAWebHatchPeerConversationDecoder",
          ).mergeHatchPeerConversationMessages(e.messages, [t]),
          e.museNames,
          n,
        ),
        namelessLiveIds: n,
      });
    }
    function p(e, t, n) {
      var r = L(
        n.messages.flatMap(function (e) {
          var n = e.author,
            r = e.sender;
          return n === "peer_agent" && r != null && r.museId === t ? [r] : [];
        }),
      );
      if (r == null) return e;
      var o = new Map([].concat(Array.from(e.museNames), [[t, r]]));
      return babelHelpers.extends({}, e, {
        messages: S(e.messages, o, e.namelessLiveIds),
        museNames: o,
      });
    }
    function _(e, t) {
      return e.isUnavailable
        ? e
        : babelHelpers.extends({}, e, {
            memberships: o(
              "WAWebHatchPeerConversationDecoder",
            ).mergeMuseAgentChatMemberships(e.memberships, [t]),
            newestMembershipSeq: b(e.newestMembershipSeq, [t.seq]),
          });
    }
    function f(e, t) {
      return e.isUnavailable
        ? e
        : babelHelpers.extends({}, e, {
            newestMembershipSeq: b(e.newestMembershipSeq, [t]),
          });
    }
    function g(e, t) {
      if (e.removedIds.has(t)) return e;
      var n = new Set([].concat(Array.from(e.removedIds), [t]));
      return babelHelpers.extends({}, e, {
        messages: v(e.messages, n),
        removedIds: n,
      });
    }
    function h(e, t, n, r, a) {
      var i,
        l = y(e, t, n),
        s =
          n.removedIds.length > 0
            ? new Set([].concat(Array.from(e.removedIds), n.removedIds))
            : e.removedIds;
      return {
        hasMore: l ? n.hasMore : e.hasMore,
        isReading: !1,
        isUnavailable: !1,
        lastReadBeforeSeq: t,
        memberships: o(
          "WAWebHatchPeerConversationDecoder",
        ).mergeMuseAgentChatMemberships(e.memberships, r),
        messages: v(
          S(
            o(
              "WAWebHatchPeerConversationDecoder",
            ).mergeHatchPeerConversationMessages(e.messages, n.messages),
            e.museNames,
            e.namelessLiveIds,
          ),
          n.textlessIds.length > 0
            ? new Set([].concat(Array.from(s), n.textlessIds))
            : s,
        ),
        museNames: e.museNames,
        namelessLiveIds: e.namelessLiveIds,
        newestMembershipSeq: b(
          e.newestMembershipSeq,
          [].concat(
            r.map(function (e) {
              return e.seq;
            }),
            a,
          ),
        ),
        newestReadSeq: C(e.newestReadSeq, n),
        oldestSeq: l && (i = n.oldestSeq) != null ? i : e.oldestSeq,
        outcome: "ok",
        removedIds: s,
        statusChanges: e.statusChanges,
      };
    }
    function y(e, t, n) {
      var r = n.oldestSeq;
      return e.oldestSeq == null
        ? !0
        : r == null
          ? t != null
          : r <= e.oldestSeq ||
            (t == null && (e.newestReadSeq == null || r > e.newestReadSeq + 1));
    }
    function C(e, t) {
      var n = t.messages.map(function (e) {
        return e.seq;
      });
      return (
        t.oldestSeq != null && n.push(t.oldestSeq),
        e != null && n.push(e),
        n.length > 0 ? Math.max.apply(Math, n) : null
      );
    }
    function b(e, t) {
      return t.reduce(function (e, t) {
        return e == null || t > e ? t : e;
      }, e);
    }
    function v(e, t) {
      return t.size === 0
        ? e
        : e.filter(function (e) {
            return !t.has(e.id);
          });
    }
    function S(e, t, n) {
      return t.size === 0
        ? e
        : e.map(function (e) {
            return n.has(e.id) ? R(e, t) : e;
          });
    }
    function R(e, t) {
      var n = e.author,
        r = e.sender;
      if (n !== "peer_agent" || r == null || E(r) != null) return e;
      var o = r.museId == null ? null : t.get(r.museId);
      return o == null
        ? e
        : babelHelpers.extends({}, e, {
            sender: babelHelpers.extends({}, r, o),
          });
    }
    function L(e) {
      var t,
        n = (t = e.at(-1)) == null ? void 0 : t.agentName;
      if (n != null) return { agentName: n, label: null };
      var r = e
        .map(function (e) {
          var t;
          return (t = e.agentName) != null ? t : e.label;
        })
        .filter(Boolean)
        .at(-1);
      return r == null ? null : { agentName: null, label: r };
    }
    function E(e) {
      var t = e == null ? void 0 : e.agentName,
        n = e == null ? void 0 : e.label;
      return t != null
        ? { agentName: t, label: null }
        : n == null
          ? null
          : { agentName: null, label: n };
    }
    ((l.initialHatchPeerConversationState = s),
      (l.reduceHatchPeerConversation = u),
      (l.getHatchPeerConversationEarlierPage = c));
  },
  98,
);
