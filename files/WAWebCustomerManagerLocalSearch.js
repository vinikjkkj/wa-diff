__d(
  "WAWebCustomerManagerLocalSearch",
  [
    "WAJids",
    "WALogger",
    "WAWebBoolFunc",
    "WAWebContactGetters",
    "WAWebCustomerContactResolver",
    "WAWebCustomerManagerChatJid",
    "WAWebCustomerManagerContactName",
    "WAWebCustomerManagerProfileQueryPlan",
    "WAWebCustomerManagerSearchValueMatcher",
    "WAWebCustomerProfileAcquisitionSourceNames",
    "WAWebFrontendContactGetters",
    "WAWebL10NAccentFold",
    "WAWebLabelCollection",
    "WAWebLeadStage",
    "WAWebLeadStageNames",
    "WAWebPhoneNumberSearch",
    "WAWebSearchMatchStrategies",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        /(?:[\x2D\u058A\u05BE\u1400\u1806\u2010-\u2015\u2212\u2E17\u2E1A\u2E3A\u2E3B\u2E40\u2E5D\u301C\u3030\u30A0\uFE31\uFE32\uFE58\uFE63\uFF0D]|\uD803[\uDD6E\uDEAD])/g;
    function u(e, t) {
      if (!o("WAWebCustomerManagerProfileQueryPlan").isSearchQueryActive(e))
        return o("WAWebBoolFunc").returnTrue;
      var n = o("WAWebL10NAccentFold").accentFold(e.trim());
      if (n === "") return o("WAWebBoolFunc").returnFalse;
      t == null || t.prepareForQuery();
      var r = c(n).replace(s, "-"),
        a = o("WAWebPhoneNumberSearch").numberSearch(r) || null,
        i = /^[0-9]+$/.test(r) ? r : n,
        l =
          t == null
            ? o(
                "WAWebCustomerManagerSearchValueMatcher",
              ).createCustomerDateMatcher(i, a, !0)
            : function (e) {
                return t.matchesDates(e, i, a);
              };
      return function (e, r, o) {
        return d(e, n, a, r, o, l, t);
      };
    }
    function c(e) {
      return e.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (e) {
        var t = e.charCodeAt(0);
        return String(t - (t >= 1776 ? 1776 : 1632));
      });
    }
    function d(e, t, n, r, a, i, l) {
      var s = o("WAWebCustomerManagerChatJid").toChatJidOrNull(
          String(e.chatJid),
        ),
        u =
          s == null
            ? null
            : o("WAWebCustomerContactResolver").resolveCustomerContact(
                o("WAWebWidFactory").createWid(String(s)),
              );
      return m(u, t, n)
        ? !0
        : l != null
          ? l.matchesText(e, r, t, n) ||
            l.matchesLabels(e, u, t, n) ||
            p(a, t, n) ||
            i(e)
          : _(e, u, r, t, n) || p(a, t, n) || i(e);
    }
    function m(e, t, n) {
      if (e == null) return !1;
      if (e.searchMatchExact(t, n) != null) return !0;
      var r = o("WAWebFrontendContactGetters").getFormattedUserAndType(e),
        a = r.displayName,
        i = r.type,
        l = o("WAWebCustomerManagerContactName").resolveCustomerManagerName({
          displayName: a,
          notifyName: o("WAWebContactGetters").getNotifyName(e),
          type: i,
        });
      return (
        l != null &&
        o("WAWebSearchMatchStrategies").substringMatch(
          o("WAWebL10NAccentFold").accentFold(l),
          t,
        ) != null
      );
    }
    function p(e, t, n) {
      return (e != null ? e : []).some(function (e) {
        return o("WAWebCustomerManagerSearchValueMatcher").matchesSearchValue(
          e,
          t,
          n,
        );
      });
    }
    function _(e, t, n, r, o) {
      return C(e.email, r, o) ||
        C(e.address, r, o) ||
        C(e.lastOrderDescription, r, o) ||
        C(n, r, o)
        ? !0
        : f(e.altPhoneNumbers, r, o) ||
            g(e.acquisitionSource, r, o) ||
            h(e.leadStage, r, o) ||
            y(t, String(e.chatJid), r, o);
    }
    function f(e, t, n) {
      if (e == null || e === "") return !1;
      var r;
      try {
        r = JSON.parse(e);
      } catch (r) {
        return o("WAWebCustomerManagerSearchValueMatcher").matchesSearchValue(
          e,
          t,
          n,
        );
      }
      return Array.isArray(r)
        ? r.some(function (e) {
            return typeof e == "string" && C(e, t, n);
          })
        : o("WAWebCustomerManagerSearchValueMatcher").matchesSearchValue(
            e,
            t,
            n,
          );
    }
    function g(e, t, n) {
      var r =
        e != null
          ? o(
              "WAWebCustomerProfileAcquisitionSourceNames",
            ).getProfileAcquisitionSourceLabel(e)
          : o(
              "WAWebCustomerProfileAcquisitionSourceNames",
            ).getAcquisitionSourceCellLabel(null);
      return r != null && C(String(r), t, n);
    }
    function h(e, t, n) {
      var r = o("WAWebLeadStage").getLeadStageFromNumber(e);
      return (
        r != null &&
        C(String(o("WAWebLeadStageNames").getLeadStageName(r)), t, n)
      );
    }
    function y(e, t, n, r) {
      var a,
        i = new Set(
          [].concat(
            (a = e == null ? void 0 : e.labels) != null ? a : [],
            o("WAWebCustomerContactResolver").resolveCustomerLabelIds(t),
          ),
        );
      for (var l of i) {
        var s;
        if (
          C(
            (s = o("WAWebLabelCollection").LabelCollection.get(l)) == null
              ? void 0
              : s.name,
            n,
            r,
          )
        )
          return !0;
      }
      return !1;
    }
    function C(e, t, n) {
      return (
        e != null &&
        e !== "" &&
        o("WAWebCustomerManagerSearchValueMatcher").matchesSearchValue(e, t, n)
      );
    }
    function b(t) {
      if (t == null) return null;
      var n = [];
      for (var r of t) {
        var a = o("WAJids").validateLidUserJid(r);
        if (
          a != null &&
          (n.push(a),
          n.length ===
            o("WAWebCustomerManagerProfileQueryPlan").MAX_CANDIDATE_LIDS)
        ) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[CustomerManager] local search reached the candidate cap of ",
                  " contacts; candidates truncated",
                ])),
              o("WAWebCustomerManagerProfileQueryPlan").MAX_CANDIDATE_LIDS,
            )
            .sendLogs("customer_manager_search_candidates_truncated");
          break;
        }
      }
      return n;
    }
    function v(e, t) {
      var n = new Set();
      for (var r of t)
        for (var o of (a = e.get(r)) != null ? a : []) {
          var a,
            i = o.candidateLid;
          n.add(i);
        }
      return n;
    }
    function S(e) {
      var t = new Map();
      for (var n of e) {
        var r = n[0],
          o = n[1];
        for (var a of o) {
          var i = a.candidateLid;
          t.set(i, r);
        }
      }
      return t;
    }
    ((l.createCustomerSearchQueryMatcher = u),
      (l.toCandidateLids = b),
      (l.getLeadStageContactIds = v),
      (l.getLeadStageByContactId = S));
  },
  98,
);
