__d(
  "MAIBALWIFormProposalPress",
  [
    "invariant",
    "FBLogger",
    "LWIMAIBAFormGateway",
    "MAIBALWIFormProposalForm",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = function (t, n) {
      return {
        isReplay: !1,
        result: {
          action: t,
          isRounded: !1,
          receipt: { reason: n, status: "refused" },
        },
      };
    };
    function u(e, t) {
      return (
        e != null &&
        e.status === "ok" &&
        e.field === "daily_budget" &&
        t.status === "adjusted" &&
        t.field === "daily_budget" &&
        e.clamped === e.requested &&
        t.to === e.to
      );
    }
    function c(e, t) {
      return (
        e != null &&
        e.status === "ok" &&
        (e.field === "daily_budget" ||
          e.field === "duration_days" ||
          e.field === "start_date") &&
        t.status === "adjusted" &&
        (t.field === "daily_budget" ||
          t.field === "duration_days" ||
          t.field === "start_date") &&
        e.clamped !== e.requested &&
        t.to === e.to
      );
    }
    function d(e, t, n) {
      try {
        var r = e.readField == null ? void 0 : e.readField(t);
        return typeof r == "number" ? r : n;
      } catch (e) {
        return n;
      }
    }
    function m(e, t, n) {
      try {
        var r = e.readField == null ? void 0 : e.readField(t);
        return typeof r == "string" ? r : n;
      } catch (e) {
        return n;
      }
    }
    function p(e) {
      r("FBLogger")("maiba_lwi_form_sync").mustfix(
        "A proposal apply failed %s",
        r("getErrorSafe")(e).name,
      );
    }
    var _ = new Map();
    function f(e) {
      return _.get(e);
    }
    function g(e, t, n, r, o) {
      var a = h(e, t, n, r, o);
      _.set(r, a);
      var i = function () {
        _.get(r) === a && _.delete(r);
      };
      return (a.then(i, i), a);
    }
    async function h(t, n, r, a, i) {
      var l = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        _ = l.status === "OK" ? l.gateway : null,
        f = _ == null ? void 0 : _.applyCommand;
      if (_ == null || f == null) return e(r, "FORM_NOT_RESOLVED");
      if (_.form !== t) return e(r, "STALE_FORM");
      if (n == null) return e(r, "INVALID_COMMAND");
      var g = _.getReceipt == null ? void 0 : _.getReceipt(n.field, a);
      if (g != null)
        return {
          isReplay: !0,
          result: { action: r, isRounded: !1, receipt: g },
        };
      var h = null,
        y;
      try {
        ((h = _.previewCommand == null ? void 0 : _.previewCommand(n.field, n)),
          (y = f(n.field, n, a, i)));
      } catch (t) {
        return (p(t), e(r, "INVALID_COMMAND"));
      }
      var C;
      try {
        C = await y;
      } catch (e) {
        if ((p(e), n.field === "goal")) {
          var b,
            v =
              ((b = h) == null ? void 0 : b.status) === "ok" &&
              h.field === "goal"
                ? h.display
                : { from: n.fromGoal, requested: n.toGoal, to: n.fromGoal };
          C = {
            display: v,
            field: "goal",
            from: n.fromGoal,
            reason: "COMMIT_FAILED",
            requested: n.toGoal,
            status: "committed_unsettled",
            to: m(_, n.field, n.fromGoal),
          };
        } else if (n.field === "cta") {
          var S,
            R =
              ((S = h) == null ? void 0 : S.status) === "ok" &&
              h.field === "cta"
                ? h.display
                : { from: n.fromCTA, requested: n.toCTA, to: n.fromCTA };
          C = {
            display: R,
            field: "cta",
            from: n.fromCTA,
            reason: "COMMIT_FAILED",
            requested: n.toCTA,
            status: "committed_unsettled",
            to: m(_, n.field, n.fromCTA),
          };
        } else if (
          n.field === "audience_age" ||
          n.field === "audience_custom" ||
          n.field === "audience_gender" ||
          n.field === "audience_interests" ||
          n.field === "audience_location"
        ) {
          var L,
            E =
              ((L = h) == null ? void 0 : L.status) === "ok" &&
              h.field === n.field
                ? h.display
                : { from: n.from, requested: n.to, to: n.from };
          C = {
            display: E,
            field: n.field,
            from: n.from,
            reason: "COMMIT_FAILED",
            requested: n.to,
            status: "committed_unsettled",
            to: m(_, n.field, n.from),
          };
        } else if (n.field === "daily_budget" || n.field === "duration_days") {
          var k =
              n.field === "duration_days"
                ? [n.fromDays, n.toDays]
                : [n.fromMinor, n.toMinor],
            I = k[0],
            T = k[1],
            D = {
              from: I,
              reason: "COMMIT_FAILED",
              requested: T,
              status: "committed_unsettled",
              to: d(_, n.field, I),
            };
          C =
            n.field === "duration_days"
              ? babelHelpers.extends({}, D, { field: "duration_days" })
              : babelHelpers.extends({}, D, { field: "daily_budget" });
        } else
          n.field === "start_date"
            ? (C = {
                field: "start_date",
                from: n.fromDate,
                reason: "COMMIT_FAILED",
                requested: n.toDate,
                status: "committed_unsettled",
                to: m(_, n.field, n.fromDate),
              })
            : s(0, 184319, n.field);
      }
      var x = c(h, C),
        $ = u(h, C),
        P = n.mode === "direct",
        N = { action: r, isClamped: x, isDirect: P, isRounded: $, receipt: C };
      return (
        C.status !== "refused" &&
          o("MAIBALWIFormProposalForm").rememberLWIFormProposalResult(a, N),
        { isReplay: !1, result: N }
      );
    }
    ((l.isLWIRoundingOnly = u),
      (l.isLWIClampOnly = c),
      (l.getLWIFormProposalPressInFlight = f),
      (l.applyLWIFormProposal = g));
  },
  98,
);
