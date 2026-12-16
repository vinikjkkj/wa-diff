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
    function m(e, t) {
      try {
        var n = e.readField == null ? void 0 : e.readField("duration_days");
        return typeof n == "number" || n === "continuous" ? n : t;
      } catch (e) {
        return t;
      }
    }
    function p(e, t, n) {
      try {
        var r = e.readField == null ? void 0 : e.readField(t);
        return typeof r == "string" ? r : n;
      } catch (e) {
        return n;
      }
    }
    function _(e) {
      r("FBLogger")("maiba_lwi_form_sync").mustfix(
        "A proposal apply failed %s",
        r("getErrorSafe")(e).name,
      );
    }
    var f = new Map();
    function g(e) {
      return f.get(e);
    }
    function h(e, t, n, r, o, a) {
      a === void 0 && (a = null);
      var i = y(e, t, n, r, o, a);
      f.set(r, i);
      var l = function () {
        f.get(r) === i && f.delete(r);
      };
      return (i.then(l, l), i);
    }
    async function y(t, n, r, a, i, l) {
      var f = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        g = f.status === "OK" ? f.gateway : null,
        h = g == null ? void 0 : g.applyCommand;
      if (g == null || h == null) return e(r, "FORM_NOT_RESOLVED");
      if (g.form !== t) return e(r, "STALE_FORM");
      if (n == null) return e(r, "INVALID_COMMAND");
      var y = g.getReceipt == null ? void 0 : g.getReceipt(n.field, a);
      if (y != null)
        return {
          isReplay: !0,
          result: { action: r, isRounded: !1, receipt: y },
        };
      var C = null,
        b;
      try {
        ((C = g.previewCommand == null ? void 0 : g.previewCommand(n.field, n)),
          (b = h(n.field, n, a, i, l)));
      } catch (t) {
        return (_(t), e(r, "INVALID_COMMAND"));
      }
      var v;
      try {
        v = await b;
      } catch (e) {
        if ((_(e), n.field === "goal")) {
          var S,
            R =
              ((S = C) == null ? void 0 : S.status) === "ok" &&
              C.field === "goal"
                ? C.display
                : { from: n.fromGoal, requested: n.toGoal, to: n.fromGoal };
          v = {
            display: R,
            field: "goal",
            from: n.fromGoal,
            reason: "COMMIT_FAILED",
            requested: n.toGoal,
            status: "committed_unsettled",
            to: p(g, n.field, n.fromGoal),
          };
        } else if (n.field === "cta") {
          var L,
            E =
              ((L = C) == null ? void 0 : L.status) === "ok" &&
              C.field === "cta"
                ? C.display
                : { from: n.fromCTA, requested: n.toCTA, to: n.fromCTA };
          v = {
            display: E,
            field: "cta",
            from: n.fromCTA,
            reason: "COMMIT_FAILED",
            requested: n.toCTA,
            status: "committed_unsettled",
            to: p(g, n.field, n.fromCTA),
          };
        } else if (n.field === "audience_advantage_plus") {
          var k = p(g, n.field, n.from);
          v = {
            display: { from: n.from, requested: n.to, to: k },
            field: "audience_advantage_plus",
            from: n.from,
            reason: "COMMIT_FAILED",
            requested: n.to,
            status: "committed_unsettled",
            to: k,
          };
        } else if (
          n.field === "audience_age" ||
          n.field === "audience_custom" ||
          n.field === "audience_gender" ||
          n.field === "audience_interests" ||
          n.field === "audience_location"
        ) {
          var I,
            T =
              ((I = C) == null ? void 0 : I.status) === "ok" &&
              C.field === n.field
                ? C.display
                : { from: n.from, requested: n.to, to: n.from };
          v = {
            display: T,
            field: n.field,
            from: n.from,
            reason: "COMMIT_FAILED",
            requested: n.to,
            status: "committed_unsettled",
            to: p(g, n.field, n.from),
          };
        } else
          n.field === "daily_budget"
            ? (v = {
                field: "daily_budget",
                from: n.fromMinor,
                reason: "COMMIT_FAILED",
                requested: n.toMinor,
                status: "committed_unsettled",
                to: d(g, n.field, n.fromMinor),
              })
            : n.field === "duration_days"
              ? (v = {
                  field: "duration_days",
                  from: n.fromDays,
                  reason: "COMMIT_FAILED",
                  requested: n.toDays,
                  status: "committed_unsettled",
                  to: m(g, n.fromDays),
                })
              : n.field === "start_date"
                ? (v = {
                    field: "start_date",
                    from: n.fromDate,
                    reason: "COMMIT_FAILED",
                    requested: n.toDate,
                    status: "committed_unsettled",
                    to: p(g, n.field, n.fromDate),
                  })
                : s(0, 184319, n.field);
      }
      var D = c(C, v),
        x = u(C, v),
        $ = n.mode === "direct",
        P = { action: r, isClamped: D, isDirect: $, isRounded: x, receipt: v };
      return (
        v.status !== "refused" &&
          o("MAIBALWIFormProposalForm").rememberLWIFormProposalResult(a, P),
        { isReplay: !1, result: P }
      );
    }
    ((l.isLWIRoundingOnly = u),
      (l.isLWIClampOnly = c),
      (l.getLWIFormProposalPressInFlight = g),
      (l.applyLWIFormProposal = h));
  },
  98,
);
