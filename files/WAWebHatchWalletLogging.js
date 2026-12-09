__d(
  "WAWebHatchWalletLogging",
  ["WAWebHatchLogging", "WAWebWamEnumHatchActionType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        cancel_confirm_tap: (e = o("WAWebWamEnumHatchActionType"))
          .HATCH_ACTION_TYPE.PREAPPROVED_PURCHASE_CANCEL_CONFIRM_TAP,
        cancel_tap: e.HATCH_ACTION_TYPE.PREAPPROVED_PURCHASE_CANCEL_TAP,
        detail_impression:
          e.HATCH_ACTION_TYPE.PREAPPROVED_PURCHASE_DETAIL_IMPRESSION,
        instructions_impression:
          e.HATCH_ACTION_TYPE.PREAPPROVED_PURCHASE_INSTRUCTIONS_IMPRESSION,
      },
      u = "purchase_preapproval:";
    function c(e, t) {
      o("WAWebHatchLogging").logHatchWalletJourney(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.WALLET_IMPRESSION,
        {
          fields: {
            list_state: e,
            rows_shown: t ? "preapproved_purchases" : "",
          },
        },
      );
    }
    function d(e) {
      o("WAWebHatchLogging").logHatchWalletJourney(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .PREAPPROVED_PURCHASES_IMPRESSION,
        { fields: { list_state: e } },
      );
    }
    function m(e, t) {
      o("WAWebHatchLogging").logHatchWalletJourney(s[e], {
        approvalId: _(t),
        fields: {},
      });
    }
    function p(e, t) {
      o("WAWebHatchLogging").logHatchWalletJourney(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .PREAPPROVED_PURCHASE_CANCEL_RESULT,
        { approvalId: _(e), fields: { cancel_result: t } },
      );
    }
    function _(e) {
      if (!e.startsWith(u)) return null;
      var t = e.slice(u.length);
      return t === "" ? null : t;
    }
    ((l.logHatchWalletImpression = c),
      (l.logHatchPreapprovedPurchasesImpression = d),
      (l.logHatchPreapprovedPurchase = m),
      (l.logHatchPreapprovedPurchaseCancelResult = p));
  },
  98,
);
