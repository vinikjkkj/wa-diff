__d(
  "WAWebBrazilPaymentState",
  [
    "WAWebBizOrderDetailsParams",
    "WAWebBrazilPaidAmount",
    "WAWebBrazilPaymentAppSwitchStatus",
    "WAWebBrazilPaymentStateKeys",
    "WAWebPaymentDetailsModels",
    "WAWebPaymentDetailsStatusPolicy",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "additional_note",
      s = "APPSWITCH",
      u = "NATIVE";
    function c(e) {
      var t;
      return (
        ((t = A(e)) == null
          ? void 0
          : t[o("WAWebBrazilPaymentStateKeys").RECEIPT_AND_STATE_STAMP_KEY]) ===
        !0
      );
    }
    function d(e) {
      var t;
      return (
        $(e) &&
        ((t = A(e)) == null
          ? void 0
          : t[
              o("WAWebBrazilPaymentStateKeys")
                .APP_SWITCH_RECEIPT_AND_STATE_STAMP_KEY
            ]) === !0
      );
    }
    function m(e) {
      var t;
      return (
        ($(e) || P(e)) &&
        ((t = A(e)) == null
          ? void 0
          : t[
              o("WAWebBrazilPaymentStateKeys")
                .PIX_NATIVE_RECEIPT_AND_STATE_STAMP_KEY
            ]) === !0
      );
    }
    function p(e) {
      return d(e)
        ? o("WAWebPaymentDetailsModels").PaymentDetailsFlow.APP_SWITCH
        : m(e)
          ? o("WAWebPaymentDetailsModels").PaymentDetailsFlow.PIX_NATIVE
          : o("WAWebPaymentDetailsModels").PaymentDetailsFlow.COPY_PASTE;
    }
    function _(e) {
      var t;
      return (
        ((t = A(e)) == null
          ? void 0
          : t[o("WAWebBrazilPaymentStateKeys").BUBBLE_VERSION_KEY]) !==
        o("WAWebBrazilPaymentStateKeys").BUBBLE_VERSION_WITHOUT_ADD_RECEIPT
      );
    }
    function f(e) {
      var t,
        n =
          (t = A(e)) == null
            ? void 0
            : t[o("WAWebBrazilPaymentStateKeys").BUBBLE_VERSION_KEY];
      return typeof n == "number" && Number.isInteger(n) ? n : null;
    }
    function g(e) {
      return y(e, s);
    }
    function h(e) {
      return y(e, u);
    }
    function y(e, t) {
      var n,
        r = (n = A(e)) == null ? void 0 : n.payment_settings;
      return (
        Array.isArray(r) &&
        r.some(function (e) {
          var n,
            r,
            o =
              (n = F((r = F(e)) == null ? void 0 : r.pix_static_code)) == null
                ? void 0
                : n.flow_type;
          return typeof o == "string" && o.toUpperCase() === t;
        })
      );
    }
    function C(e) {
      var t;
      return (
        ((t = A(e)) == null
          ? void 0
          : t[o("WAWebBrazilPaymentStateKeys").BUBBLE_VIEW_LOGGED_KEY]) === !0
      );
    }
    function b(e) {
      var t,
        n = A(e);
      if (n == null) return e;
      var r = e.buttons,
        a = r[0],
        i = babelHelpers.arrayLikeToArray(r).slice(1);
      return babelHelpers.extends({}, e, {
        buttons: [
          babelHelpers.extends({}, a, {
            buttonParamsJson: JSON.stringify(
              babelHelpers.extends(
                {},
                n,
                ((t = {}),
                (t[o("WAWebBrazilPaymentStateKeys").BUBBLE_VIEW_LOGGED_KEY] =
                  !0),
                t),
              ),
            ),
          }),
        ].concat(i),
      });
    }
    function v(t) {
      var n;
      return O((n = A(t)) == null ? void 0 : n[e]);
    }
    function S(e) {
      var t,
        n,
        r,
        a = F(
          (t = A(e)) == null
            ? void 0
            : t[o("WAWebBrazilPaymentStateKeys").BRAZIL_PAYMENT_STATE_KEY],
        );
      if (a == null)
        return o("WAWebPaymentDetailsModels").EMPTY_BRAZIL_PAYMENT_STATE;
      var i = o("WAWebBrazilPaidAmount").readPaidAmount(a.paid_amount);
      return babelHelpers.extends(
        {
          status:
            (n = o("WAWebPaymentDetailsModels").PaymentDetailsStatus.cast(
              O(a.status),
            )) != null
              ? n
              : null,
          actor:
            (r = o("WAWebPaymentDetailsModels").PaymentDetailsActor.cast(
              O(a.actor),
            )) != null
              ? r
              : null,
          statusUpdatedAtMs: B(a.updated_at),
          receiptMsgId: O(a.receipt_message_id),
          receiptAddedAtMs: B(a.receipt_added_at),
          bankName: O(a.bank_name),
          transactionE2eId: O(a.transaction_e2e_id),
        },
        i != null ? { paidAmount: i } : {},
      );
    }
    function R(e, t) {
      var n;
      return (n = e.status) != null
        ? n
        : o("WAWebPaymentDetailsStatusPolicy").getDefaultPaymentStatus(t);
    }
    function L(e, t) {
      var n,
        r,
        a,
        i,
        l = A(e);
      if (l == null) return e;
      var s = e.buttons,
        u = s[0],
        c = babelHelpers.arrayLikeToArray(s).slice(1);
      return babelHelpers.extends({}, e, {
        buttons: [
          babelHelpers.extends({}, u, {
            buttonParamsJson: JSON.stringify(
              babelHelpers.extends(
                {},
                l,
                ((i = {}),
                (i[o("WAWebBrazilPaymentStateKeys").BRAZIL_PAYMENT_STATE_KEY] =
                  babelHelpers.extends(
                    {
                      status: (n = t.status) != null ? n : null,
                      actor: (r = t.actor) != null ? r : null,
                      updated_at: t.statusUpdatedAtMs,
                      receipt_message_id:
                        (a = t.receiptMsgId) != null ? a : null,
                      receipt_added_at: t.receiptAddedAtMs,
                    },
                    N(t),
                    o("WAWebBrazilPaidAmount").getPaidAmountParams(
                      t.paidAmount,
                    ),
                  )),
                i),
              ),
            ),
          }),
        ].concat(c),
      });
    }
    function E(e, t, n, r, a) {
      if (o("WAWebPaymentDetailsStatusPolicy").isBankConfirmedFlow(a))
        return o("WAWebBrazilPaymentAppSwitchStatus").applyAppSwitchStatus(
          e,
          t,
          n,
          r,
        );
      var i = e.status,
        l =
          i != null &&
          o("WAWebPaymentDetailsStatusPolicy").isTerminalPaymentStatus(i);
      return l || r < e.statusUpdatedAtMs
        ? e
        : babelHelpers.extends({}, e, {
            status: t,
            actor: n,
            statusUpdatedAtMs: r,
          });
    }
    function k(e, t, n) {
      return n < e.receiptAddedAtMs
        ? e
        : babelHelpers.extends({}, e, { receiptMsgId: t, receiptAddedAtMs: n });
    }
    function I(e, t) {
      return t < e.receiptAddedAtMs
        ? e
        : babelHelpers.extends({}, e, {
            receiptMsgId: null,
            receiptAddedAtMs: t,
          });
    }
    function T(e, t) {
      return (
        e.status === t.status &&
        e.actor === t.actor &&
        e.statusUpdatedAtMs === t.statusUpdatedAtMs &&
        e.receiptMsgId === t.receiptMsgId &&
        e.receiptAddedAtMs === t.receiptAddedAtMs &&
        e.bankName === t.bankName &&
        e.transactionE2eId === t.transactionE2eId &&
        o("WAWebBrazilPaidAmount").isSamePaidAmount(e.paidAmount, t.paidAmount)
      );
    }
    function D(e) {
      var t,
        n = (t = w(e)) == null ? void 0 : t.name;
      return typeof n == "string" &&
        o("WAWebBrazilPaymentStateKeys").PAYMENT_REQUEST_BUTTON_NAMES.has(n)
        ? n
        : null;
    }
    function x(e) {
      var t,
        n = D(e);
      if (n == null) return null;
      var r = O((t = w(e)) == null ? void 0 : t.buttonParamsJson);
      return n ===
        o("WAWebBrazilPaymentStateKeys").PIX_CODE_REQUEST_BUTTON_NAME &&
        !(
          r != null &&
          r.includes(
            o("WAWebBizOrderDetailsParams").PaymentSettingType.PIX_STATIC_CODE,
          )
        )
        ? null
        : r;
    }
    function $(e) {
      var t = A(e),
        n = t == null ? void 0 : t.payment_settings;
      return (
        D(e) ===
          o("WAWebBrazilPaymentStateKeys").PIX_CODE_REQUEST_BUTTON_NAME &&
        !M(t) &&
        Array.isArray(n) &&
        n.some(function (e) {
          var t;
          return (
            ((t = F(e)) == null ? void 0 : t.type) ===
            o("WAWebBizOrderDetailsParams").PaymentSettingType.PIX_STATIC_CODE
          );
        })
      );
    }
    function P(e) {
      return D(e) === o("WAWebBrazilPaymentStateKeys").PAYMENT_INFO_BUTTON_NAME;
    }
    function N(e) {
      var t = {};
      return (
        e.bankName != null && (t.bank_name = e.bankName),
        e.transactionE2eId != null &&
          (t.transaction_e2e_id = e.transactionE2eId),
        t
      );
    }
    function M(e) {
      var t,
        n = (t = F(e == null ? void 0 : e.order)) == null ? void 0 : t.items;
      return Array.isArray(n) && n.length > 0;
    }
    function w(e) {
      var t,
        n = (t = F(e)) == null ? void 0 : t.buttons;
      return Array.isArray(n) ? F(n[0]) : null;
    }
    function A(e) {
      var t = x(e);
      if (t == null) return null;
      try {
        return F(JSON.parse(t));
      } catch (e) {
        return null;
      }
    }
    function F(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    function O(e) {
      return typeof e == "string" && e !== "" ? e : null;
    }
    function B(e) {
      return typeof e == "number" && e > 0 ? e : 0;
    }
    ((l.isReceiptAndStateStamped = c),
      (l.isAppSwitchReceiptAndStateStamped = d),
      (l.isPixNativeReceiptAndStateStamped = m),
      (l.getPaymentDetailsFlow = p),
      (l.hasBubbleAddReceipt = _),
      (l.getReceiptAndStateBubbleVersion = f),
      (l.isAppSwitchPaymentRequest = g),
      (l.isPixNativePaymentRequest = h),
      (l.isBubbleViewLogged = C),
      (l.withBubbleViewLogged = b),
      (l.getPaymentNote = v),
      (l.getBrazilPaymentState = S),
      (l.getPaymentDetailsStatus = R),
      (l.withBrazilPaymentState = L),
      (l.applyStatusUpdate = E),
      (l.applyReceiptUpdate = k),
      (l.applyReceiptRemoval = I),
      (l.isSameBrazilPaymentState = T),
      (l.getPaymentRequestButtonName = D),
      (l.getPaymentRequestParamsJson = x),
      (l.isPixCodeRequestPayload = $));
  },
  98,
);
