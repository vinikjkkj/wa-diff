__d(
  "MonthlyInvoicingBillingInfoUtils",
  [
    "fbt",
    "AdsCurrencyFormatter",
    "AppConstants.brands",
    "Currency",
    "GeoTextInput.react",
    "UMIUSDFxRates.experimental",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = {
        PO_NUMBER_MAX_LENGTH: 150,
        canAttachAdAccount: function (t) {
          return (
            t.fundingSourceType ===
              r("AppConstants.brands").FUNDING_TYPE.EXTENDED_CREDIT &&
            (t.supportedProducts || []).includes("Facebook") &&
            parseFloat(String(t.maxBalance)) > 0
          );
        },
        canAttachWaba: function (t) {
          return (
            t.fundingSourceType ===
              r("AppConstants.brands").FUNDING_TYPE.EXTENDED_CREDIT &&
            (t.supportedProducts || []).includes("WhatsApp")
          );
        },
        convertMaxBalanceToSelectedCurrency: function (t, n) {
          var e,
            a = ((e = n.supportedCurrencies) != null ? e : []).includes(t)
              ? t
              : n.currency,
            i = parseFloat(n.maxBalance) * o("Currency").getOffset(a),
            l = parseFloat(
              String(r("UMIUSDFxRates.experimental").currencyToFxRate.get(a)),
            );
          return (
            (isNaN(l) || a === n.currency) && (l = 1),
            {
              currency: a,
              formattedAmount: isNaN(i)
                ? null
                : o("AdsCurrencyFormatter").formatCurrencyFullFormat(
                    a,
                    i * l,
                    !0,
                    !0,
                  ),
            }
          );
        },
        isNonMonthlyInvoicingCredential: function (t) {
          return (
            t.fundingSourceType !==
              r("AppConstants.brands").FUNDING_TYPE
                .EXTENDED_CREDIT_APPLICATION &&
            t.fundingSourceType !==
              r("AppConstants.brands").FUNDING_TYPE.EXTENDED_CREDIT
          );
        },
        isValidCustomerPONumber: function (t) {
          return (t != null ? t : "").length <= c.PO_NUMBER_MAX_LENGTH;
        },
      };
    function d(e) {
      var t = e.customerPONumber,
        n = e.isDisabled,
        o = e.onCustomerPONumberChange,
        a = s._(/*BTDS*/ "", [
          s._param("character limit", c.PO_NUMBER_MAX_LENGTH),
        ]);
      return u.jsx(r("GeoTextInput.react"), {
        "data-testid": void 0,
        errorMessage: c.isValidCustomerPONumber(t) ? null : a,
        isDisabled: n === !0,
        label: s._(/*BTDS*/ ""),
        onChange: o,
        placeholder: s._(/*BTDS*/ ""),
        tooltip: s._(/*BTDS*/ ""),
        value: t,
      });
    }
    ((d.displayName = d.name + " [from " + i.id + "]"),
      (l.MonthlyInvoicingBillingInfoUtils = c),
      (l.CustomerPONumberInputBox = d));
  },
  226,
);
