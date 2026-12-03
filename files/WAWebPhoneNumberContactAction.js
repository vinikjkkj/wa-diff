__d(
  "WAWebPhoneNumberContactAction",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WAWebComposeBoxActions",
    "WAWebContactCollection",
    "WAWebCopyToClipboard",
    "WAWebLazyLoadedRetriable",
    "WAWebModalManager",
    "WAWebOpenChatFlow.react",
    "WAWebPsPhoneNumberHyperlinkWamEvent",
    "WAWebUserUtils",
    "WAWebWamEnumPhoneNumHyperlinkActionType",
    "WDSIconIcContentCopy.react",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await Promise.all([
            r("JSResourceForInteraction")("WAWebContactEditUtils")
              .__setRef("WAWebPhoneNumberContactAction")
              .load(),
            r("JSResourceForInteraction")("WAWebContactLogging")
              .__setRef("WAWebPhoneNumberContactAction")
              .load(),
            r("JSResourceForInteraction")("WAWebContactUtils")
              .__setRef("WAWebPhoneNumberContactAction")
              .load(),
          ]),
          t = e[0],
          n = e[1],
          o = e[2];
        return { editUtils: t, logging: n, contactUtils: o };
      }, "AddContactPhoneNumberHyperlink");
    function m(e, t, n) {
      (o("WAWebModalManager").ModalManager.open(
        c.jsx(o("WAWebOpenChatFlow.react").OpenChatFlow, {
          target: { wid: t },
          onSuccess: function (t) {
            var e = t.chat;
            h(e, n);
          },
          msgText: null,
          startChatContextEntryPoint: "HYPERLINK",
        }),
        { transition: "modal-flow" },
      ),
        new (o(
          "WAWebPsPhoneNumberHyperlinkWamEvent",
        ).PsPhoneNumberHyperlinkWamEvent)({
          phoneNumHyperlinkAction: o("WAWebWamEnumPhoneNumHyperlinkActionType")
            .PHONE_NUM_HYPERLINK_ACTION_TYPE.CLICK_MESSAGE_ON_WHATSAPP,
          isPhoneNumHyperlinkOwner: o("WAWebUserUtils").isMeAccount(t),
          phoneNumberStatusOnWa: !0,
        }).commit());
    }
    function p(e, t, n) {
      (o("WAWebCopyToClipboard").copyTextToClipboard(e),
        o("WDSToastImperativeHost").showWDSToast({
          testid: "toast-body",
          align: "start",
          type: "default",
          Icon: r("WDSIconIcContentCopy.react"),
          message: s._(/*BTDS*/ ""),
        }),
        new (o(
          "WAWebPsPhoneNumberHyperlinkWamEvent",
        ).PsPhoneNumberHyperlinkWamEvent)({
          phoneNumHyperlinkAction: o("WAWebWamEnumPhoneNumHyperlinkActionType")
            .PHONE_NUM_HYPERLINK_ACTION_TYPE.CLICK_COPY_PHONE_NUMBER,
          isPhoneNumHyperlinkOwner: n,
          phoneNumberStatusOnWa: !!t,
        }).commit());
    }
    function _(t, n) {
      (d()
        .then(function (e) {
          var n = e.contactUtils,
            r = e.editUtils,
            a = e.logging;
          r.openContactEditDrawer(
            n.getContactDataFromContactModel(
              o("WAWebContactCollection").ContactCollection.gadd(t),
            ),
            a.ContactSourceType.PhoneNumberHyperlink,
          );
        })
        .catch(function (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[add-contact] module load failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("add-contact-phone-number-hyperlink-load-failure");
        }),
        new (o(
          "WAWebPsPhoneNumberHyperlinkWamEvent",
        ).PsPhoneNumberHyperlinkWamEvent)({
          phoneNumHyperlinkAction: o("WAWebWamEnumPhoneNumHyperlinkActionType")
            .PHONE_NUM_HYPERLINK_ACTION_TYPE.CLICK_ADD_TO_CONTACTS,
          isPhoneNumHyperlinkOwner: n,
          phoneNumberStatusOnWa: !0,
        }).commit());
    }
    function f(e, t) {
      new (o(
        "WAWebPsPhoneNumberHyperlinkWamEvent",
      ).PsPhoneNumberHyperlinkWamEvent)({
        phoneNumHyperlinkAction: o("WAWebWamEnumPhoneNumHyperlinkActionType")
          .PHONE_NUM_HYPERLINK_ACTION_TYPE.CLICK_PHONE_NUM_HYPERLINK,
        isPhoneNumHyperlinkOwner: t,
        phoneNumberStatusOnWa: !!e,
      }).commit();
    }
    function g(e, t) {
      new (o(
        "WAWebPsPhoneNumberHyperlinkWamEvent",
      ).PsPhoneNumberHyperlinkWamEvent)({
        phoneNumHyperlinkAction: o("WAWebWamEnumPhoneNumHyperlinkActionType")
          .PHONE_NUM_HYPERLINK_ACTION_TYPE.CLOSE_DIALOG_BOX,
        isPhoneNumHyperlinkOwner: t,
        phoneNumberStatusOnWa: !!e,
      }).commit();
    }
    function h(e, t) {
      e &&
        o(
          "WAWebComposeBoxActions",
        ).ComposeBoxActions.addMsgSendingLogAttributes(e, {
          handleOnce: function () {
            new (o(
              "WAWebPsPhoneNumberHyperlinkWamEvent",
            ).PsPhoneNumberHyperlinkWamEvent)({
              phoneNumHyperlinkAction: o(
                "WAWebWamEnumPhoneNumHyperlinkActionType",
              ).PHONE_NUM_HYPERLINK_ACTION_TYPE.MESSAGE_SENT,
              isPhoneNumHyperlinkOwner: t,
              phoneNumberStatusOnWa: !0,
            }).commit();
          },
        });
    }
    ((l.handleOpenChat = m),
      (l.handleCopyPhoneNumber = p),
      (l.handleAddToContacts = _),
      (l.logClickOnPhoneNumber = f),
      (l.logCloseDialog = g));
  },
  226,
);
