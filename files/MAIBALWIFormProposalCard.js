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
                  (t == null ? void 0 : t.field) ===
                    "audience_advantage_plus" &&
                  (n == null ? void 0 : n.field) === "audience_advantage_plus"
                ? o("parseLWIFormProposal").toLWIAdvantageAudienceUndoCommand(
                    t,
                    n.to,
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
                      n.to,
                      (a = n.refs) == null ? void 0 : a.fromRefs,
                      n.audienceSwitch != null &&
                        n.audienceSwitch.kind !== "update",
                    )
                  : e === "undo" &&
                      (t == null ? void 0 : t.field) === "duration_days" &&
                      (n == null ? void 0 : n.field) === "duration_days"
                    ? o("parseLWIFormProposal").toLWIDurationUndoCommand(
                        t,
                        n.to,
                      )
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
        K = (a = y.offlineThreadingId) != null ? a : "",
        Q = [y.botResponseId, K].filter(Boolean),
        X =
          y.botResponseId != null && y.botResponseId !== ""
            ? y.botResponseId
            : K,
        Y = H.currency,
        J = H.field,
        Z = H.form,
        ee = o("Currency").getOffset(Y),
        te = o("parseLWIFormProposal").toLWIFieldCommand(H, ee),
        ne = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          H,
          "apply",
        ),
        re = o("parseLWIFormProposal").getLWIFormProposalAttempt(
          C != null ? C : "",
          H,
          "undo",
        ),
        oe = { apply: ne, undo: re },
        ae = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return o("MAIBALWIFormProposalForm").isLWIFormDirtySinceApply(
              Z,
              oe.apply,
            );
          },
        ),
        ie = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return o("MAIBALWIFormProposalForm").readLWIFormProposalForm(Z, te);
          },
        ),
        le = r("useJSON")(ie || "null"),
        se = g(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return O == null || W != null
              ? "[]"
              : "[" +
                  O.map(function (e) {
                    return (
                      o("MAIBALWIFormProposalForm").readLWIFormProposalForm(
                        Z,
                        o("parseLWIFormProposal").toLWIFieldCommand(e, ee),
                      ) || "null"
                    );
                  }).join(",") +
                  "]";
          },
        ),
        ue = r("useJSON")(se),
        ce = f(function () {
          return o("MAIBALWIFormProposalForm").getStoredLWIFormProposalResult(
            Z,
            J,
            oe,
          );
        }),
        de = ce[0],
        me = ce[1],
        pe = f(function () {
          return (
            de == null &&
            o("MAIBALWIFormProposalForm").wasLWIFormProposalHandled(oe)
          );
        }),
        _e = pe[0],
        fe = f(function () {
          return I(ne, re);
        }),
        ge = fe[0],
        he = f(function () {
          return F(ge, de, ne, O != null);
        }),
        ye = he[0],
        Ce = he[1],
        be = f(function () {
          return ge != null
            ? "pressed"
            : de == null &&
                o("MAIBALWIFormProposalForm").wasLWIFormProposalDismissed(oe, Q)
              ? "dismissed"
              : null;
        }),
        ve = be[0],
        Se = be[1],
        Re = r("useLWIFormProposalShimmerHold")(
          ve === "pressed" || ve === "locked",
          [J],
        ),
        Le = f(null),
        Ee = Le[0],
        ke = Le[1],
        Ie = _(!1),
        Te = _(null),
        De = _(null),
        xe = (de == null ? void 0 : de.action) === "apply" ? de.receipt : null,
        $e = D(xe),
        Pe =
          (le == null ? void 0 : le.status) === "refused" && h.has(le.reason)
            ? le.reason
            : null,
        Ne = ie !== "" && C != null && ve == null && !_e;
      (d(
        function () {
          if (ve === "locked") {
            var e = function () {
              var e = o(
                "MAIBALWIFormProposalForm",
              ).getStoredLWIFormProposalResult(Z, J, { apply: ne, undo: re });
              (e != null ||
                !o("LWIMAIBAFormGateway").isAnyLWIMAIBAFormApplying()) &&
                (me(function (t) {
                  return e != null ? e : t;
                }),
                Se(null));
            };
            return (
              e(),
              o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm(e)
            );
          }
        },
        [ne, J, Z, ve, re],
      ),
        d(
          function () {
            if (ge != null) {
              var e = !0;
              return (
                ge.press.then(function (t) {
                  if (e) {
                    var n = E(ge.action, t);
                    (Se(n === "locked" ? "locked" : null),
                      n === "retry"
                        ? ke(t.result)
                        : n === "result" && me(t.result),
                      ge.action === "apply" &&
                        t.result.isDirect !== !0 &&
                        Ce(function (e) {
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
          [O, ge],
        ));
      var Me = function (r, a, i, l, s) {
          if (
            (a === void 0 && (a = !1),
            i === void 0 && (i = H),
            l === void 0 && (l = !0),
            s === void 0 && (s = null),
            Ie.current || C == null)
          )
            return (e || (e = n("Promise"))).resolve(M(i.field, null));
          var t =
              r === "apply"
                ? A(le)
                : w(de == null ? void 0 : de.receipt).length > 0,
            u = k(
              r,
              i === H ? te : o("parseLWIFormProposal").toLWIFieldCommand(i, ee),
              $e,
              a,
            ),
            c = (r === "apply" ? a : (de == null ? void 0 : de.isDirect) === !0)
              ? S
              : v,
            d =
              i === H
                ? oe[r]
                : o("parseLWIFormProposal").getLWIFormProposalAttempt(C, i, r);
          if (((Ie.current = !0), Se("pressed"), ke(null), !a && l)) {
            var m;
            (m = De.current) == null || m.focus();
          }
          var p = o("LWIFormSyncState").holdLWIFormSyncDeltas(C),
            _ =
              r === "undo" &&
              o("MAIBALWIFormProposalForm").isLWIFormDirtySinceApply(
                Z,
                oe.apply,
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
                    Z,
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
                Z,
                d,
                void 0,
                o(
                  "MAIBALWIFormProposalForm",
                ).getLWIApplySideEffectBudgetToMinor(n),
              ),
              (Ie.current = !1));
            var a = E(r, e);
            if (
              (Se(a === "locked" ? "locked" : null),
              a === "retry" ? ke(e.result) : a === "result" && me(e.result),
              a !== "locked" && !e.isReplay)
            ) {
              var l = o("MAIBALWIFormProposalResult").toLWIFormSyncReceipt(
                r,
                d,
                i,
                u,
                ee,
                n,
                c,
              );
              o("LWIFormSyncState").queueLWIFormSyncReceipt(C, Z, l);
            }
            return M(i.field, a === "result" ? e.result : null, t);
          }).finally(p);
        },
        we = m(function () {
          if (
            !(
              G.current ||
              V != null ||
              C == null ||
              te == null ||
              te.field !== "daily_budget" ||
              K === "" ||
              de != null ||
              _e ||
              ge != null ||
              !o("LWIMAIBACopilotGating").isCopilotEntryEnabled()
            )
          ) {
            var e = o("LWIFormSyncState").peekLWITypedAmounts(C, K);
            if (!x(H, te, e)) {
              o("MAIBALWIFormProposalForm").isLWIDirectProposalClaimedByAnother(
                X,
                U,
              ) &&
                o("MAIBALWIFormProposalForm").rememberLWIDirectFallback(U, {
                  from: null,
                  reason: "MULTIPLE_DIRECT",
                });
              return;
            }
            G.current = !0;
            var t = $(H, oe, Q, j, te, e, z === "final"),
              n = t.input,
              r = t.liveMinor,
              a = o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(n);
            if (P(a, X, H, r, ee, U, C, K)) {
              Me("apply", !0);
              return;
            }
          }
        });
      d(
        function () {
          z !== "pending" && !y.isFromHistory && K !== "" && we();
        },
        [z, y.isFromHistory, K],
      );
      var Ae = !1,
        Fe = null;
      if (
        de == null &&
        V == null &&
        ve == null &&
        ge == null &&
        !_e &&
        !y.isFromHistory &&
        C != null &&
        te != null &&
        te.field === "daily_budget" &&
        (z === "pending" || z === "final") &&
        o("LWIMAIBACopilotGating").isCopilotEntryEnabled()
      ) {
        var Oe,
          Be =
            K === ""
              ? o("LWIFormSyncState").peekLatestLWITypedAmounts(C)
              : o("LWIFormSyncState").peekLWITypedAmounts(C, K),
          We =
            x(H, te, Be) &&
            o("getLWIDirectApplyDecision").getLWIDirectApplyDecision(
              $(H, oe, Q, j, te, Be, !0).input,
            ).kind === "direct";
        ((Fe =
          We && (Oe = Be == null ? void 0 : Be.sentAt) != null ? Oe : null),
          (Ae = Fe != null));
      }
      var qe = z === "final" && K === "";
      d(
        function () {
          return N(Fe, qe, U);
        },
        [Fe, qe, U],
      );
      var Ue = !Ae && Ne && (de == null || R(de.receipt)) && !Pe,
        Ve =
          Ne &&
          $e != null &&
          Pe !== "STALE_FORM" &&
          ($e.field !== "audience_advantage_plus" || $e.to === "on"),
        He = function (t) {
          Ie.current ||
            C == null ||
            (q(t),
            Ce(function (e) {
              return e.apply != null
                ? e
                : babelHelpers.extends({}, e, { apply: { isChoice: !0 } });
            }),
            Me("apply", !1, t));
        },
        Ge =
          O == null || W != null || de != null || ve != null || _e
            ? null
            : O.map(function (e, t) {
                var n = ue[t],
                  r = o("parseLWIFormProposal").toLWIFieldCommand(e, ee),
                  a =
                    (n == null ? void 0 : n.status) === "refused" &&
                    h.has(n.reason);
                return {
                  onApply:
                    Ne && !a && r != null
                      ? function () {
                          return He(e);
                        }
                      : null,
                  toMinor:
                    (r == null ? void 0 : r.field) === "daily_budget"
                      ? r.toMinor
                      : null,
                };
              }),
        ze = _(!1),
        je = _(null),
        Ke =
          (!Ae && Ne && (de == null || R(de.receipt)) && !Pe) ||
          ((i =
            Ge == null
              ? void 0
              : Ge.some(function (e) {
                  return e.onApply != null;
                })) != null
            ? i
            : !1),
        Qe = c != null && c.groupKey == null,
        Xe = c == null ? void 0 : c.logExtra,
        Ye =
          te != null
            ? te
            : O == null
              ? void 0
              : O.map(function (e) {
                  return o("parseLWIFormProposal").toLWIFieldCommand(e, ee);
                }).find(function (e) {
                  return e != null;
                }),
        Je = Ye != null ? r("getLWIFieldCommandValues")(Ye) : null,
        Ze = Je == null ? void 0 : Je.from,
        et = Je == null ? void 0 : Je.requested,
        tt =
          Ge == null
            ? null
            : Ge.flatMap(function (e) {
                return e.toMinor == null ? [] : [String(e.toMinor)];
              }).join(","),
        nt = p(
          function () {
            var e = babelHelpers.extends({}, Xe, {
              attempt: ne,
              field: J,
              form: Z,
            });
            return (
              Ze != null && (e.from = Ze),
              et != null && (e.requested = et),
              tt != null && tt !== "" && (e.requested_options = tt),
              e
            );
          },
          [ne, J, Z, tt, Ze, et, Xe],
        );
      d(
        function () {
          if (!(!Ke || ze.current || Qe)) {
            var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
            if (e.status === "OK") {
              ze.current = !0;
              var t = b(e.gateway);
              ((je.current = e.gateway.form === Z ? t : null),
                o("LWIMAIBACopilotEventLog").logLWIMAIBACopilotEvent(
                  "maiba_copilot_apply_rendered",
                  babelHelpers.extends({}, t, {
                    action: "render",
                    conversationID: C,
                    extra_data: nt,
                  }),
                ),
                e.gateway.form === Z &&
                  (e.gateway.recordCopilotSuggestion == null ||
                    e.gateway.recordCopilotSuggestion(J, {
                      from: Ze,
                      requested: [].concat(
                        et == null ? [] : [et],
                        tt == null || tt === "" ? [] : tt.split(","),
                      ),
                    })));
            }
          }
        },
        [C, J, Z, Ke, Qe, nt, tt, Ze, et],
      );
      var rt = function () {
          var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
            t =
              e.status === "OK" && e.gateway.form === Z
                ? b(e.gateway)
                : je.current;
          t != null &&
            o("LWIMAIBACopilotEventLog").logLWIMAIBACopilotEvent(
              "maiba_copilot_apply_dismissed",
              babelHelpers.extends({}, t, {
                conversationID: C,
                extra_data: nt,
              }),
            );
        },
        ot = c == null ? void 0 : c.groupKey,
        at = (l = c == null ? void 0 : c.index) != null ? l : 0,
        it = (c == null ? void 0 : c.isSelected) !== !1,
        lt = m(function (e) {
          return Me("apply", !1, H, !1, e);
        }),
        st = m(function (e) {
          return Me("undo", !1, H, !1, e);
        }),
        ut = m(function () {
          (rt(),
            o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(oe, Q),
            Se("dismissed"));
        });
      return (
        d(
          function () {
            if (!(ot == null || !Ue || ve === "dismissed"))
              return (
                o("MAIBALWIFormProposalGroup").registerLWIProposalGroupPress(
                  ot,
                  ne,
                  at,
                  it ? lt : null,
                  ut,
                  Z,
                ),
                function () {
                  return o(
                    "MAIBALWIFormProposalGroup",
                  ).unregisterLWIProposalGroupPress(ot, ne, ut);
                }
              );
          },
          [ne, Ue, Z, ot, it, ve, at],
        ),
        d(
          function () {
            if (!(ot == null || !Ve))
              return (
                o("MAIBALWIFormProposalGroup").registerLWIProposalGroupUndo(
                  ot,
                  ne,
                  at,
                  Z,
                  st,
                ),
                function () {
                  return o(
                    "MAIBALWIFormProposalGroup",
                  ).unregisterLWIProposalGroupUndo(ot, ne, st);
                }
              );
          },
          [ne, Ve, Z, ot, at],
        ),
        u.jsx(r("MAIBALWIFormProposalCardView"), {
          choices: c == null ? Ge : null,
          command: te,
          isDismissed: ve === "dismissed",
          isDowngraded: V != null && H.mode === "direct",
          isHandledEarlier: _e,
          isPending: Ae,
          isPressed: Re,
          isUndoDisabled: ae,
          onApply:
            Ue && c == null
              ? function () {
                  (Ce(function (e) {
                    return e.apply != null
                      ? e
                      : babelHelpers.extends({}, e, {
                          apply: { isChoice: !1 },
                        });
                  }),
                    Me("apply"));
                }
              : null,
          onSeeOtherOptions: function (t) {
            var e;
            (rt(),
              o("MAIBALWIFormProposalForm").markLWIFormProposalDismissed(oe, Q),
              Se("dismissed"),
              (e = Te.current) == null || e.focus(),
              C != null &&
                L({
                  externalConversationId: C,
                  isSentFromOutOfChat: !1,
                  message: t,
                  originComponent: "MAIBALWIFormProposalCard",
                }));
          },
          onUndo:
            Ve && c == null && !Re
              ? function () {
                  (Ce(function (e) {
                    return e.undone != null
                      ? e
                      : babelHelpers.extends({}, e, { undone: de });
                  }),
                    Me("undo"));
                }
              : null,
          presses: c == null ? ye : null,
          preview: le,
          proposal: H,
          refused: Pe,
          result: de,
          retry: Ee,
          row:
            c == null
              ? null
              : {
                  isCheckable: ot != null && (c.isLocked || Ue),
                  isChecked: it,
                  isDisabled: c.isLocked || c.isRunning || ve != null,
                  isLast: c.isLast,
                  isUndoOffered: ot != null && Ve,
                  onToggle: c.onToggle,
                  receiptTarget: c.receiptTarget,
                },
          textRef: Te,
          timelineRef: De,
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
