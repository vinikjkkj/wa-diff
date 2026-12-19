__d(
  "WAWebSuggestedAudienceCards",
  [
    "WAWebAudienceExpressionTypes",
    "WAWebAudienceResolutionBridge",
    "WAWebBizBroadcastLastBroadcastSuggestedAudienceCards",
    "WAWebBizBroadcastStatusSuggestedAudienceCards",
    "WAWebBizBroadcastsAudienceStrings",
    "WDSIconIcContacts.react",
    "WDSIconIcLabel.react",
    "WDSIconWdsIcChat.react",
    "WDSIconWdsIcUnsupportedMessage.react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [
        {
          description: (e = o("WAWebBizBroadcastsAudienceStrings"))
            .getActiveChatsDescription,
          icon: r("WDSIconWdsIcChat.react"),
          id: "active_chats",
          resolveExpression: async function () {
            return {
              params: { days: 30 },
              predicateType: o("WAWebAudienceExpressionTypes")
                .PREDICATE_TYPE_CHATTED_RECENTLY,
              type: o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_PREDICATE,
            };
          },
          title: e.getActiveChatsTitle,
        },
        o("WAWebBizBroadcastLastBroadcastSuggestedAudienceCards")
          .REPLIED_TO_LAST_BROADCAST_CARD,
        {
          description: e.getInactiveChatsDescription,
          icon: r("WDSIconWdsIcUnsupportedMessage.react"),
          id: "inactive_chats",
          resolveExpression: async function () {
            return {
              params: { days: 30 },
              predicateType: o("WAWebAudienceExpressionTypes")
                .PREDICATE_TYPE_NOT_MESSAGED_RECENTLY,
              type: o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_PREDICATE,
            };
          },
          title: e.getInactiveChatsTitle,
        },
        o("WAWebBizBroadcastLastBroadcastSuggestedAudienceCards")
          .VIEWED_NO_ACTION_ON_LAST_BROADCAST_CARD,
        {
          description: e.getLargestListDescription,
          icon: r("WDSIconIcLabel.react"),
          id: "largest_list",
          resolveExpression: async function () {
            var e = await o(
              "WAWebAudienceResolutionBridge",
            ).findLargestLabelId();
            return {
              params: { labelIds: e != null ? [e] : [] },
              predicateType: o("WAWebAudienceExpressionTypes")
                .PREDICATE_TYPE_LABEL,
              type: o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_PREDICATE,
            };
          },
          title: e.getLargestListTitle,
        },
        {
          description: e.getAllContactsDescription,
          icon: r("WDSIconIcContacts.react"),
          id: "all_contacts",
          resolveExpression: async function () {
            return {
              params: {},
              predicateType: o("WAWebAudienceExpressionTypes")
                .PREDICATE_TYPE_ALL_CONTACTS,
              type: o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_PREDICATE,
            };
          },
          title: e.getAllContactsTitle,
        },
      ].concat(
        o("WAWebBizBroadcastStatusSuggestedAudienceCards")
          .STATUS_SUGGESTED_AUDIENCE_CARDS,
      ),
      u = [
        "active_chats",
        "replied_to_last_broadcast",
        "inactive_chats",
        "viewed_no_action_on_last_broadcast",
        "all_contacts",
        "largest_list",
        "status_viewed",
        "status_not_viewed",
      ];
    function c(e) {
      var t = e.isDisplayOrderEnabled;
      return t
        ? [].concat(s).sort(function (e, t) {
            return u.indexOf(e.id) - u.indexOf(t.id);
          })
        : s;
    }
    async function d(e, t) {
      return e.resolveExpression(t);
    }
    ((l.SUGGESTED_AUDIENCE_CARDS = s),
      (l.getSuggestedAudienceCards = c),
      (l.resolveCardExpression = d));
  },
  98,
);
