__d(
  "WAWebCustomerManagerChatOpenUiAction",
  [
    "WAWebAppTracker",
    "WAWebLidMigrationUtils",
    "WAWebUiActionWamEvent",
    "WAWebWamEnumUiActionChatType",
    "WAWebWamEnumUiActionType",
    "WAWebWamMsgUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "customer_manager",
      s = null;
    function u() {
      s = new (o("WAWebUiActionWamEvent").UiActionWamEvent)({
        uiActionPreloaded: !0,
        uiActionPresentationSource: e,
        uiActionType: o("WAWebWamEnumUiActionType").UI_ACTION_TYPE.CHAT_OPEN,
      });
    }
    function c(e) {
      var t,
        n = s;
      n != null &&
        ((s = null),
        (n.uiActionChatType = o(
          "WAWebWamEnumUiActionChatType",
        ).UI_ACTION_CHAT_TYPE.INDIVIDUAL),
        (n.isLid = o("WAWebLidMigrationUtils").chatIsLid(e)),
        (n.botType = o("WAWebWamMsgUtils").getWamBotType({
          automatedType:
            (t = e.contact.businessProfile) == null ? void 0 : t.automatedType,
          chatId: e.id,
        })),
        n.markUiActionT(),
        o("WAWebAppTracker").attachWAMAppContext(n, n.uiActionT),
        n.commit());
    }
    function d() {
      var e;
      (e = s) == null || e.startUiActionT();
    }
    function m() {
      s = null;
    }
    ((l.beginCustomerManagerChatOpenUiAction = u),
      (l.commitCustomerManagerChatOpenUiAction = c),
      (l.restartCustomerManagerChatOpenUiActionTimer = d),
      (l.discardCustomerManagerChatOpenUiAction = m));
  },
  98,
);
