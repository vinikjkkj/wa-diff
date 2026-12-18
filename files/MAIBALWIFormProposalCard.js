__d(
  "MAIBALWIFormProposalCard",
  [
    "Currency",
    "LWIFormSyncState",
    "LWIMAIBACopilotEventLog",
    "LWIMAIBACopilotGating",
    "LWIMAIBAFormGateway",
    "MAIBALWIFormProposalCardView",
    "MAIBALWIFormProposalForm",
    "MAIBALWIFormProposalGroup",
    "MAIBALWIFormProposalPress",
    "MAIBALWIFormProposalResult",
    "MAIBALatestTurnBoundary",
    "MAIBAMessageContext",
    "Promise",
    "getLWIDirectApplyDecision",
    "getLWIFieldCommandValues",
    "getLWIMessageFinality",
    "parseLWIFormProposal",
    "react",
    "toLWIDecimalAmount",
    "useJSON",
    "useLWIFormProposalShimmerHold",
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
        "ADVANTAGE_AUDIENCE_UNAVAILABLE",
        "CONTINUOUS_UNAVAILABLE",
        "CTA_UNAVAILABLE",
        "CUSTOM_DISABLED",
        "CUSTOM_UNAVAILABLE",
        "FIELD_NOT_PATCHABLE",
        "GOAL_NEEDS_PIXEL",
        "GOAL_UNAVAILABLE",
        "INVALID_COMMAND",
        "SAC_RESTRICTED",
        "STALE_FORM",
        "WRITE_GATE_OFF",
      ]),
      y = new Set([
        "CONTROL_DIRTY",
        "CONTROL_NOT_MOUNTED",
        "FORM_NOT_RESOLVED",
      ]),
      C = 5e3;
    function b(e) {
      var t, n, r, o;
      return {
        adAccountID:
          (t = e.getAdAccountID == null ? void 0 : e.getAdAccountID()) != null
            ? t
            : null,
        entryPoint:
          (n = e.getEntryPoint == null ? void 0 : e.getEntryPoint()) != null
            ? n
            : null,
        flow: (r = e.getFlow == null ? void 0 : e.getFlow()) != null ? r : null,
        flowID:
          (o = e.getFlowID == null ? void 0 : e.getFlowID()) != null ? o : null,
        product: e.product,
      };
    }
    var v = { mode: "cta", origin: "maiba" },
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
        (n == null ? void 0 : n.field) === "daily_budget"
        ? o("parseLWIFormProposal").toLWIUndoCommand(t, n)
        : e === "undo" &&
            (t == null ? void 0 : t.field) === "start_date" &&
            (n == null ? void 0 : n.field) === "start_date"
          ? o("parseLWIFormProposal").toLWIStartDateUndoCommand(t, n)
          : e === "undo" &&
              (t == null ? void 0 : t.field) === "goal" &&
              (n == null ? void 0 : n.field) === "goal"
            ? o("parseLWIFormProposal").toLWIGoalUndoCommand(t, n)
            : e === "undo" &&
                (t == null ? void 0 : t.field) === "cta" &&
                (n == null ? void 0 : n.field) === "cta"
              ? o("parseLWIFormProposal").toLWICTAUndoCommand(t, n)
              : e === "undo" &&
                  (t == null ? void 0 : t.field) ===
                    "audience_advantage_plus" &&
                  (n == null ? void 0 : n.field) === "audience_advantage_plus"
                ? o("parseLWIFormProposal").toLWIAdvantageAudienceUndoCommand(
                    t,
                    n,
                  )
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
                      n,
                      (a = n.refs) == null ? void 0 : a.fromRefs,
                      n.audienceSwitch != null &&
                        n.audienceSwitch.kind !== "update",
                    )
                  : e === "undo" &&
                      (t == null ? void 0 : t.field) === "duration_days" &&
                      (n == null ? void 0 : n.field) === "duration_days"
                    ? o("parseLWIFormProposal").toLWIDurationUndoCommand(t, n)
                    : t == null
                      ? null
                      : babelHelpers.extends({}, t, {
                          mode: r ? "direct" : "cta",
                        });
    }
    function I(e, t) {
      var n = o("MAIBALWIFormProposalPress").getLWIFormProposalPressInFlight(e),
        r = o("MAIBALWIFormProposalPress").getLWIFormProposalPressInFlight(t);
      return n != null
        ? { action: "apply", press: n }
        : r != null
          ? { action: "undo", press: r }
          : null;
    }
    function T(e, t) {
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
          I(n.apply, n.undo) != null ||
          o("MAIBALWIFormProposalForm").wasLWIFormProposalHandled(n)
        );
      })) != null
        ? n
        : null;
    }
    function D(e) {
      var t =
        (e == null ? void 0 : e.action) === "apply" && e.isFromUnknown !== !0
          ? e.receipt
          : null;
      return (t == null ? void 0 : t.status) === "applied" ||
        (t == null ? void 0 : t.status) === "adjusted" ||
        ((t == null ? void 0 : t.status) === "committed_unsettled" &&
          t.to !== t.from)
        ? t
        : null;
    }
    function x(e, t, n) {
      var r, o;
      if (e.isDirectAllowed !== !0) return !1;
      if (e.mode === "direct") return !0;
      var a =
        (r = n == null || (o = n.amounts) == null ? void 0 : o.amountsMinor) !=
        null
          ? r
          : [];
      return a.length === 1 && a[0] === t.toMinor;
    }
    function $(e, t, n, r, a, i, l) {
      var s = e.currency,
        u = e.field,
        c = e.form,
        d = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        m = d.status === "OK" ? d.gateway : null,
        p = m == null || m.readField == null ? void 0 : m.readField(u),
        _ = typeof p == "number" ? p : null,
        f =
          m == null || m.previewCommand == null
            ? void 0
            : m.previewCommand(u, a);
      return {
        input: {
          currency: s,
          form: c,
          fromMinor: a.fromMinor,
          isBusy: o("LWIMAIBAFormGateway").isAnyLWIMAIBAFormApplying(),
          isControlBusy:
            (f == null ? void 0 : f.status) === "refused" &&
            f.reason === "CONTROL_DIRTY",
          isDocumentVisible: document.visibilityState !== "hidden",
          isFinal: l,
          isHandled:
            o("MAIBALWIFormProposalForm").wasLWIFormProposalHandled(t) ||
            o("MAIBALWIFormProposalForm").wasLWIFormProposalDismissed(t, n),
          isNewest: r,
          liveForm: m == null ? void 0 : m.form,
          liveMinor: _,
          now: Date.now(),
          previewMinor:
            (f == null ? void 0 : f.status) === "ok" &&
            f.field === "daily_budget"
              ? f.to
              : null,
          submitStatus:
            m == null || m.getSubmitStatus == null
              ? void 0
              : m.getSubmitStatus(),
          toMinor: a.toMinor,
          typed: i,
        },
        liveMinor: _,
      };
    }
    function P(e, t, n, a, i, l, s, u) {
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
    function N(e, t, n) {
      if (e != null) {
        var r = e + o("LWIFormSyncState").LWI_TYPED_AMOUNTS_TTL_MS - Date.now(),
          a = window.setTimeout(
            function () {
              return o("MAIBALWIFormProposalForm").rememberLWIDirectFallback(
                n,
                { from: null, reason: t ? "NO_ECHO" : "ECHO_EXPIRED" },
              );
            },
            Math.max(0, t ? Math.min(r, C) : r),
          );
        return function () {
          return window.clearTimeout(a);
        };
      }
    }
    function M(e, t, n) {
      var r;
      n === void 0 && (n = !1);
      var a = t == null ? void 0 : t.receipt;
      if (t == null || a == null || a.status === "refused")
        return { field: e, isClean: !1, isTaken: !1, value: null };
      var i = a.audienceSwitch,
        l = a.display;
      return {
        audienceSwitch: i,
        field: e,
        isClean:
          a.status === "applied" &&
          !n &&
          !t.isRounded &&
          w(a).length === 0 &&
          o("MAIBALWIFormProposalForm").getLWIApplySideEffectBudgetToMinor(a) ==
            null &&
          (i == null ||
            i.from === "AUTO_TARGETING" ||
            i.to === "AUTO_TARGETING"),
        isTaken: !0,
        value: (r = l == null ? void 0 : l.to) != null ? r : null,
      };
    }
    function w(e) {
      if (e == null) return [];
      var t = e.sanitized;
      return t != null ? t : [];
    }
    function A(e) {
      if (e == null) return !1;
      var t = e.regulated;
      return t != null && (t.adjusted.length > 0 || t.wiped.length > 0);
    }
    function F(e, t, n, r) {
      var a =
          (e == null ? void 0 : e.action) === "undo" ||
          (t == null ? void 0 : t.action) === "undo"
            ? o("MAIBALWIFormProposalForm").getRememberedLWIFormProposalApply(n)
            : null,
        i =
          a != null
            ? a
            : (t == null ? void 0 : t.action) === "apply"
              ? t
              : null;
      return {
        apply: i != null && i.isDirect !== !0 ? { isChoice: r } : null,
        undone: a,
      };
    }
    function O(t) {
      var a,
        i,
        l,
        s = t.proposal,
        c = t.row,
        y = o("MAIBAMessageContext").useMAIBAMessageContext(),
        C = y.externalConversationId,
        L = r("useMAIBASendMessageFromInsideChat")(),
        O = p(
          function () {
            return o("parseLWIFormProposal").getLWIBudgetChoices(s);
          },
          [s],
        ),
        B = f(function () {
          return O == null ? null : T(C != null ? C : "", O);
        }),
        W = B[0],
        q = B[1],
        U = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          s,
          "apply",
        ),
        V = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIDirectFallbacks,
          function () {
            return o("MAIBALWIFormProposalForm").getLWIDirectFallback(U);
          },
        ),
        H = p(
          function () {
            return W != null
              ? W
              : (V == null ? void 0 : V.from) == null
                ? s
                : babelHelpers.extends({}, s, { from: V.from });
          },
          [W, V, s],
        ),
        G = _(!1),
        z = r("getLWIMessageFinality")(y.streamingState),
        j = y.rowIndexFromBottom === 0,
        K = o("MAIBALatestTurnBoundary").useIsInLatestTurn(),
        Q = (a = y.offlineThreadingId) != null ? a : "",
        X = [y.botResponseId, Q].filter(Boolean),
        Y =
          y.botResponseId != null && y.botResponseId !== ""
            ? y.botResponseId
            : Q,
        J = H.currency,
        Z = H.field,
        ee = H.form,
        te = o("Currency").getOffset(J),
        ne = o("parseLWIFormProposal").toLWIFieldCommand(H, te),
        re = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          H,
          "apply",
        ),
        oe = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          H,
          "undo",
        ),
        ae = { apply: re, undo: oe },
        ie = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return o("MAIBALWIFormProposalForm").isLWIFormDirtySinceApply(
              ee,
              ae.apply,
            );
          },
        ),
        le = f(function () {
          return o("MAIBALWIFormProposalForm").getStoredLWIFormProposalResult(
            ee,
            Z,
            ae,
          );
        }),
        se = le[0],
        ue = le[1],
        ce = f(function () {
          return (
            se == null &&
            o("MAIBALWIFormProposalForm").wasLWIFormProposalHandled(ae)
          );
        }),
        de = ce[0],
        me = f(function () {
          return I(re, oe);
        }),
        pe = me[0],
        _e = f(function () {
          return F(pe, se, re, O != null);
        }),
        fe = _e[0],
        ge = _e[1],
        he = f(function () {
          return pe != null
            ? "pressed"
            : se == null &&
                o("MAIBALWIFormProposalForm").wasLWIFormProposalDismissed(ae, X)
              ? "dismissed"
              : null;
        }),
        ye = he[0],
        Ce = he[1],
        be = r("useLWIFormProposalShimmerHold")(
          ye === "pressed" || ye === "locked",
          [Z],
        ),
        ve = f(null),
        Se = ve[0],
        Re = ve[1],
        Le =
          !K &&
          (se == null ||
            (se.action === "apply" && se.receipt.status === "refused")) &&
          Se == null &&
          fe.undone == null &&
          ye !== "pressed" &&
          ye !== "locked" &&
          !de &&
          (c == null ? void 0 : c.isLocked) !== !0 &&
          (c == null ? void 0 : c.isRunning) !== !0,
        Ee = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return Le
              ? ""
              : o("MAIBALWIFormProposalForm").readLWIFormProposalForm(ee, ne);
          },
        ),
        ke = r("useJSON")(Ee || "null"),
        Ie = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return o("MAIBALWIFormProposalForm").readLWIFormProposalNames(
              H.field,
              H.from,
              H.to,
            );
          },
        ),
        Te = r("useJSON")(Ie || "null"),
        De = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return O == null || W != null || Le
              ? "[]"
              : "[" +
                  O.map(function (e) {
                    return (
                      o("MAIBALWIFormProposalForm").readLWIFormProposalForm(
                        ee,
                        o("parseLWIFormProposal").toLWIFieldCommand(e, te),
                      ) || "null"
                    );
                  }).join(",") +
                  "]";
          },
        ),
        xe = r("useJSON")(De),
        $e = _(!1),
        Pe = _(null),
        Ne = _(null),
        Me = D(se),
        we =
          (ke == null ? void 0 : ke.status) === "refused" && h.has(ke.reason)
            ? ke.reason
            : null,
        Ae = !Le && Ee !== "" && C != null && ye == null && !de;
      (d(
        function () {
          if (ye === "locked") {
            var e = function () {
              var e = o(
                "MAIBALWIFormProposalForm",
              ).getStoredLWIFormProposalResult(ee, Z, { apply: re, undo: oe });
              (e != null ||
                !o("LWIMAIBAFormGateway").isAnyLWIMAIBAFormApplying()) &&
                (ue(function (t) {
                  return e != null ? e : t;
                }),
                Ce(null));
            };
            return (
              e(),
              o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm(e)
            );
          }
        },
        [re, Z, ee, ye, oe],
      ),
        d(
          function () {
            if (pe != null) {
              var e = !0;
              return (
                pe.press.then(function (t) {
                  if (e) {
                    var n = E(pe.action, t);
                    (Ce(n === "locked" ? "locked" : null),
                      n === "retry"
                        ? Re(t.result)
                        : n === "result" && ue(t.result),
                      pe.action === "apply" &&
                        t.result.isDirect !== !0 &&
                        ge(function (e) {
                          return e.apply != null
                            ? e
                            : babelHelpers.extends({}, e, {
                                apply: { isChoice: O != null },
                              });
                        }));
                  }
                }),
                function () {
                  e = !1;
                }
              );
            }
          },
          [O, pe],
        ));
      var Fe = function (r, a, i, l, s) {
          if (
            (a === void 0 && (a = !1),
            i === void 0 && (i = H),
            l === void 0 && (l = !0),
            s === void 0 && (s = null),
            $e.current || C == null)
          )
            return (e || (e = n("Promise"))).resolve(M(i.field, null));
          var t =
              r === "apply"
                ? A(ke)
                : w(se == null ? void 0 : se.receipt).length > 0,
            u = k(
              r,
              i === H ? ne : o("parseLWIFormProposal").toLWIFieldCommand(i, te),
              Me,
              a,
            ),
            c = (r === "apply" ? a : (se == null ? void 0 : se.isDirect) === !0)
              ? S
              : v,
            d =
              i === H
                ? ae[r]
                : o("parseLWIFormProposal").getLWIFormProposalAttempt(C, i, r);
          if ((($e.current = !0), Ce("pressed"), Re(null), !a && l)) {
            var m;
            (m = Ne.current) == null || m.focus();
          }
          var p = o("LWIFormSyncState").holdLWIFormSyncDeltas(C),
            _ =
              r === "undo" &&
              o("MAIBALWIFormProposalForm").isLWIFormDirtySinceApply(
                ee,
                ae.apply,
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
                    ee,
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
                ee,
                d,
                void 0,
                o(
                  "MAIBALWIFormProposalForm",
                ).getLWIApplySideEffectBudgetToMinor(n),
              ),
              ($e.current = !1));
            var a = E(r, e);
            if (
              (Ce(a === "locked" ? "locked" : null),
              a === "retry" ? Re(e.result) : a === "result" && ue(e.result),
              a !== "locked" && !e.isReplay)
            ) {
              var l = o("MAIBALWIFormProposalResult").toLWIFormSyncReceipt(
                r,
                d,
                i,
                u,
                te,
                n,
                c,
              );
              o("LWIFormSyncState").queueLWIFormSyncReceipt(C, ee, l);
            }
            return M(i.field, a === "result" ? e.result : null, t);
          }).finally(p);
        },
        Oe = m(function () {
          if (
            !(
              G.current ||
              V != null ||
              C == null ||
              ne == null ||
              ne.field !== "daily_budget" ||
              Q === "" ||
              se != null ||
              de ||
              pe != null ||
              !o("LWIMAIBACopilotGating").isCopilotEntryEnabled()
            )
          ) {
            var e = o("LWIFormSyncState").peekLWITypedAmounts(C, Q);
            if (!x(H, ne, e)) {
              o("MAIBALWIFormProposalForm").isLWIDirectProposalClaimedByAnother(
                Y,
                U,
              ) &&
                o("MAIBALWIFormProposalForm").rememberLWIDirectFallback(U, {
                  from: null,
                  reason: "MULTIPLE_DIRECT",
                });
              return;
            }
            G.current = !0;
            var t = $(H, ae, X, j, ne, e, z === "final"),
              n = t.input,
              r = t.liveMinor,
              a = o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(n);
            if (P(a, Y, H, r, te, U, C, Q)) {
              Fe("apply", !0);
              return;
            }
          }
        });
      d(
        function () {
          z !== "pending" && !y.isFromHistory && Q !== "" && Oe();
        },
        [z, y.isFromHistory, Q],
      );
      var Be = !1,
        We = null;
      if (
        se == null &&
        V == null &&
        ye == null &&
        pe == null &&
        !de &&
        !y.isFromHistory &&
        C != null &&
        ne != null &&
        ne.field === "daily_budget" &&
        (z === "pending" || z === "final") &&
        o("LWIMAIBACopilotGating").isCopilotEntryEnabled()
      ) {
        var qe,
          Ue =
            Q === ""
              ? o("LWIFormSyncState").peekLatestLWITypedAmounts(C)
              : o("LWIFormSyncState").peekLWITypedAmounts(C, Q),
          Ve =
            x(H, ne, Ue) &&
            o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(
              $(H, ae, X, j, ne, Ue, !0).input,
            ).kind === "direct";
        ((We =
          Ve && (qe = Ue == null ? void 0 : Ue.sentAt) != null ? qe : null),
          (Be = We != null));
      }
      var He = z === "final" && Q === "";
      d(
        function () {
          return N(We, He, U);
        },
        [We, He, U],
      );
      var Ge = !Be && Ae && (se == null || R(se.receipt)) && !we,
        ze =
          Ae &&
          Me != null &&
          we !== "STALE_FORM" &&
          (Me.field !== "audience_advantage_plus" || Me.to === "on"),
        je = function (t) {
          $e.current ||
            C == null ||
            (q(t),
            ge(function (e) {
              return e.apply != null
                ? e
                : babelHelpers.extends({}, e, { apply: { isChoice: !0 } });
            }),
            Fe("apply", !1, t));
        },
        Ke =
          O == null || W != null || se != null || ye != null || de || Le
            ? null
            : O.map(function (e, t) {
                var n = xe[t],
                  r = o("parseLWIFormProposal").toLWIFieldCommand(e, te),
                  a =
                    (n == null ? void 0 : n.status) === "refused" &&
                    h.has(n.reason);
                return {
                  onApply:
                    Ae && !a && r != null
                      ? function () {
                          return je(e);
                        }
                      : null,
                  toMinor:
                    (r == null ? void 0 : r.field) === "daily_budget"
                      ? r.toMinor
                      : null,
                };
              }),
        Qe = _(!1),
        Xe = _(null),
        Ye =
          (!Be && Ae && (se == null || R(se.receipt)) && !we) ||
          ((i =
            Ke == null
              ? void 0
              : Ke.some(function (e) {
                  return e.onApply != null;
                })) != null
            ? i
            : !1),
        Je = c != null && c.groupKey == null,
        Ze = c == null ? void 0 : c.logExtra,
        et =
          ne != null
            ? ne
            : O == null
              ? void 0
              : O.map(function (e) {
                  return o("parseLWIFormProposal").toLWIFieldCommand(e, te);
                }).find(function (e) {
                  return e != null;
                }),
        tt = et != null ? r("getLWIFieldCommandValues")(et) : null,
        nt = tt == null ? void 0 : tt.from,
        rt = tt == null ? void 0 : tt.requested,
        ot =
          Ke == null
            ? null
            : Ke.flatMap(function (e) {
                return e.toMinor == null ? [] : [String(e.toMinor)];
              }).join(","),
        at = p(
          function () {
            var e = babelHelpers.extends({}, Ze, {
              attempt: re,
              field: Z,
              form: ee,
            });
            return (
              nt != null && (e.from = nt),
              rt != null && (e.requested = rt),
              ot != null && ot !== "" && (e.requested_options = ot),
              e
            );
          },
          [re, Z, ee, ot, nt, rt, Ze],
        );
      d(
        function () {
          if (!(!Ye || Qe.current || Je)) {
            var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
            if (e.status === "OK") {
              Qe.current = !0;
              var t = b(e.gateway);
              ((Xe.current = e.gateway.form === ee ? t : null),
                o("LWIMAIBACopilotEventLog").logLWIMAIBACopilotEvent(
                  "maiba_copilot_apply_rendered",
                  babelHelpers.extends({}, t, {
                    action: "render",
                    conversationID: C,
                    extra_data: babelHelpers.extends({}, at, {
                      latest_turn: String(K),
                    }),
                  }),
                ),
                e.gateway.form === ee &&
                  (e.gateway.recordCopilotSuggestion == null ||
                    e.gateway.recordCopilotSuggestion(Z, {
                      from: nt,
                      requested: [].concat(
                        rt == null ? [] : [rt],
                        ot == null || ot === "" ? [] : ot.split(","),
                      ),
                    })));
            }
          }
        },
        [C, Z, ee, Ye, K, Je, at, ot, nt, rt],
      );
      var it = function () {
          var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
            t =
              e.status === "OK" && e.gateway.form === ee
                ? b(e.gateway)
                : Xe.current;
          t != null &&
            o("LWIMAIBACopilotEventLog").logLWIMAIBACopilotEvent(
              "maiba_copilot_apply_dismissed",
              babelHelpers.extends({}, t, {
                conversationID: C,
                extra_data: at,
              }),
            );
        },
        lt = c == null ? void 0 : c.groupKey,
        st = (l = c == null ? void 0 : c.index) != null ? l : 0,
        ut = (c == null ? void 0 : c.isSelected) !== !1,
        ct = m(function (e) {
          return Fe("apply", !1, H, !1, e);
        }),
        dt = m(function (e) {
          return Fe("undo", !1, H, !1, e);
        }),
        mt = m(function () {
          (it(),
            o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(ae, X),
            Ce("dismissed"));
        });
      return (
        d(
          function () {
            if (!(lt == null || !Ge || ye === "dismissed"))
              return (
                o("MAIBALWIFormProposalGroup").registerLWIProposalGroupPress(
                  lt,
                  re,
                  st,
                  ut ? ct : null,
                  mt,
                  ee,
                ),
                function () {
                  return o(
                    "MAIBALWIFormProposalGroup",
                  ).unregisterLWIProposalGroupPress(lt, re, mt);
                }
              );
          },
          [re, Ge, ee, lt, ut, ye, st],
        ),
        d(
          function () {
            if (!(lt == null || !ze))
              return (
                o("MAIBALWIFormProposalGroup").registerLWIProposalGroupUndo(
                  lt,
                  re,
                  st,
                  ee,
                  dt,
                ),
                function () {
                  return o(
                    "MAIBALWIFormProposalGroup",
                  ).unregisterLWIProposalGroupUndo(lt, re, dt);
                }
              );
          },
          [re, ze, ee, lt, st],
        ),
        u.jsx(r("MAIBALWIFormProposalCardView"), {
          choices: c == null ? Ke : null,
          command: ne,
          isDismissed: ye === "dismissed",
          isDowngraded: V != null && H.mode === "direct",
          isHandledEarlier: de,
          isPending: Be,
          isPressed: be,
          isSuperseded: Le,
          isUndoDisabled: ie,
          names: Te,
          onApply:
            Ge && c == null
              ? function () {
                  (ge(function (e) {
                    return e.apply != null
                      ? e
                      : babelHelpers.extends({}, e, {
                          apply: { isChoice: !1 },
                        });
                  }),
                    Fe("apply"));
                }
              : null,
          onSeeOtherOptions: function (t) {
            var e;
            (it(),
              o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(ae, X),
              Ce("dismissed"),
              (e = Pe.current) == null || e.focus(),
              C != null &&
                L({
                  externalConversationId: C,
                  isSentFromOutOfChat: !1,
                  message: t,
                  originComponent: "MAIBALWIFormProposalCard",
                }));
          },
          onUndo:
            ze && c == null && !be
              ? function () {
                  (ge(function (e) {
                    return e.undone != null
                      ? e
                      : babelHelpers.extends({}, e, { undone: se });
                  }),
                    Fe("undo"));
                }
              : null,
          presses: c == null ? fe : null,
          preview: ke,
          proposal: H,
          refused: we,
          result: se,
          retry: Se,
          row:
            c == null
              ? null
              : {
                  isCheckable: lt != null && (c.isLocked || Ge),
                  isChecked: ut,
                  isDisabled: c.isLocked || c.isRunning || ye != null,
                  isLast: c.isLast,
                  isUndoOffered: lt != null && ze,
                  onToggle: c.onToggle,
                  receiptTarget: c.receiptTarget,
                },
          textRef: Pe,
          timelineRef: Ne,
        })
      );
    }
    O.displayName = O.name + " [from " + i.id + "]";
    function B(e) {
      var t = e.attributesJson,
        n = e.row,
        r = n === void 0 ? null : n,
        a = p(
          function () {
            return o("parseLWIFormProposal").parseLWIFormProposal(t);
          },
          [t],
        );
      return a == null ||
        ((a.field === "duration_days" || a.field === "start_date") &&
          !o("LWIMAIBACopilotGating").isCopilotEntryEnabled())
        ? null
        : u.jsx(O, { proposal: a, row: r }, t);
    }
    ((B.displayName = B.name + " [from " + i.id + "]"), (l.default = B));
  },
  98,
);
