__d(
  "MAIBALWIFormProposalCard",
  [
    "Currency",
    "LWIFormSyncState",
    "LWIMAIBACopilotEventLog",
    "LWIMAIBAFormGateway",
    "MAIBALWIFormProposalCardView",
    "MAIBALWIFormProposalForm",
    "MAIBALWIFormProposalGroup",
    "MAIBALWIFormProposalPress",
    "MAIBALWIFormProposalResult",
    "MAIBAMessageContext",
    "Promise",
    "getLWIDirectApplyDecision",
    "getLWIMessageFinality",
    "isMAIBALWIFormApplyEnabled",
    "isMAIBALWIFormDirectApplyEnabled",
    "isMAIBALWIFormDurationApplyEnabled",
    "parseLWIFormProposal",
    "react",
    "toLWIDecimalAmount",
    "useJSON",
    "useMAIBASendMessageFromInsideChat",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = s,
      d = c.useEffect,
      m = c.useEffectEvent,
      p = c.useMemo,
      _ = c.useRef,
      f = c.useState,
      g = c.useSyncExternalStore,
      h = new Set([
        "CONTINUOUS_UNAVAILABLE",
        "CTA_UNAVAILABLE",
        "CUSTOM_DISABLED",
        "CUSTOM_UNAVAILABLE",
        "FIELD_NOT_PATCHABLE",
        "GOAL_NEEDS_PIXEL",
        "GOAL_UNAVAILABLE",
        "INVALID_COMMAND",
        "NEEDS_CONFIRMATION",
        "SAC_RESTRICTED",
        "STALE_FORM",
        "WRITE_GATE_OFF",
      ]),
      y = new Set([
        "CONTROL_DIRTY",
        "CONTROL_NOT_MOUNTED",
        "FORM_NOT_RESOLVED",
      ]),
      C = new Set([
        "CTA_UNAVAILABLE",
        "CUSTOM_DISABLED",
        "CUSTOM_UNAVAILABLE",
        "GOAL_NEEDS_PIXEL",
        "GOAL_UNAVAILABLE",
        "SAC_RESTRICTED",
      ]),
      b = 5e3,
      v = { mode: "cta", origin: "maiba" },
      S = { mode: "direct", origin: "advertiser" },
      R = function (t) {
        return (t == null ? void 0 : t.status) === "refused" && y.has(t.reason);
      },
      L = function (t) {
        return R(t) || (t.status === "committed_unsettled" && t.to === t.from);
      };
    function E(e, t) {
      var n = t.result.receipt;
      return n.status === "refused" && n.reason === "LOCKED"
        ? "locked"
        : e === "undo" && L(n)
          ? "retry"
          : "result";
    }
    function k(e, t, n, r) {
      var a;
      return e === "undo" &&
        (t == null ? void 0 : t.field) === "daily_budget" &&
        n != null &&
        typeof n.to == "number"
        ? o("parseLWIFormProposal").toLWIUndoCommand(t, n.to)
        : e === "undo" &&
            (t == null ? void 0 : t.field) === "start_date" &&
            (n == null ? void 0 : n.field) === "start_date"
          ? o("parseLWIFormProposal").toLWIStartDateUndoCommand(t, n.to)
          : e === "undo" &&
              (t == null ? void 0 : t.field) === "goal" &&
              (n == null ? void 0 : n.field) === "goal"
            ? o("parseLWIFormProposal").toLWIGoalUndoCommand(t, n.to)
            : e === "undo" &&
                (t == null ? void 0 : t.field) === "cta" &&
                (n == null ? void 0 : n.field) === "cta"
              ? o("parseLWIFormProposal").toLWICTAUndoCommand(t, n.to)
              : e === "undo" &&
                  ((t == null ? void 0 : t.field) === "audience_age" ||
                    (t == null ? void 0 : t.field) === "audience_custom" ||
                    (t == null ? void 0 : t.field) === "audience_gender" ||
                    (t == null ? void 0 : t.field) === "audience_interests" ||
                    (t == null ? void 0 : t.field) === "audience_location") &&
                  ((n == null ? void 0 : n.field) === "audience_age" ||
                    (n == null ? void 0 : n.field) === "audience_custom" ||
                    (n == null ? void 0 : n.field) === "audience_gender" ||
                    (n == null ? void 0 : n.field) === "audience_interests" ||
                    (n == null ? void 0 : n.field) === "audience_location")
                ? o("parseLWIFormProposal").toLWIAudienceUndoCommand(
                    t,
                    n.to,
                    (a = n.refs) == null ? void 0 : a.fromRefs,
                    n.audienceSwitch != null,
                  )
                : e === "undo" &&
                    (t == null ? void 0 : t.field) === "duration_days" &&
                    (n == null ? void 0 : n.field) === "duration_days"
                  ? o("parseLWIFormProposal").toLWIDurationUndoCommand(t, n.to)
                  : t == null
                    ? null
                    : babelHelpers.extends({}, t, {
                        mode: r ? "direct" : "cta",
                      });
    }
    function I(e, t) {
      return (
        (e != null && C.has(e)) ||
        ((t == null ? void 0 : t.receipt.status) === "refused" &&
          C.has(t.receipt.reason))
      );
    }
    function T(e, t) {
      var n = o("MAIBALWIFormProposalPress").getLWIFormProposalPressInFlight(e),
        r = o("MAIBALWIFormProposalPress").getLWIFormProposalPressInFlight(t);
      return n != null
        ? { action: "apply", press: n }
        : r != null
          ? { action: "undo", press: r }
          : null;
    }
    function D(e, t) {
      var n;
      return (n = t.find(function (t) {
        var n = {
          apply: o("parseLWIFormProposal").getLWIFormProposalAttempt(
            e,
            t,
            "apply",
          ),
          undo: o("parseLWIFormProposal").getLWIFormProposalAttempt(
            e,
            t,
            "undo",
          ),
        };
        return (
          o("MAIBALWIFormProposalForm").getStoredLWIFormProposalResult(
            t.form,
            t.field,
            n,
          ) != null ||
          T(n.apply, n.undo) != null ||
          o("MAIBALWIFormProposalForm").wasLWIFormProposalHandled(n)
        );
      })) != null
        ? n
        : null;
    }
    function x(e) {
      return (e == null ? void 0 : e.status) === "applied" ||
        (e == null ? void 0 : e.status) === "adjusted" ||
        ((e == null ? void 0 : e.status) === "committed_unsettled" &&
          e.to !== e.from)
        ? e
        : null;
    }
    function $(e, t, n) {
      var o, a;
      if (e.isDirectAllowed !== !0) return !1;
      if (e.mode === "direct") return !0;
      var i =
        (o = n == null || (a = n.amounts) == null ? void 0 : a.amountsMinor) !=
        null
          ? o
          : [];
      return (
        i.length === 1 &&
        i[0] === t.toMinor &&
        r("isMAIBALWIFormDirectApplyEnabled")()
      );
    }
    function P(e, t, n, a, i, l, s, u) {
      var c = e.currency,
        d = e.field,
        m = e.form,
        p = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        _ = p.status === "OK" ? p.gateway : null,
        f = _ == null || _.readField == null ? void 0 : _.readField(d),
        g = typeof f == "number" ? f : null,
        h =
          _ == null || _.previewCommand == null
            ? void 0
            : _.previewCommand(d, i);
      return {
        input: {
          currency: c,
          field: d,
          form: m,
          fromMinor: i.fromMinor,
          isApplyGateOn: r("isMAIBALWIFormApplyEnabled")(),
          isBusy: o("LWIMAIBAFormGateway").isAnyLWIMAIBAFormApplying(),
          isControlBusy:
            (h == null ? void 0 : h.status) === "refused" &&
            h.reason === "CONTROL_DIRTY",
          isDirectGateOn: r("isMAIBALWIFormDirectApplyEnabled")(),
          isDocumentVisible: document.visibilityState !== "hidden",
          isFinal: s,
          isFirstDirect: u,
          isHandled:
            o("MAIBALWIFormProposalForm").wasLWIFormProposalHandled(t) ||
            o("MAIBALWIFormProposalForm").wasLWIFormProposalDismissed(t, n),
          isNewest: a,
          liveForm: _ == null ? void 0 : _.form,
          liveMinor: g,
          mode: "direct",
          now: Date.now(),
          previewMinor:
            (h == null ? void 0 : h.status) === "ok" &&
            h.field === "daily_budget"
              ? h.to
              : null,
          submitStatus:
            _ == null || _.getSubmitStatus == null
              ? void 0
              : _.getSubmitStatus(),
          toMinor: i.toMinor,
          typed: l,
        },
        liveMinor: g,
      };
    }
    function N(e, t, n, a, i, l, s, u) {
      var c =
        e.kind === "direct" &&
        !o("MAIBALWIFormProposalForm").claimLWIDirectProposal(t, l)
          ? { kind: "card", reason: "MULTIPLE_DIRECT" }
          : e;
      if (
        c.kind === "direct" &&
        o("LWIFormSyncState").takeLWITypedAmounts(s, u) != null
      )
        return !0;
      var d = c.kind === "card" ? c.reason : "NO_ECHO",
        m =
          d === "STALE_VALUE" &&
          (n.mode === "cta" || n.origin === "advertiser") &&
          a != null;
      return (
        o("MAIBALWIFormProposalForm").rememberLWIDirectFallback(l, {
          from: m && a != null ? r("toLWIDecimalAmount")(a, i) : null,
          reason: d,
        }),
        !1
      );
    }
    function M(e, t, n) {
      if (e != null) {
        var r = e + o("LWIFormSyncState").LWI_TYPED_AMOUNTS_TTL_MS - Date.now(),
          a = window.setTimeout(
            function () {
              return o("MAIBALWIFormProposalForm").rememberLWIDirectFallback(
                n,
                { from: null, reason: t ? "NO_ECHO" : "ECHO_EXPIRED" },
              );
            },
            Math.max(0, t ? Math.min(r, b) : r),
          );
        return function () {
          return window.clearTimeout(a);
        };
      }
    }
    function w(e, t, n) {
      var r;
      n === void 0 && (n = !1);
      var a = t == null ? void 0 : t.receipt;
      if (t == null || a == null || a.status === "refused")
        return { field: e, isClean: !1, isTaken: !1, value: null };
      var i = a.audienceSwitch,
        l = a.display;
      return {
        field: e,
        isClean:
          a.status === "applied" &&
          !n &&
          !t.isRounded &&
          A(a).length === 0 &&
          o("MAIBALWIFormProposalForm").getLWIApplySideEffectBudgetToMinor(a) ==
            null &&
          i == null,
        isSavedAudienceSwitch:
          (i == null ? void 0 : i.from) === "SAVED_AUDIENCE",
        isTaken: !0,
        value: (r = l == null ? void 0 : l.to) != null ? r : null,
      };
    }
    function A(e) {
      if (e == null) return [];
      var t = e.sanitized;
      return t != null ? t : [];
    }
    function F(e) {
      if (e == null) return !1;
      var t = e.regulated;
      return t != null && (t.adjusted.length > 0 || t.wiped.length > 0);
    }
    function O(t) {
      var a,
        i,
        l,
        s = t.proposal,
        c = t.row,
        y = o("MAIBAMessageContext").useMAIBAMessageContext(),
        C = y.externalConversationId,
        b = r("useMAIBASendMessageFromInsideChat")(),
        L = p(
          function () {
            return o("parseLWIFormProposal").getLWIBudgetChoices(s);
          },
          [s],
        ),
        O = f(function () {
          return L == null ? null : D(C != null ? C : "", L);
        }),
        B = O[0],
        W = O[1],
        q = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          s,
          "apply",
        ),
        U = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIDirectFallbacks,
          function () {
            return o("MAIBALWIFormProposalForm").getLWIDirectFallback(q);
          },
        ),
        V = p(
          function () {
            return B != null
              ? B
              : (U == null ? void 0 : U.from) == null
                ? s
                : babelHelpers.extends({}, s, { from: U.from });
          },
          [B, U, s],
        ),
        H = _(!1),
        G = r("getLWIMessageFinality")(y.streamingState),
        z = y.rowIndexFromBottom === 0,
        j = (a = y.offlineThreadingId) != null ? a : "",
        K = [y.botResponseId, j].filter(Boolean),
        Q =
          y.botResponseId != null && y.botResponseId !== ""
            ? y.botResponseId
            : j,
        X = V.currency,
        Y = V.field,
        J = V.form,
        Z = o("Currency").getOffset(X),
        ee = o("parseLWIFormProposal").toLWIFieldCommand(V, Z),
        te = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          V,
          "apply",
        ),
        ne = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          V,
          "undo",
        ),
        re = { apply: te, undo: ne },
        oe = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return o("MAIBALWIFormProposalForm").isLWIFormDirtySinceApply(
              J,
              re.apply,
            );
          },
        ),
        ae = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return o("MAIBALWIFormProposalForm").readLWIFormProposalForm(J, ee);
          },
        ),
        ie = r("useJSON")(ae || "null"),
        le = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return L == null || B != null
              ? "[]"
              : "[" +
                  L.map(function (e) {
                    return (
                      o("MAIBALWIFormProposalForm").readLWIFormProposalForm(
                        J,
                        o("parseLWIFormProposal").toLWIFieldCommand(e, Z),
                      ) || "null"
                    );
                  }).join(",") +
                  "]";
          },
        ),
        se = r("useJSON")(le),
        ue = f(function () {
          return o("MAIBALWIFormProposalForm").getStoredLWIFormProposalResult(
            J,
            Y,
            re,
          );
        }),
        ce = ue[0],
        de = ue[1],
        me = f(function () {
          return (
            ce == null &&
            o("MAIBALWIFormProposalForm").wasLWIFormProposalHandled(re)
          );
        }),
        pe = me[0],
        _e = f(function () {
          return T(te, ne);
        }),
        fe = _e[0],
        ge = f(function () {
          return fe != null
            ? "pressed"
            : ce == null &&
                o("MAIBALWIFormProposalForm").wasLWIFormProposalDismissed(re, K)
              ? "dismissed"
              : null;
        }),
        he = ge[0],
        ye = ge[1],
        Ce = f(null),
        be = Ce[0],
        ve = Ce[1],
        Se = _(!1),
        Re = _(null),
        Le = (ce == null ? void 0 : ce.action) === "apply" ? ce.receipt : null,
        Ee = x(Le),
        ke =
          (ie == null ? void 0 : ie.status) === "refused" && h.has(ie.reason)
            ? ie.reason
            : null,
        Ie = I(ke, ce),
        Te = ae !== "" && C != null && he == null && !pe;
      (d(
        function () {
          if (he === "locked") {
            var e = function () {
              var e = o(
                "MAIBALWIFormProposalForm",
              ).getStoredLWIFormProposalResult(J, Y, { apply: te, undo: ne });
              (e != null ||
                !o("LWIMAIBAFormGateway").isAnyLWIMAIBAFormApplying()) &&
                (de(function (t) {
                  return e != null ? e : t;
                }),
                ye(null));
            };
            return (
              e(),
              o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm(e)
            );
          }
        },
        [te, Y, J, he, ne],
      ),
        d(
          function () {
            if (fe != null) {
              var e = !0;
              return (
                fe.press.then(function (t) {
                  if (e) {
                    var n = E(fe.action, t);
                    (ye(n === "locked" ? "locked" : null),
                      n === "retry"
                        ? ve(t.result)
                        : n === "result" && de(t.result));
                  }
                }),
                function () {
                  e = !1;
                }
              );
            }
          },
          [fe],
        ));
      var De = function (r, a, i, l, s) {
          if (
            (a === void 0 && (a = !1),
            i === void 0 && (i = V),
            l === void 0 && (l = !0),
            s === void 0 && (s = null),
            Se.current || C == null)
          )
            return (e || (e = n("Promise"))).resolve(w(i.field, null));
          var t =
              r === "apply"
                ? F(ie)
                : A(ce == null ? void 0 : ce.receipt).length > 0,
            u = k(
              r,
              i === V ? ee : o("parseLWIFormProposal").toLWIFieldCommand(i, Z),
              Ee,
              a,
            ),
            c = (r === "apply" ? a : (ce == null ? void 0 : ce.isDirect) === !0)
              ? S
              : v,
            d =
              i === V
                ? re[r]
                : o("parseLWIFormProposal").getLWIFormProposalAttempt(C, i, r);
          if (((Se.current = !0), ye("pressed"), ve(null), !a && l)) {
            var m;
            (m = Re.current) == null || m.focus();
          }
          var p = o("LWIFormSyncState").holdLWIFormSyncDeltas(C),
            _ =
              r === "undo" &&
              o("MAIBALWIFormProposalForm").isLWIFormDirtySinceApply(
                J,
                re.apply,
              )
                ? (e || (e = n("Promise"))).resolve({
                    isReplay: !1,
                    result: {
                      action: r,
                      isRounded: !1,
                      receipt: { reason: "FORM_DIRTY", status: "refused" },
                    },
                  })
                : o("MAIBALWIFormProposalPress").applyLWIFormProposal(
                    J,
                    u,
                    r,
                    d,
                    C,
                    s,
                  );
          return _.then(function (e) {
            var n = e.result.receipt;
            (r === "apply" &&
              n.status !== "refused" &&
              o("MAIBALWIFormProposalForm").captureLWIFormApplySnapshot(
                J,
                d,
                void 0,
                o(
                  "MAIBALWIFormProposalForm",
                ).getLWIApplySideEffectBudgetToMinor(n),
              ),
              (Se.current = !1));
            var a = E(r, e);
            if (
              (ye(a === "locked" ? "locked" : null),
              a === "retry" ? ve(e.result) : a === "result" && de(e.result),
              a !== "locked" && !e.isReplay)
            ) {
              var l = o("MAIBALWIFormProposalResult").toLWIFormSyncReceipt(
                r,
                d,
                i,
                u,
                Z,
                n,
                c,
              );
              o("LWIFormSyncState").queueLWIFormSyncReceipt(C, J, l);
            }
            return w(i.field, a === "result" ? e.result : null, t);
          }).finally(p);
        },
        xe = m(function () {
          if (
            !(
              H.current ||
              U != null ||
              C == null ||
              ee == null ||
              ee.field !== "daily_budget" ||
              j === "" ||
              ce != null ||
              pe ||
              fe != null ||
              !r("isMAIBALWIFormDirectApplyEnabled")()
            )
          ) {
            var e = o("LWIFormSyncState").peekLWITypedAmounts(C, j);
            if (!$(V, ee, e)) {
              o("MAIBALWIFormProposalForm").isLWIDirectProposalClaimedByAnother(
                Q,
                q,
              ) &&
                o("MAIBALWIFormProposalForm").rememberLWIDirectFallback(q, {
                  from: null,
                  reason: "MULTIPLE_DIRECT",
                });
              return;
            }
            H.current = !0;
            var t = P(V, re, K, z, ee, e, G === "final", !0),
              n = t.input,
              a = t.liveMinor,
              i = o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(n);
            if (N(i, Q, V, a, Z, q, C, j)) {
              De("apply", !0);
              return;
            }
          }
        });
      d(
        function () {
          G !== "pending" && !y.isFromHistory && j !== "" && xe();
        },
        [G, y.isFromHistory, j],
      );
      var $e = !1,
        Pe = null;
      if (
        ce == null &&
        U == null &&
        he == null &&
        fe == null &&
        !pe &&
        !y.isFromHistory &&
        C != null &&
        ee != null &&
        ee.field === "daily_budget" &&
        (G === "pending" || G === "final") &&
        r("isMAIBALWIFormDirectApplyEnabled")()
      ) {
        var Ne,
          Me =
            j === ""
              ? o("LWIFormSyncState").peekLatestLWITypedAmounts(C)
              : o("LWIFormSyncState").peekLWITypedAmounts(C, j),
          we =
            $(V, ee, Me) &&
            o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(
              P(V, re, K, z, ee, Me, !0, !0).input,
            ).kind === "direct";
        ((Pe =
          we && (Ne = Me == null ? void 0 : Me.sentAt) != null ? Ne : null),
          ($e = Pe != null));
      }
      var Ae = G === "final" && j === "";
      d(
        function () {
          return M(Pe, Ae, q);
        },
        [Pe, Ae, q],
      );
      var Fe = !$e && Te && (ce == null || R(ce.receipt)) && !ke,
        Oe = Te && Ee != null && ke !== "STALE_FORM",
        Be = function (t) {
          Se.current || C == null || (W(t), De("apply", !1, t));
        },
        We =
          L == null || B != null || ce != null || he != null || pe
            ? null
            : L.map(function (e, t) {
                var n = se[t],
                  r = o("parseLWIFormProposal").toLWIFieldCommand(e, Z),
                  a =
                    (n == null ? void 0 : n.status) === "refused" &&
                    h.has(n.reason);
                return {
                  onApply:
                    Te && !a && r != null
                      ? function () {
                          return Be(e);
                        }
                      : null,
                  toMinor:
                    (r == null ? void 0 : r.field) === "daily_budget"
                      ? r.toMinor
                      : null,
                };
              }),
        qe = _(!1),
        Ue =
          (!$e && Te && (ce == null || R(ce.receipt)) && !ke) ||
          ((i =
            We == null
              ? void 0
              : We.some(function (e) {
                  return e.onApply != null;
                })) != null
            ? i
            : !1),
        Ve = c != null && c.groupKey == null,
        He = c == null ? void 0 : c.logExtra;
      d(
        function () {
          var e, t, n;
          if (!(!Ue || qe.current || Ve)) {
            var r = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
            r.status === "OK" &&
              ((qe.current = !0),
              o("LWIMAIBACopilotEventLog").logLWIMAIBACopilotEvent(
                "maiba_copilot_apply_rendered",
                {
                  action: "render",
                  adAccountID:
                    (e =
                      r.gateway.getAdAccountID == null
                        ? void 0
                        : r.gateway.getAdAccountID()) != null
                      ? e
                      : null,
                  conversationID: C,
                  entryPoint:
                    (t =
                      r.gateway.getEntryPoint == null
                        ? void 0
                        : r.gateway.getEntryPoint()) != null
                      ? t
                      : null,
                  extra_data: babelHelpers.extends({}, He, {
                    attempt: te,
                    field: Y,
                    form: J,
                  }),
                  flowID:
                    (n =
                      r.gateway.getFlowID == null
                        ? void 0
                        : r.gateway.getFlowID()) != null
                      ? n
                      : null,
                  product: r.gateway.product,
                },
              ));
          }
        },
        [te, C, Y, J, Ue, Ve, He],
      );
      var Ge = c == null ? void 0 : c.groupKey,
        ze = (l = c == null ? void 0 : c.index) != null ? l : 0,
        je = (c == null ? void 0 : c.isSelected) !== !1,
        Ke = m(function (e) {
          return De("apply", !1, V, !1, e);
        }),
        Qe = m(function (e) {
          return De("undo", !1, V, !1, e);
        }),
        Xe = m(function () {
          (o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(re, K),
            ye("dismissed"));
        });
      (d(
        function () {
          if (!(Ge == null || !Fe || he === "dismissed"))
            return (
              o("MAIBALWIFormProposalGroup").registerLWIProposalGroupPress(
                Ge,
                te,
                ze,
                je ? Ke : null,
                Xe,
                J,
              ),
              function () {
                return o(
                  "MAIBALWIFormProposalGroup",
                ).unregisterLWIProposalGroupPress(Ge, te, Xe);
              }
            );
        },
        [te, Fe, J, Ge, je, he, ze],
      ),
        d(
          function () {
            if (!(Ge == null || !Oe))
              return (
                o("MAIBALWIFormProposalGroup").registerLWIProposalGroupUndo(
                  Ge,
                  te,
                  ze,
                  J,
                  Qe,
                ),
                function () {
                  return o(
                    "MAIBALWIFormProposalGroup",
                  ).unregisterLWIProposalGroupUndo(Ge, te, Qe);
                }
              );
          },
          [te, Oe, J, Ge, ze],
        ));
      var Ye =
        (Ee != null &&
          Ee.status !== "committed_unsettled" &&
          Ee.uiAck === "offscreen") ||
        Ie
          ? function () {
              var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
              e.status === "OK" &&
                (e.gateway.revealField == null ||
                  e.gateway.revealField(V.field));
            }
          : null;
      return u.jsx(r("MAIBALWIFormProposalCardView"), {
        choices: c == null ? We : null,
        command: ee,
        isDismissed: he === "dismissed",
        isDowngraded: U != null && V.mode === "direct",
        isHandledEarlier: pe,
        isPending: $e,
        isPressed: he === "pressed" || he === "locked",
        isUndoDisabled: oe,
        onApply:
          Fe && c == null
            ? function () {
                De("apply");
              }
            : null,
        onSeeOtherOptions: function (t) {
          var e;
          (o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(re, K),
            ye("dismissed"),
            (e = Re.current) == null || e.focus(),
            C != null &&
              b({
                externalConversationId: C,
                isSentFromOutOfChat: !1,
                message: t,
                originComponent: "MAIBALWIFormProposalCard",
              }));
        },
        onShow: c == null ? Ye : null,
        onUndo:
          Oe && c == null
            ? function () {
                De("undo");
              }
            : null,
        preview: ie,
        proposal: V,
        refused: ke,
        result: ce,
        retry: be,
        row:
          c == null
            ? null
            : {
                isCheckable: Ge != null && (c.isLocked || Fe),
                isChecked: je,
                isDisabled: c.isLocked || c.isRunning || he != null,
                isLast: c.isLast,
                isUndoOffered: Ge != null && Oe,
                onToggle: c.onToggle,
                receiptTarget: c.receiptTarget,
              },
        textRef: Re,
      });
    }
    O.displayName = O.name + " [from " + i.id + "]";
    function B(e) {
      var t = e.attributesJson,
        n = e.row,
        a = n === void 0 ? null : n,
        i = p(
          function () {
            return o("parseLWIFormProposal").parseLWIFormProposal(t);
          },
          [t],
        );
      return i == null ||
        ((i.field === "duration_days" || i.field === "start_date") &&
          !r("isMAIBALWIFormDurationApplyEnabled")())
        ? null
        : u.jsx(O, { proposal: i, row: a }, t);
    }
    ((B.displayName = B.name + " [from " + i.id + "]"), (l.default = B));
  },
  98,
);
