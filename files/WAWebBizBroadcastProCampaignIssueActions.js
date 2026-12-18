__d(
  "WAWebBizBroadcastProCampaignIssueActions",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      return e === "CUSTOMER_LIST_REMOVED" ||
        e === "INTERNAL_ERROR" ||
        e === "TEMPLATE_REJECTED"
        ? t.canCreateBroadcast
          ? "create_broadcast"
          : null
        : e === "LIMITED_AUDIENCE_SIZE"
          ? l(t)
          : e === "NO_PAYMENT_SETUP"
            ? t.canOpenBilling
              ? "add_payment_method"
              : null
            : e === "PAYMENT_EXPIRED"
              ? t.canOpenBilling
                ? "update_payment_method"
                : null
              : e === "PHONE_NUMBER_MESSAGING_LIMIT_REACHED" &&
                  t.canViewMessageLimits
                ? "view_message_limits"
                : null;
    }
    function l(e) {
      if (e.canAddRecipients) {
        if (e.isLinkedAudiencePending === !0) return null;
        if (e.isLinkedAudienceReady) return "add_recipients";
      }
      return e.canCreateBroadcast ? "create_broadcast" : null;
    }
    i.getProCampaignIssueAction = e;
  },
  66,
);
