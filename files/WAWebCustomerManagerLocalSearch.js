__d(
  "WAWebCustomerManagerLocalSearch",
  [
    "WAJids",
    "WALogger",
    "WAWebBoolFunc",
    "WAWebCustomerContactResolver",
    "WAWebCustomerManagerChatJid",
    "WAWebCustomerManagerProfileQueryPlan",
    "WAWebCustomerManagerSearchValueMatcher",
    "WAWebCustomerProfileAcquisitionSourceNames",
    "WAWebL10NAccentFold",
    "WAWebLabelCollection",
    "WAWebLeadStage",
    "WAWebLeadStageNames",
    "WAWebPhoneNumberSearch",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t, n, r) {
      return c(t, !1)(e, n, r);
    }
    function u(e, t) {
      return c(e, !0, t);
    }
    function c(e, t, n) {
      if (!o("WAWebCustomerManagerProfileQueryPlan").isSearchQueryActive(e))
        return o("WAWebBoolFunc").returnTrue;
      n == null || n.prepareForQuery();
      var r = o("WAWebL10NAccentFold").accentFold(e.trim()),
        a = o("WAWebPhoneNumberSearch").numberSearch(r) || null,
        i = o(
          "WAWebCustomerManagerSearchValueMatcher",
        ).createCustomerDateMatcher(r, a, t);
      return function (e, t, o) {
        return d(e, r, a, t, o, i, n);
      };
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
      return (u == null ? void 0 : u.searchMatchExact(t, n)) != null
        ? !0
        : l != null
          ? l.matchesText(e, r, t, n) ||
            l.matchesLabels(e, u, t, n) ||
            m(a, t, n) ||
            l.matchesDates(e, t, n)
          : p(e, u, r, t, n) || m(a, t, n) || i(e);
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
      var r =
        e == null
          ? null
          : o(
              "WAWebCustomerProfileAcquisitionSourceNames",
            ).getProfileAcquisitionSourceLabel(e);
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
    ((l.matchesCustomerSearchQuery = s),
      (l.createCustomerSearchQueryMatcher = u),
      (l.toCandidateLids = C),
      (l.getLeadStageContactIds = b),
      (l.getLeadStageByContactId = v));
  },
  98,
);
