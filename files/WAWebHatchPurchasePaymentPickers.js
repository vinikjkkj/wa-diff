__d(
  "WAWebHatchPurchasePaymentPickers",
  [
    "fbt",
    "WALogger",
    "WAWebApplyHatchPaymentPreferenceSnapshot",
    "WAWebHatchApprovalManager",
    "WAWebHatchDecisionHolds",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedAccountIdentity",
    "WAWebHatchPurchasePaymentPreference",
    "WAWebHatchVmConnection",
    "WAWebNoop",
    "WAWebToast.react",
    "WAWebToastManager",
    "err",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p = m || (m = o("react")),
      _ = "any_eligible",
      f = { picker: null, pending: null, failed: !1 },
      g = new Map(),
      h = new Map(),
      y = new Map(),
      C = new Set(),
      b = new Map(),
      v = new Set(),
      S = !1,
      R = !1;
    function L(e) {
      var t;
      return (t = g.get(e)) != null ? t : f;
    }
    function E(e) {
      return C.has(e);
    }
    function k(e) {
      return (
        v.add(e),
        function () {
          v.delete(e);
        }
      );
    }
    function I(e) {
      var t,
        n = e.pending,
        r = e.picker;
      return n != null || r == null
        ? n
        : {
            useSavedCards: r.savedCards.selected,
            walletOptionId:
              (t = r.wallet.options.find(function (e) {
                return e.selected;
              })) == null
                ? void 0
                : t.id,
          };
    }
    function T(e) {
      if (!Q(e) || C.has(e)) return Promise.resolve();
      var t = G(e);
      t.read || (t.read = !y.has(e) || t.sending != null);
      var n = x(e, t);
      return (K(e, { failed: !1 }), n);
    }
    function D(e, t) {
      var n,
        r,
        o,
        a = I((n = g.get(e)) != null ? n : f);
      if (a == null) return Promise.resolve();
      var i = (r = t.useSavedCards) != null ? r : a.useSavedCards,
        l = (o = t.walletOptionId) != null ? o : a.walletOptionId;
      if ((i === a.useSavedCards && l === a.walletOptionId) || !U(e, l))
        return Promise.resolve();
      var s = { useSavedCards: i, walletOptionId: l != null ? l : _ },
        u = G(e);
      return (
        (u.queued = V(s, u.sending) ? null : s),
        O(e),
        K(e, { pending: s }),
        x(e, u)
      );
    }
    function x(t, n) {
      S ||
        ((S = !0),
        r("WAWebHatchApprovalManager").subscribe(B),
        o("WAWebHatchVmConnection").subscribeToHatchVmAccountChange(j),
        o(
          "WAWebHatchLinkedAccountIdentity",
        ).subscribeToHatchLinkedAccountChange(j));
      var a = y.get(t);
      if (a != null) return a;
      var i = $(t, n)
        .catch(function () {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-payment-pickers: drain failed",
                ])),
            )
            .catching(r("err")("hatch-payment-pickers: drain failed"))
            .sendLogs("hatch-payment-picker-drain-failed");
        })
        .finally(function () {
          (y.get(t) === i &&
            (y.delete(t), h.delete(t), K(t, { pending: null })),
            O(t),
            Y());
        });
      return (y.set(t, i), i);
    }
    async function $(e, t) {
      if (h.get(e) === t) {
        var n = P(e, t);
        if (n == null) {
          (y.delete(e), h.delete(e));
          return;
        }
        var a = n.choice,
          i = n.verify,
          l = z();
        ((t.sending = a),
          (t.record = r("WAWebHatchApprovalManager").getApproval(e)));
        var s = t.recordChanges;
        O(e);
        var u = await (a != null
          ? o(
              "WAWebHatchPurchasePaymentPreference",
            ).saveHatchPurchasePaymentPreference(e, a)
          : o(
              "WAWebHatchPurchasePaymentPreference",
            ).readHatchPurchasePaymentPreference(e));
        if (((t.sending = null), !(h.get(e) !== t || l !== z() || !Q(e)))) {
          if (u.kind === "closed") {
            q(e);
            return;
          }
          return (
            a != null
              ? (M(e, a, u, t),
                u.kind === "loaded" &&
                  t.queued == null &&
                  F(e, u.snapshot, s === t.recordChanges))
              : w(e, i, u, t),
            O(e),
            $(e, t)
          );
        }
      }
    }
    function P(e, t) {
      var n = t.read,
        r = t.verify;
      if (r != null)
        return ((t.verify = null), (t.read = !1), { choice: null, verify: r });
      var o = N(e, t);
      return (
        (t.read = n && o != null),
        o != null || n ? { choice: o, verify: null } : null
      );
    }
    function N(e, t) {
      var n = t.queued;
      return (
        (t.queued = null),
        n == null || U(e, n.walletOptionId)
          ? n
          : (K(e, { pending: null }), null)
      );
    }
    function M(e, t, n, r) {
      var o = r.queued == null;
      e: {
        var a = n;
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.kind === "loaded" &&
          "picker" in a
        ) {
          var i = a.picker;
          K(e, o ? { picker: i, pending: null } : { picker: i });
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.kind === "option_unavailable"
        ) {
          ((r.queued = null), (r.read = !0), K(e, { pending: null }), H());
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.kind === "unknown"
        ) {
          r.verify = t;
          break e;
        }
        {
          o && (K(e, { pending: null }), H());
          break e;
        }
      }
    }
    function w(e, t, n, r) {
      var o = r.queued == null;
      if (n.kind === "loaded") {
        var a = n.picker;
        (K(e, o ? { picker: a, pending: null } : { picker: a }),
          t != null && A(e, a, t, r));
      } else
        o &&
          (K(e, { picker: null, pending: null, failed: !0 }), t != null && H());
    }
    function A(e, t, n, r) {
      var o = r.queued;
      if (o == null) {
        W(t, n) || H();
        return;
      }
      U(e, null) && !U(e, o.walletOptionId) && H();
    }
    function F(e, t, n) {
      if (n)
        try {
          o(
            "WAWebApplyHatchPaymentPreferenceSnapshot",
          ).applyHatchPaymentPreferenceSnapshot(e, t);
        } catch (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-payment-pickers: snapshot apply failed",
                ])),
            )
            .catching(r("err")("hatch-payment-pickers: snapshot apply failed"))
            .sendLogs("hatch-payment-picker-snapshot-apply-failed");
        }
    }
    function O(e) {
      var t = h.get(e),
        n =
          (t == null ? void 0 : t.sending) != null ||
          (t == null ? void 0 : t.queued) != null,
        a = b.get(e);
      if (n && a == null) {
        var i = r("WAWebNoop"),
          l = new Promise(function (e) {
            i = e;
          });
        (b.set(e, i), o("WAWebHatchDecisionHolds").holdHatchDecision(e, l));
      } else !n && a != null && (b.delete(e), a());
    }
    function B() {
      (h.forEach(function (e, t) {
        var n = r("WAWebHatchApprovalManager").getApproval(t);
        e.sending != null &&
          n != null &&
          n !== e.record &&
          ((e.record = n), e.recordChanges++);
      }),
        Y());
    }
    function W(e, t) {
      var n = e.wallet.options.find(function (e) {
        return e.selected;
      });
      return (
        e.savedCards.selected === t.useSavedCards &&
        (n == null ? void 0 : n.id) === t.walletOptionId
      );
    }
    function q(e) {
      (C.add(e), g.delete(e), h.delete(e), O(e), J());
    }
    function U(e, t) {
      var n,
        o =
          (n = g.get(e)) == null || (n = n.picker) == null
            ? void 0
            : n.wallet.options;
      return (
        X(e) &&
        !r("WAWebHatchApprovalManager").isSettled(e) &&
        !r("WAWebHatchApprovalManager").isDecisionTaken(e) &&
        (t == null ||
          t === _ ||
          o == null ||
          o.some(function (e) {
            return e.id === t && !e.disabled;
          }))
      );
    }
    function V(e, t) {
      return (
        t != null &&
        e.useSavedCards === t.useSavedCards &&
        e.walletOptionId === t.walletOptionId
      );
    }
    function H() {
      try {
        o("WAWebToastManager").ToastManager.open(
          p.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-payment-pickers: toast failed",
              ])),
          )
          .catching(r("err")("hatch-payment-pickers: toast failed"))
          .sendLogs("hatch-payment-picker-toast-failed");
      }
    }
    function G(e) {
      var t,
        n =
          (t = h.get(e)) != null
            ? t
            : {
                queued: null,
                read: !1,
                record: null,
                recordChanges: 0,
                sending: null,
                verify: null,
              };
      return (h.set(e, n), n);
    }
    function z() {
      return (
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration() +
        ":" +
        o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
      );
    }
    function j() {
      (g.clear(),
        h.clear(),
        y.clear(),
        C.clear(),
        Array.from(b.keys()).forEach(O),
        J());
    }
    function K(e, t) {
      var n = L(e),
        r = babelHelpers.extends({}, n, t);
      (r.picker === n.picker &&
        r.pending === n.pending &&
        r.failed === n.failed) ||
        (g.set(e, r), J());
    }
    function Q(e) {
      var t = h.get(e);
      return (
        X(e) ||
        (t == null ? void 0 : t.sending) != null ||
        (t == null ? void 0 : t.queued) != null
      );
    }
    function X(e) {
      return (
        r("WAWebHatchApprovalManager").getApproval(e) != null ||
        r("WAWebHatchApprovalManager").isDeciding(e) ||
        r("WAWebHatchApprovalManager").isRefreshing(e)
      );
    }
    function Y() {
      var e = Array.from(g.keys()).concat(Array.from(y.keys())),
        t = Array.from(new Set(e)).filter(function (e) {
          return !Q(e);
        });
      (t.forEach(function (e) {
        (h.delete(e), y.delete(e), O(e));
      }),
        t.filter(function (e) {
          return g.delete(e);
        }).length > 0 && J());
    }
    function J() {
      R || ((R = !0), queueMicrotask(Z));
    }
    function Z() {
      ((R = !1),
        v.forEach(function (e) {
          try {
            e();
          } catch (e) {
            o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-payment-pickers: listener threw",
                  ])),
              )
              .catching(r("err")("hatch-payment-pickers: listener threw"))
              .sendLogs("hatch-payment-picker-listener-threw");
          }
        }));
    }
    ((l.getHatchPurchasePaymentPickerState = L),
      (l.isHatchPurchasePaymentPickerRetired = E),
      (l.subscribeToHatchPurchasePaymentPickers = k),
      (l.hatchPurchasePaymentSelection = I),
      (l.loadHatchPurchasePaymentPicker = T),
      (l.pickHatchPurchasePayment = D));
  },
  226,
);
