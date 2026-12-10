__d(
  "WAWebSystemMessagePluginFormatMsgTextRegistry",
  [
    "WAWebBrazilPaymentReceiptAddedFormatMsgText",
    "WAWebFormatCallLog",
    "WAWebFormatScheduledMessageDeleted",
    "WAWebGroupDefaultReactionsFormatSystemMessageText",
    "WAWebGroupMembershipFormFormatSystemMessageText",
    "WAWebGroupsGp2AddFormatSystemMessageText",
    "WAWebMemberShareGroupHistoryModeFormatSystemMessageText",
    "WAWebMetaAiThreadCreatedFormatText",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = [
        {
          type: "call_log",
          subtype: "miss",
          formatMsgText: (e = r("WAWebFormatCallLog")),
        },
        { type: "call_log", subtype: "miss_group", formatMsgText: e },
        { type: "call_log", subtype: "miss_group_video", formatMsgText: e },
        { type: "call_log", subtype: "miss_video", formatMsgText: e },
        { type: "call_log", subtype: void 0, formatMsgText: e },
        {
          type: "gp2",
          subtype: "add",
          formatMsgText: r("WAWebGroupsGp2AddFormatSystemMessageText"),
        },
        {
          type: "gp2",
          subtype: "group_default_reactions",
          formatMsgText: r("WAWebGroupDefaultReactionsFormatSystemMessageText"),
        },
        {
          type: "gp2",
          subtype: "member_share_group_history_mode",
          formatMsgText: r(
            "WAWebMemberShareGroupHistoryModeFormatSystemMessageText",
          ),
        },
        {
          type: "gp2",
          subtype: "membership_form",
          formatMsgText: r("WAWebGroupMembershipFormFormatSystemMessageText"),
        },
        {
          type: "notification",
          subtype: "br_payment_receipt_added",
          formatMsgText: r("WAWebBrazilPaymentReceiptAddedFormatMsgText"),
        },
        {
          type: "notification",
          subtype: "scheduled_message_deleted",
          formatMsgText: r("WAWebFormatScheduledMessageDeleted"),
        },
        {
          type: "notification_template",
          subtype: "meta_ai_thread_created",
          formatMsgText: r("WAWebMetaAiThreadCreatedFormatText"),
        },
      ];
    l.default = s;
  },
  98,
);
