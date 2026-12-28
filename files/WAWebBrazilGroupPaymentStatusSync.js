__d(
  "WAWebBrazilGroupPaymentStatusSync",
  [
    "WALogger",
    "WAWebBrazilGroupPaymentOrphanKey",
    "WAWebBrazilGroupPaymentRequest",
    "WAWebBrazilPaidAmount",
    "WAWebBrazilPaymentAppSwitchStatus",
    "WAWebBrazilPaymentStateDb",
    "WAWebPaymentDetailsModels",
    "WAWebPaymentStatusUtils",
    "WAWebSchemaOrphanPaymentNotification",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1e3,
      u = { bankName: null, transactionE2eId: null };
    async function c(t) {
      var n = t.id,
        r = t.interactivePayload,
        a = o("WAWebBrazilGroupPaymentOrphanKey").getGroupPaymentOrphanKey(n);
      if (
        !(
          a == null ||
          !o("WAWebBrazilGroupPaymentRequest").isGroupBankAppPaymentRequest(
            n,
            r,
          ) ||
          o("WAWebBrazilGroupPaymentRequest").hasBankReportedStatus(r) ||
          !o("WAWebBrazilGroupPaymentRequest").isGroupPaymentStatusAvailable()
        )
      ) {
        var i = await o("WAWebSchemaOrphanPaymentNotification")
            .getTable()
            .bulkGet([a]),
          l = i[0],
          c = l != null ? m(l.status) : null;
        if (!(l == null || c == null)) {
          var p = await o(
            "WAWebBrazilPaymentStateDb",
          ).updateStoredBrazilPaymentState(n, function (e) {
            return d(
              o("WAWebBrazilPaymentAppSwitchStatus").applySystemStatus(
                e,
                c,
                l.ts * s,
                u,
              ),
              l,
            );
          });
          if (p == null) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[br-group-payment] could not store the bank status",
                  ])),
              )
              .sendLogs("br-group-payment-status-write-failed");
            return;
          }
          (p.updatedPayload != null &&
            t.set({ interactivePayload: p.updatedPayload }),
            await o("WAWebSchemaOrphanPaymentNotification")
              .getTable()
              .bulkRemove([a]));
        }
      }
    }
    function d(e, t) {
      var n = o("WAWebBrazilPaidAmount").readPaidAmount(t);
      return e.status ===
        o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PAYMENT_SENT &&
        n != null
        ? babelHelpers.extends({}, e, { paidAmount: n })
        : e;
    }
    function m(e) {
      return e ===
        o("WAWebPaymentStatusUtils").NotificationTransactionStatus
          .SEND_PAY_SUCCESS
        ? o("WAWebPaymentDetailsModels").PaymentDetailsStatus.PAYMENT_SENT
        : e ===
            o("WAWebPaymentStatusUtils").NotificationTransactionStatus
              .SEND_PAY_FAILURE
          ? o("WAWebPaymentDetailsModels").PaymentDetailsStatus.FAILED
          : null;
    }
    l.syncGroupPaymentStatus = c;
  },
  98,
);
