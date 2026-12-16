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
    "WAWebCustomerProfileAcquisitionSource",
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
    var e;
    function s(e, t) {
      if (!o("WAWebCustomerManagerProfileQueryPlan").isSearchQueryActive(e))
        return o("WAWebBoolFunc").returnTrue;
      var n = o("WAWebL10NAccentFold").accentFold(e.trim());
      if (n === "") return o("WAWebBoolFunc").returnFalse;
      t == null || t.prepareForQuery();
      var r = u(n),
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
        return c(e, n, a, r, o, l, t);
      };
    }
    function u(e) {
      return e.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (e) {
        var t = e.charCodeAt(0);
        return String(t - (t >= 1776 ? 1776 : 1632));
      });
    }
    function c(e, t, n, r, a, i, l) {
      var s = o("WAWebCustomerManagerChatJid").toChatJidOrNull(
          String(e.chatJid),
        ),
        u =
          s == null
            ? null
            : o("WAWebCustomerContactResolver").resolveCustomerContact(
                o("WAWebWidFactory").createWid(String(s)),
              );
      return d(u, t, n)
        ? !0
        : l != null
          ? l.matchesText(e, r, t, n) ||
            l.matchesLabels(e, u, t, n) ||
            m(a, t, n) ||
            i(e)
          : p(e, u, r, t, n) || m(a, t, n) || i(e);
    }
    function d(e, t, n) {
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
    function m(e, t, n) {
      return (e != null ? e : []).some(function (e) {
        return o("WAWebCustomerManagerSearchValueMatcher").matchesSearchValue(
          e,
          t,
          n,
        );
      });
    }
    function p(e, t, n, r, o) {
      return y(e.email, r, o) ||
        y(e.address, r, o) ||
        y(e.lastOrderDescription, r, o) ||
        y(n, r, o)
        ? !0
        : _(e.altPhoneNumbers, r, o) ||
            f(e.acquisitionSource, r, o) ||
            g(e.leadStage, r, o) ||
            h(t, String(e.chatJid), r, o);
    }
    function _(e, t, n) {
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
            return typeof e == "string" && y(e, t, n);
          })
        : o("WAWebCustomerManagerSearchValueMatcher").matchesSearchValue(
            e,
            t,
            n,
          );
    }
    function f(e, t, n) {
      var r = o(
        "WAWebCustomerProfileAcquisitionSourceNames",
      ).getProfileAcquisitionSourceLabel(
        e != null
          ? e
          : o("WAWebCustomerProfileAcquisitionSource")
              .PROFILE_ACQUISITION_SOURCE_UNKNOWN,
      );
      return r != null && y(String(r), t, n);
    }
    function g(e, t, n) {
      var r = o("WAWebLeadStage").getLeadStageFromNumber(e);
      return (
        r != null &&
        y(String(o("WAWebLeadStageNames").getLeadStageName(r)), t, n)
      );
    }
    function h(e, t, n, r) {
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
          y(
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
    function y(e, t, n) {
      return (
        e != null &&
        e !== "" &&
        o("WAWebCustomerManagerSearchValueMatcher").matchesSearchValue(e, t, n)
      );
    }
    function C(t) {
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
    function b(e, t) {
      var n = new Set();
      for (var r of t)
        for (var o of (a = e.get(r)) != null ? a : []) {
          var a,
            i = o.candidateLid;
          n.add(i);
        }
      return n;
    }
    function v(e) {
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
    ((l.createCustomerSearchQueryMatcher = s),
      (l.toCandidateLids = C),
      (l.getLeadStageContactIds = b),
      (l.getLeadStageByContactId = v));
  },
  98,
);
