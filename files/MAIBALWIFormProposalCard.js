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
        ((t == null ? void 0 : t.field) === "daily_budget" ||
          (t == null ? void 0 : t.field) === "duration_days") &&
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
                  )
                : t == null
                  ? null
                  : babelHelpers.extends({}, t, { mode: r ? "direct" : "cta" });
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
    function w(t) {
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
        w = f(function () {
          return L == null ? null : D(C != null ? C : "", L);
        }),
        A = w[0],
        F = w[1],
        O = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          s,
          "apply",
        ),
        B = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIDirectFallbacks,
          function () {
            return o("MAIBALWIFormProposalForm").getLWIDirectFallback(O);
          },
        ),
        W = p(
          function () {
            return A != null
              ? A
              : (B == null ? void 0 : B.from) == null
                ? s
                : babelHelpers.extends({}, s, { from: B.from });
          },
          [A, B, s],
        ),
        q = _(!1),
        U = r("getLWIMessageFinality")(y.streamingState),
        V = y.rowIndexFromBottom === 0,
        H = (a = y.offlineThreadingId) != null ? a : "",
        G = [y.botResponseId, H].filter(Boolean),
        z =
          y.botResponseId != null && y.botResponseId !== ""
            ? y.botResponseId
            : H,
        j = W.currency,
        K = W.field,
        Q = W.form,
        X = o("Currency").getOffset(j),
        Y = o("parseLWIFormProposal").toLWIFieldCommand(W, X),
        J = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          W,
          "apply",
        ),
        Z = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          W,
          "undo",
        ),
        ee = { apply: J, undo: Z },
        te = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return o("MAIBALWIFormProposalForm").isLWIFormDirtySinceApply(
              Q,
              ee.apply,
            );
          },
        ),
        ne = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return o("MAIBALWIFormProposalForm").readLWIFormProposalForm(Q, Y);
          },
        ),
        re = r("useJSON")(ne || "null"),
        oe = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return L == null || A != null
              ? "[]"
              : "[" +
                  L.map(function (e) {
                    return (
                      o("MAIBALWIFormProposalForm").readLWIFormProposalForm(
                        Q,
                        o("parseLWIFormProposal").toLWIFieldCommand(e, X),
                      ) || "null"
                    );
                  }).join(",") +
                  "]";
          },
        ),
        ae = r("useJSON")(oe),
        ie = f(function () {
          return o("MAIBALWIFormProposalForm").getStoredLWIFormProposalResult(
            Q,
            K,
            ee,
          );
        }),
        le = ie[0],
        se = ie[1],
        ue = f(function () {
          return (
            le == null &&
            o("MAIBALWIFormProposalForm").wasLWIFormProposalHandled(ee)
          );
        }),
        ce = ue[0],
        de = f(function () {
          return T(J, Z);
        }),
        me = de[0],
        pe = f(function () {
          return me != null
            ? "pressed"
            : le == null &&
                o("MAIBALWIFormProposalForm").wasLWIFormProposalDismissed(ee, G)
              ? "dismissed"
              : null;
        }),
        _e = pe[0],
        fe = pe[1],
        ge = f(null),
        he = ge[0],
        ye = ge[1],
        Ce = _(!1),
        be = _(null),
        ve = (le == null ? void 0 : le.action) === "apply" ? le.receipt : null,
        Se = x(ve),
        Re =
          (re == null ? void 0 : re.status) === "refused" && h.has(re.reason)
            ? re.reason
            : null,
        Le = I(Re, le),
        Ee = ne !== "" && C != null && _e == null && !ce;
      (d(
        function () {
          if (_e === "locked") {
            var e = function () {
              var e = o(
                "MAIBALWIFormProposalForm",
              ).getStoredLWIFormProposalResult(Q, K, { apply: J, undo: Z });
              (e != null ||
                !o("LWIMAIBAFormGateway").isAnyLWIMAIBAFormApplying()) &&
                (se(function (t) {
                  return e != null ? e : t;
                }),
                fe(null));
            };
            return (
              e(),
              o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm(e)
            );
          }
        },
        [J, K, Q, _e, Z],
      ),
        d(
          function () {
            if (me != null) {
              var e = !0;
              return (
                me.press.then(function (t) {
                  if (e) {
                    var n = E(me.action, t);
                    (fe(n === "locked" ? "locked" : null),
                      n === "retry"
                        ? ye(t.result)
                        : n === "result" && se(t.result));
                  }
                }),
                function () {
                  e = !1;
                }
              );
            }
          },
          [me],
        ));
      var ke = function (r, a, i, l) {
          if (
            (a === void 0 && (a = !1),
            i === void 0 && (i = W),
            l === void 0 && (l = !0),
            Ce.current || C == null)
          )
            return (e || (e = n("Promise"))).resolve(!1);
          var t = k(
              r,
              i === W ? Y : o("parseLWIFormProposal").toLWIFieldCommand(i, X),
              Se,
              a,
            ),
            s = (r === "apply" ? a : (le == null ? void 0 : le.isDirect) === !0)
              ? S
              : v,
            u =
              i === W
                ? ee[r]
                : o("parseLWIFormProposal").getLWIFormProposalAttempt(C, i, r);
          if (((Ce.current = !0), fe("pressed"), ye(null), !a && l)) {
            var c;
            (c = be.current) == null || c.focus();
          }
          var d = o("LWIFormSyncState").holdLWIFormSyncDeltas(C),
            m =
              r === "undo" &&
              o("MAIBALWIFormProposalForm").isLWIFormDirtySinceApply(
                Q,
                ee.apply,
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
                    Q,
                    t,
                    r,
                    u,
                    C,
                  );
          return m
            .then(function (e) {
              var n = e.result.receipt;
              (r === "apply" &&
                n.status !== "refused" &&
                o("MAIBALWIFormProposalForm").captureLWIFormApplySnapshot(
                  Q,
                  u,
                  void 0,
                  o(
                    "MAIBALWIFormProposalForm",
                  ).getLWIApplySideEffectBudgetToMinor(n),
                ),
                (Ce.current = !1));
              var a = E(r, e);
              if (
                (fe(a === "locked" ? "locked" : null),
                a === "retry" ? ye(e.result) : a === "result" && se(e.result),
                a !== "locked" && !e.isReplay)
              ) {
                var l = o("MAIBALWIFormProposalResult").toLWIFormSyncReceipt(
                  r,
                  u,
                  i,
                  t,
                  X,
                  n,
                  s,
                );
                o("LWIFormSyncState").queueLWIFormSyncReceipt(C, Q, l);
              }
              return a === "result" && n.status !== "refused";
            })
            .finally(d);
        },
        Ie = m(function () {
          if (
            !(
              q.current ||
              B != null ||
              C == null ||
              Y == null ||
              Y.field !== "daily_budget" ||
              H === "" ||
              le != null ||
              ce ||
              me != null ||
              !r("isMAIBALWIFormDirectApplyEnabled")()
            )
          ) {
            var e = o("LWIFormSyncState").peekLWITypedAmounts(C, H);
            if (!$(W, Y, e)) {
              o("MAIBALWIFormProposalForm").isLWIDirectProposalClaimedByAnother(
                z,
                O,
              ) &&
                o("MAIBALWIFormProposalForm").rememberLWIDirectFallback(O, {
                  from: null,
                  reason: "MULTIPLE_DIRECT",
                });
              return;
            }
            q.current = !0;
            var t = P(W, ee, G, V, Y, e, U === "final", !0),
              n = t.input,
              a = t.liveMinor,
              i = o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(n);
            if (N(i, z, W, a, X, O, C, H)) {
              ke("apply", !0);
              return;
            }
          }
        });
      d(
        function () {
          U !== "pending" && !y.isFromHistory && H !== "" && Ie();
        },
        [U, y.isFromHistory, H],
      );
      var Te = !1,
        De = null;
      if (
        le == null &&
        B == null &&
        _e == null &&
        me == null &&
        !ce &&
        !y.isFromHistory &&
        C != null &&
        Y != null &&
        Y.field === "daily_budget" &&
        (U === "pending" || U === "final") &&
        r("isMAIBALWIFormDirectApplyEnabled")()
      ) {
        var xe,
          $e =
            H === ""
              ? o("LWIFormSyncState").peekLatestLWITypedAmounts(C)
              : o("LWIFormSyncState").peekLWITypedAmounts(C, H),
          Pe =
            $(W, Y, $e) &&
            o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(
              P(W, ee, G, V, Y, $e, !0, !0).input,
            ).kind === "direct";
        ((De =
          Pe && (xe = $e == null ? void 0 : $e.sentAt) != null ? xe : null),
          (Te = De != null));
      }
      var Ne = U === "final" && H === "";
      d(
        function () {
          return M(De, Ne, O);
        },
        [De, Ne, O],
      );
      var Me = !Te && Ee && (le == null || R(le.receipt)) && !Re,
        we = Ee && Se != null && Re !== "STALE_FORM",
        Ae = function (t) {
          Ce.current || C == null || (F(t), ke("apply", !1, t));
        },
        Fe =
          L == null || A != null || le != null || _e != null || ce
            ? null
            : L.map(function (e, t) {
                var n = ae[t],
                  r = o("parseLWIFormProposal").toLWIFieldCommand(e, X),
                  a =
                    (n == null ? void 0 : n.status) === "refused" &&
                    h.has(n.reason);
                return {
                  onApply:
                    Ee && !a && r != null
                      ? function () {
                          return Ae(e);
                        }
                      : null,
                  toMinor:
                    (r == null ? void 0 : r.field) === "daily_budget"
                      ? r.toMinor
                      : null,
                };
              }),
        Oe = _(!1),
        Be =
          (!Te && Ee && (le == null || R(le.receipt)) && !Re) ||
          ((i =
            Fe == null
              ? void 0
              : Fe.some(function (e) {
                  return e.onApply != null;
                })) != null
            ? i
            : !1);
      d(
        function () {
          var e, t;
          if (!(!Be || Oe.current)) {
            var n = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
            n.status === "OK" &&
              ((Oe.current = !0),
              o("LWIMAIBACopilotEventLog").logLWIMAIBACopilotEvent(
                "maiba_copilot_apply_rendered",
                {
                  action: "render",
                  conversationID: C,
                  entryPoint:
                    (e =
                      n.gateway.getEntryPoint == null
                        ? void 0
                        : n.gateway.getEntryPoint()) != null
                      ? e
                      : null,
                  extra_data: { attempt: J, field: K, form: Q },
                  flowID:
                    (t =
                      n.gateway.getFlowID == null
                        ? void 0
                        : n.gateway.getFlowID()) != null
                      ? t
                      : null,
                  product: n.gateway.product,
                },
              ));
          }
        },
        [J, C, K, Q, Be],
      );
      var We = c == null ? void 0 : c.groupKey,
        qe = (l = c == null ? void 0 : c.index) != null ? l : 0,
        Ue = (c == null ? void 0 : c.isSelected) !== !1,
        Ve = m(function () {
          return ke("apply", !1, W, !1);
        }),
        He = m(function () {
          return ke("undo", !1, W, !1);
        }),
        Ge = m(function () {
          (o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(ee, G),
            fe("dismissed"));
        });
      (d(
        function () {
          if (!(We == null || !Me || _e === "dismissed"))
            return (
              o("MAIBALWIFormProposalGroup").registerLWIProposalGroupPress(
                We,
                J,
                qe,
                Ue ? Ve : null,
                Ge,
                Q,
              ),
              function () {
                return o(
                  "MAIBALWIFormProposalGroup",
                ).unregisterLWIProposalGroupPress(We, J, Ge);
              }
            );
        },
        [J, Me, Q, We, Ue, _e, qe],
      ),
        d(
          function () {
            if (!(We == null || !we))
              return (
                o("MAIBALWIFormProposalGroup").registerLWIProposalGroupUndo(
                  We,
                  J,
                  qe,
                  Q,
                  He,
                ),
                function () {
                  return o(
                    "MAIBALWIFormProposalGroup",
                  ).unregisterLWIProposalGroupUndo(We, J, He);
                }
              );
          },
          [J, we, Q, We, qe],
        ));
      var ze =
        (Se != null &&
          Se.status !== "committed_unsettled" &&
          Se.uiAck === "offscreen") ||
        Le
          ? function () {
              var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
              e.status === "OK" &&
                (e.gateway.revealField == null ||
                  e.gateway.revealField(W.field));
            }
          : null;
      return u.jsx(r("MAIBALWIFormProposalCardView"), {
        choices: c == null ? Fe : null,
        command: Y,
        isDismissed: _e === "dismissed",
        isDowngraded: B != null && W.mode === "direct",
        isHandledEarlier: ce,
        isPending: Te,
        isPressed: _e === "pressed" || _e === "locked",
        isUndoDisabled: te,
        onApply:
          Me && c == null
            ? function () {
                ke("apply");
              }
            : null,
        onSeeOtherOptions: function (t) {
          var e;
          (o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(ee, G),
            fe("dismissed"),
            (e = be.current) == null || e.focus(),
            C != null &&
              b({
                externalConversationId: C,
                isSentFromOutOfChat: !1,
                message: t,
                originComponent: "MAIBALWIFormProposalCard",
              }));
        },
        onShow: c == null ? ze : null,
        onUndo:
          we && c == null
            ? function () {
                ke("undo");
              }
            : null,
        preview: re,
        proposal: W,
        refused: Re,
        result: le,
        retry: he,
        row:
          c == null
            ? null
            : {
                isCheckable: We != null && Me && !c.isLocked,
                isChecked: Ue,
                isDisabled: c.isRunning || _e != null,
                isLast: c.isLast,
                isUndoOffered: We != null && we,
                onToggle: c.onToggle,
              },
        textRef: be,
      });
    }
    w.displayName = w.name + " [from " + i.id + "]";
    function A(e) {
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
        : u.jsx(w, { proposal: i, row: a }, t);
    }
    ((A.displayName = A.name + " [from " + i.id + "]"), (l.default = A));
  },
  98,
);
