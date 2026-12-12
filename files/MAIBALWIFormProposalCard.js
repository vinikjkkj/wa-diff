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
                    n.audienceSwitch != null &&
                      n.audienceSwitch.kind !== "update",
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
      return (e == null ? void 0 : e.status) === "applied" ||
        (e == null ? void 0 : e.status) === "adjusted" ||
        ((e == null ? void 0 : e.status) === "committed_unsettled" &&
          e.to !== e.from)
        ? e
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
          i == null,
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
    function F(t) {
      var a,
        i,
        l,
        s = t.proposal,
        c = t.row,
        y = o("MAIBAMessageContext").useMAIBAMessageContext(),
        C = y.externalConversationId,
        L = r("useMAIBASendMessageFromInsideChat")(),
        F = p(
          function () {
            return o("parseLWIFormProposal").getLWIBudgetChoices(s);
          },
          [s],
        ),
        O = f(function () {
          return F == null ? null : T(C != null ? C : "", F);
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
            return F == null || B != null
              ? "[]"
              : "[" +
                  F.map(function (e) {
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
          return I(te, ne);
        }),
        fe = _e[0],
        ge = f(function () {
          var e =
              (fe == null ? void 0 : fe.action) === "undo" ||
              (ce == null ? void 0 : ce.action) === "undo"
                ? o(
                    "MAIBALWIFormProposalForm",
                  ).getRememberedLWIFormProposalApply(te)
                : null,
            t =
              e != null
                ? e
                : (ce == null ? void 0 : ce.action) === "apply"
                  ? ce
                  : null;
          return {
            apply:
              t != null && t.isDirect !== !0 ? { isChoice: F != null } : null,
            undone: e,
          };
        }),
        he = ge[0],
        ye = ge[1],
        Ce = f(function () {
          return fe != null
            ? "pressed"
            : ce == null &&
                o("MAIBALWIFormProposalForm").wasLWIFormProposalDismissed(re, K)
              ? "dismissed"
              : null;
        }),
        be = Ce[0],
        ve = Ce[1],
        Se = r("useLWIFormProposalShimmerHold")(
          be === "pressed" || be === "locked",
          [Y],
        ),
        Re = f(null),
        Le = Re[0],
        Ee = Re[1],
        ke = _(!1),
        Ie = _(null),
        Te = _(null),
        De = (ce == null ? void 0 : ce.action) === "apply" ? ce.receipt : null,
        xe = D(De),
        $e =
          (ie == null ? void 0 : ie.status) === "refused" && h.has(ie.reason)
            ? ie.reason
            : null,
        Pe = ae !== "" && C != null && be == null && !pe;
      (d(
        function () {
          if (be === "locked") {
            var e = function () {
              var e = o(
                "MAIBALWIFormProposalForm",
              ).getStoredLWIFormProposalResult(J, Y, { apply: te, undo: ne });
              (e != null ||
                !o("LWIMAIBAFormGateway").isAnyLWIMAIBAFormApplying()) &&
                (de(function (t) {
                  return e != null ? e : t;
                }),
                ve(null));
            };
            return (
              e(),
              o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm(e)
            );
          }
        },
        [te, Y, J, be, ne],
      ),
        d(
          function () {
            if (fe != null) {
              var e = !0;
              return (
                fe.press.then(function (t) {
                  if (e) {
                    var n = E(fe.action, t);
                    (ve(n === "locked" ? "locked" : null),
                      n === "retry"
                        ? Ee(t.result)
                        : n === "result" && de(t.result),
                      fe.action === "apply" &&
                        t.result.isDirect !== !0 &&
                        ye(function (e) {
                          return e.apply != null
                            ? e
                            : babelHelpers.extends({}, e, {
                                apply: { isChoice: F != null },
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
          [F, fe],
        ));
      var Ne = function (r, a, i, l, s) {
          if (
            (a === void 0 && (a = !1),
            i === void 0 && (i = V),
            l === void 0 && (l = !0),
            s === void 0 && (s = null),
            ke.current || C == null)
          )
            return (e || (e = n("Promise"))).resolve(M(i.field, null));
          var t =
              r === "apply"
                ? A(ie)
                : w(ce == null ? void 0 : ce.receipt).length > 0,
            u = k(
              r,
              i === V ? ee : o("parseLWIFormProposal").toLWIFieldCommand(i, Z),
              xe,
              a,
            ),
            c = (r === "apply" ? a : (ce == null ? void 0 : ce.isDirect) === !0)
              ? S
              : v,
            d =
              i === V
                ? re[r]
                : o("parseLWIFormProposal").getLWIFormProposalAttempt(C, i, r);
          if (((ke.current = !0), ve("pressed"), Ee(null), !a && l)) {
            var m;
            (m = Te.current) == null || m.focus();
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
              (ke.current = !1));
            var a = E(r, e);
            if (
              (ve(a === "locked" ? "locked" : null),
              a === "retry" ? Ee(e.result) : a === "result" && de(e.result),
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
            return M(i.field, a === "result" ? e.result : null, t);
          }).finally(p);
        },
        Me = m(function () {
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
              !o("LWIMAIBACopilotGating").isCopilotEntryEnabled()
            )
          ) {
            var e = o("LWIFormSyncState").peekLWITypedAmounts(C, j);
            if (!x(V, ee, e)) {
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
            var t = $(V, re, K, z, ee, e, G === "final"),
              n = t.input,
              r = t.liveMinor,
              a = o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(n);
            if (P(a, Q, V, r, Z, q, C, j)) {
              Ne("apply", !0);
              return;
            }
          }
        });
      d(
        function () {
          G !== "pending" && !y.isFromHistory && j !== "" && Me();
        },
        [G, y.isFromHistory, j],
      );
      var we = !1,
        Ae = null;
      if (
        ce == null &&
        U == null &&
        be == null &&
        fe == null &&
        !pe &&
        !y.isFromHistory &&
        C != null &&
        ee != null &&
        ee.field === "daily_budget" &&
        (G === "pending" || G === "final") &&
        o("LWIMAIBACopilotGating").isCopilotEntryEnabled()
      ) {
        var Fe,
          Oe =
            j === ""
              ? o("LWIFormSyncState").peekLatestLWITypedAmounts(C)
              : o("LWIFormSyncState").peekLWITypedAmounts(C, j),
          Be =
            x(V, ee, Oe) &&
            o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(
              $(V, re, K, z, ee, Oe, !0).input,
            ).kind === "direct";
        ((Ae =
          Be && (Fe = Oe == null ? void 0 : Oe.sentAt) != null ? Fe : null),
          (we = Ae != null));
      }
      var We = G === "final" && j === "";
      d(
        function () {
          return N(Ae, We, q);
        },
        [Ae, We, q],
      );
      var qe = !we && Pe && (ce == null || R(ce.receipt)) && !$e,
        Ue = Pe && xe != null && $e !== "STALE_FORM",
        Ve = function (t) {
          ke.current ||
            C == null ||
            (W(t),
            ye(function (e) {
              return e.apply != null
                ? e
                : babelHelpers.extends({}, e, { apply: { isChoice: !0 } });
            }),
            Ne("apply", !1, t));
        },
        He =
          F == null || B != null || ce != null || be != null || pe
            ? null
            : F.map(function (e, t) {
                var n = se[t],
                  r = o("parseLWIFormProposal").toLWIFieldCommand(e, Z),
                  a =
                    (n == null ? void 0 : n.status) === "refused" &&
                    h.has(n.reason);
                return {
                  onApply:
                    Pe && !a && r != null
                      ? function () {
                          return Ve(e);
                        }
                      : null,
                  toMinor:
                    (r == null ? void 0 : r.field) === "daily_budget"
                      ? r.toMinor
                      : null,
                };
              }),
        Ge = _(!1),
        ze = _(null),
        je =
          (!we && Pe && (ce == null || R(ce.receipt)) && !$e) ||
          ((i =
            He == null
              ? void 0
              : He.some(function (e) {
                  return e.onApply != null;
                })) != null
            ? i
            : !1),
        Ke = c != null && c.groupKey == null,
        Qe = c == null ? void 0 : c.logExtra,
        Xe =
          ee != null
            ? ee
            : F == null
              ? void 0
              : F.map(function (e) {
                  return o("parseLWIFormProposal").toLWIFieldCommand(e, Z);
                }).find(function (e) {
                  return e != null;
                }),
        Ye = Xe != null ? r("getLWIFieldCommandValues")(Xe) : null,
        Je = Ye == null ? void 0 : Ye.from,
        Ze = Ye == null ? void 0 : Ye.requested,
        et =
          He == null
            ? null
            : He.flatMap(function (e) {
                return e.toMinor == null ? [] : [String(e.toMinor)];
              }).join(","),
        tt = p(
          function () {
            var e = babelHelpers.extends({}, Qe, {
              attempt: te,
              field: Y,
              form: J,
            });
            return (
              Je != null && (e.from = Je),
              Ze != null && (e.requested = Ze),
              et != null && et !== "" && (e.requested_options = et),
              e
            );
          },
          [te, Y, J, et, Je, Ze, Qe],
        );
      d(
        function () {
          if (!(!je || Ge.current || Ke)) {
            var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
            if (e.status === "OK") {
              Ge.current = !0;
              var t = b(e.gateway);
              ((ze.current = e.gateway.form === J ? t : null),
                o("LWIMAIBACopilotEventLog").logLWIMAIBACopilotEvent(
                  "maiba_copilot_apply_rendered",
                  babelHelpers.extends({}, t, {
                    action: "render",
                    conversationID: C,
                    extra_data: tt,
                  }),
                ));
            }
          }
        },
        [C, J, je, Ke, tt],
      );
      var nt = function () {
          var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
            t =
              e.status === "OK" && e.gateway.form === J
                ? b(e.gateway)
                : ze.current;
          t != null &&
            o("LWIMAIBACopilotEventLog").logLWIMAIBACopilotEvent(
              "maiba_copilot_apply_dismissed",
              babelHelpers.extends({}, t, {
                conversationID: C,
                extra_data: tt,
              }),
            );
        },
        rt = c == null ? void 0 : c.groupKey,
        ot = (l = c == null ? void 0 : c.index) != null ? l : 0,
        at = (c == null ? void 0 : c.isSelected) !== !1,
        it = m(function (e) {
          return Ne("apply", !1, V, !1, e);
        }),
        lt = m(function (e) {
          return Ne("undo", !1, V, !1, e);
        }),
        st = m(function () {
          (nt(),
            o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(re, K),
            ve("dismissed"));
        });
      return (
        d(
          function () {
            if (!(rt == null || !qe || be === "dismissed"))
              return (
                o("MAIBALWIFormProposalGroup").registerLWIProposalGroupPress(
                  rt,
                  te,
                  ot,
                  at ? it : null,
                  st,
                  J,
                ),
                function () {
                  return o(
                    "MAIBALWIFormProposalGroup",
                  ).unregisterLWIProposalGroupPress(rt, te, st);
                }
              );
          },
          [te, qe, J, rt, at, be, ot],
        ),
        d(
          function () {
            if (!(rt == null || !Ue))
              return (
                o("MAIBALWIFormProposalGroup").registerLWIProposalGroupUndo(
                  rt,
                  te,
                  ot,
                  J,
                  lt,
                ),
                function () {
                  return o(
                    "MAIBALWIFormProposalGroup",
                  ).unregisterLWIProposalGroupUndo(rt, te, lt);
                }
              );
          },
          [te, Ue, J, rt, ot],
        ),
        u.jsx(r("MAIBALWIFormProposalCardView"), {
          choices: c == null ? He : null,
          command: ee,
          isDismissed: be === "dismissed",
          isDowngraded: U != null && V.mode === "direct",
          isHandledEarlier: pe,
          isPending: we,
          isPressed: Se,
          isUndoDisabled: oe,
          onApply:
            qe && c == null
              ? function () {
                  (ye(function (e) {
                    return e.apply != null
                      ? e
                      : babelHelpers.extends({}, e, {
                          apply: { isChoice: !1 },
                        });
                  }),
                    Ne("apply"));
                }
              : null,
          onSeeOtherOptions: function (t) {
            var e;
            (nt(),
              o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(re, K),
              ve("dismissed"),
              (e = Ie.current) == null || e.focus(),
              C != null &&
                L({
                  externalConversationId: C,
                  isSentFromOutOfChat: !1,
                  message: t,
                  originComponent: "MAIBALWIFormProposalCard",
                }));
          },
          onUndo:
            Ue && c == null && !Se
              ? function () {
                  (ye(function (e) {
                    return e.undone != null
                      ? e
                      : babelHelpers.extends({}, e, { undone: ce });
                  }),
                    Ne("undo"));
                }
              : null,
          presses: c == null ? he : null,
          preview: ie,
          proposal: V,
          refused: $e,
          result: ce,
          retry: Le,
          row:
            c == null
              ? null
              : {
                  isCheckable: rt != null && (c.isLocked || qe),
                  isChecked: at,
                  isDisabled: c.isLocked || c.isRunning || be != null,
                  isLast: c.isLast,
                  isUndoOffered: rt != null && Ue,
                  onToggle: c.onToggle,
                  receiptTarget: c.receiptTarget,
                },
          textRef: Ie,
          timelineRef: Te,
        })
      );
    }
    F.displayName = F.name + " [from " + i.id + "]";
    function O(e) {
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
        : u.jsx(F, { proposal: a, row: r }, t);
    }
    ((O.displayName = O.name + " [from " + i.id + "]"), (l.default = O));
  },
  98,
);
