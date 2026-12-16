__d(
  "WAWebHatchApprovalManager",
  ["WAWebHatchCheckoutWalletGroups", "WAWebHatchFlightCheckoutWallet"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
        function e() {
          ((this.$1 = new Map()),
            (this.$2 = []),
            (this.$3 = new Set()),
            (this.$4 = new Map()),
            (this.$5 = new Map()),
            (this.$6 = new Set()),
            (this.$7 = new Set()),
            (this.$8 = new Set()),
            (this.$9 = new Map()),
            (this.$10 = new Map()),
            (this.$11 = []));
        }
        var t = e.prototype;
        return (
          (t.getPendingApprovals = function () {
            return this.$2;
          }),
          (t.getApproval = function (t) {
            return this.$1.get(t);
          }),
          (t.isSettled = function (t) {
            return this.$3.has(t);
          }),
          (t.isDeciding = function (t) {
            return this.$4.has(t);
          }),
          (t.getDecidingApproval = function (t) {
            return this.$4.get(t);
          }),
          (t.isDecisionTaken = function (t) {
            return this.$7.has(t);
          }),
          (t.upsertApproval = function (t) {
            if (!this.$3.has(t.approvalId)) {
              if (this.$4.has(t.approvalId)) {
                (this.$4.set(t.approvalId, t), this.$8.delete(t.approvalId));
                return;
              }
              (this.$8.delete(t.approvalId),
                this.$1.set(t.approvalId, t),
                this.$12());
            }
          }),
          (t.holdForRefresh = function (t) {
            if (this.$4.has(t)) {
              this.$8.add(t);
              return;
            }
            (this.$8.add(t), this.$1.delete(t) && this.$12());
          }),
          (t.isRefreshing = function (t) {
            return this.$8.has(t);
          }),
          (t.resolveApproval = function (t) {
            if (this.$4.has(t)) {
              (this.$4.set(t, null), this.$8.delete(t));
              return;
            }
            var e = this.$8.delete(t);
            (this.$1.delete(t) || e) && this.$12();
          }),
          (t.beginDecision = function (t) {
            var e = this.$1.get(t);
            e != null &&
              (this.$4.set(t, e),
              this.$7.delete(t),
              this.$1.delete(t),
              this.$12());
          }),
          (t.watchOutcome = function (t, n) {
            this.$5.set(t, n);
          }),
          (t.endDecision = function (t) {
            if (
              (this.$4.delete(t),
              this.$8.delete(t),
              this.$7.add(t),
              !!this.$5.has(t))
            ) {
              if (this.$9.has(t)) {
                this.$13(t, this.$9.get(t));
                return;
              }
              this.$6.add(t);
            }
          }),
          (t.restoreDecision = function (t) {
            var e = this.$4.get(t);
            this.$4.delete(t);
            var n = this.$8.has(t);
            return (
              this.$6.has(t) ||
                (this.$9.has(t) && this.$10.set(t, this.$9.get(t)),
                this.$5.delete(t),
                this.$9.delete(t)),
              this.$3.has(t)
                ? !1
                : n
                  ? !0
                  : e == null
                    ? !1
                    : (this.$1.set(t, e), this.$12(), !0)
            );
          }),
          (t.takeOutcomeSettledWhileDeciding = function (t) {
            if (!this.$10.has(t)) return null;
            var e = this.$10.get(t);
            return (this.$10.delete(t), { outcomeLabel: e });
          }),
          (t.getFundedCheckout = function (t) {
            return c(this.$1.get(t));
          }),
          (t.hasCheckoutPaymentOption = function (t, n) {
            var e;
            return (
              ((e = c(this.$1.get(t))) == null
                ? void 0
                : e.paymentOptions.some(function (e) {
                    return e.paymentId === n;
                  })) === !0
            );
          }),
          (t.applyCheckoutPaymentOption = function (t, n) {
            var e = this.$1.get(t),
              r = c(e);
            if (e == null || r == null) return !1;
            var o = r.paymentOptions.filter(function (e) {
                return e.paymentId === n;
              }),
              a = _(e, n, o) ? null : o[0];
            if (a == null) return !1;
            var i = d(e, a);
            return i == null ? !1 : (this.$1.set(t, i), this.$12(), !0);
          }),
          (t.settleApproval = function (t, n) {
            var e = !this.$3.has(t);
            (this.$3.add(t),
              this.$4.delete(t),
              this.$8.delete(t),
              this.$7.delete(t),
              (this.$1.delete(t) || e) && this.$12(),
              this.$6.has(t)
                ? this.$13(t, n)
                : this.$5.has(t) && !this.$9.has(t) && this.$9.set(t, n));
          }),
          (t.$13 = function (t, n) {
            var e = this.$5.get(t);
            (this.$5.delete(t),
              this.$6.delete(t),
              this.$9.delete(t),
              e == null || e(n));
          }),
          (t.subscribe = function (t) {
            var e = this;
            this.$11.push(t);
            var n = !1;
            return function () {
              if (!n) {
                n = !0;
                var r = e.$11.indexOf(t);
                r !== -1 && e.$11.splice(r, 1);
              }
            };
          }),
          (t.$12 = function () {
            this.$2 = Array.from(this.$1.values());
            for (var e of [].concat(this.$11)) e();
          }),
          e
        );
      })(),
      s = new e(),
      u = s;
    function c(e) {
      var t, n;
      return (t =
        (n = e == null ? void 0 : e.shopifyCheckout) != null
          ? n
          : e == null
            ? void 0
            : e.browserCheckout) != null
        ? t
        : o("WAWebHatchFlightCheckoutWallet").hatchFlightFundedCheckout(e);
    }
    function d(e, t) {
      var n,
        r = e.browserCheckout,
        a = e.reservationCheckout,
        i = e.shopifyCheckout,
        l = {
          paymentId: t.paymentId,
          paymentMethodLabel: t.paymentMethodLabel,
          cardBrand: t.cardBrand,
          cardLast4: t.cardLast4,
        },
        s = (n = e.serverPaymentProvider) != null ? n : m(e),
        u = babelHelpers.extends({}, e, {
          serverPaymentProvider: s,
          paymentProvider:
            s != null && s.wallet === p(t.paymentMethod) ? s.provider : void 0,
        });
      return i != null
        ? babelHelpers.extends(
            {},
            u,
            {
              shopifyCheckout: babelHelpers.extends({}, i, l, {
                paymentProvider: t.paymentMethod,
              }),
            },
            a != null ? { reservationCheckout: f(a, t) } : null,
          )
        : r != null
          ? babelHelpers.extends({}, u, {
              browserCheckout: babelHelpers.extends({}, r, l, {
                paymentProvider: t.paymentMethod,
              }),
            })
          : o("WAWebHatchFlightCheckoutWallet").withHatchFlightFunding(u, t);
    }
    function m(e) {
      var t,
        n = e.paymentProvider;
      if (n == null) return null;
      var r = c(e),
        a = p((t = r == null ? void 0 : r.paymentProvider) != null ? t : "");
      if (a !== "") return { wallet: a, provider: n };
      var i = o("WAWebHatchCheckoutWalletGroups").fundingOptionId(r),
        l =
          r == null
            ? void 0
            : r.paymentOptions.find(function (e) {
                return e.paymentId === i;
              });
      return l == null ? null : { wallet: p(l.paymentMethod), provider: n };
    }
    function p(e) {
      return e.trim().toLowerCase();
    }
    function _(e, t, n) {
      var r = e.reservationCheckout;
      return (
        r != null &&
        (n.length > 1 ||
          r.walletOptions.filter(function (e) {
            return e.paymentId === t;
          }).length > 1)
      );
    }
    function f(e, t) {
      var n,
        r = e.walletOptions.find(function (e) {
          return e.paymentId === t.paymentId;
        });
      return babelHelpers.extends({}, e, {
        paymentSelection: {
          paymentId: t.paymentId,
          paymentMethod: t.paymentMethod,
          paymentType:
            (n = r == null ? void 0 : r.paymentType) != null ? n : null,
        },
      });
    }
    l.default = u;
  },
  98,
);
