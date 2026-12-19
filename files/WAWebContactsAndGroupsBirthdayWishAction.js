__d(
  "WAWebContactsAndGroupsBirthdayWishAction",
  [
    "fbt",
    "WALogger",
    "WAWebChatGroupUtils",
    "WAWebContactsAndGroupsGroupTitle",
    "WAWebContactsAndGroupsInlineChat",
    "WAWebContactsAndGroupsNavigationAction",
    "WAWebFbtCommon",
    "WAWebSendMsgResultAction",
    "WAWebSendTextMsgChatAction",
    "WDSToastImperativeHost",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = 0;
    async function c(e, t) {
      var n = t.trim();
      return Promise.all(
        e.map(async function (e) {
          return { chat: e, errorCode: await d(e, n) };
        }),
      );
    }
    async function d(t, n) {
      if (!o("WAWebChatGroupUtils").canSendToGroup(t)) return u;
      try {
        var a,
          i = await o("WAWebSendTextMsgChatAction").sendTextMsgToChat(t, n);
        return (i == null ? void 0 : i.messageSendResult) ===
          o("WAWebSendMsgResultAction").SendMsgResult.OK
          ? null
          : (a = i == null ? void 0 : i.ackErrorCode) != null
            ? a
            : u;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "sendBirthdayWishes: sending failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          u
        );
      }
    }
    function m(e, t) {
      var n = e[0],
        r = e[1];
      if (n != null) {
        var a = o(
          "WAWebContactsAndGroupsGroupTitle",
        ).getContactsAndGroupsGroupTitle(n);
        if (e.length === 1) {
          o("WDSToastImperativeHost").showWDSToast({
            action: {
              label: s._(/*BTDS*/ ""),
              onPress: function () {
                (t(),
                  o(
                    "WAWebContactsAndGroupsInlineChat",
                  ).opensChatsInContactsAndGroups()
                    ? o(
                        "WAWebContactsAndGroupsNavigationAction",
                      ).openGroupChatInContactsAndGroups(
                        n,
                        "birthday_toast",
                        "latest",
                      )
                    : o(
                        "WAWebContactsAndGroupsNavigationAction",
                      ).openChatFromContactsAndGroups(n));
              },
              testid: "contacts-and-groups-birthday-wishes-open-chat",
            },
            message: s._(/*BTDS*/ "", [s._param("groupName", a)]),
            testid: "contacts-and-groups-birthday-wishes-sent-toast",
          });
          return;
        }
        o("WDSToastImperativeHost").showWDSToast({
          message:
            r != null && e.length === 2
              ? s._(/*BTDS*/ "", [
                  s._param("firstGroupName", a),
                  s._param(
                    "secondGroupName",
                    o(
                      "WAWebContactsAndGroupsGroupTitle",
                    ).getContactsAndGroupsGroupTitle(r),
                  ),
                ])
              : s._(/*BTDS*/ "", [s._plural(e.length, "groupCount")]),
          testid: "contacts-and-groups-birthday-wishes-sent-toast",
        });
      }
    }
    function p(e, t) {
      var n = e[0];
      n != null &&
        o("WDSToastImperativeHost").showWDSToast({
          action:
            t == null
              ? void 0
              : {
                  label: r("WAWebFbtCommon")("Try again"),
                  onPress: t,
                  testid: "contacts-and-groups-birthday-wishes-try-again",
                },
          message:
            e.length === 1
              ? s._(/*BTDS*/ "", [
                  s._param(
                    "groupName",
                    o(
                      "WAWebContactsAndGroupsGroupTitle",
                    ).getContactsAndGroupsGroupTitle(n),
                  ),
                ])
              : s._(/*BTDS*/ "", [s._plural(e.length, "groupCount")]),
          testid: "contacts-and-groups-birthday-wishes-not-sent-toast",
          type: "error",
        });
    }
    ((l.sendBirthdayWishes = c),
      (l.showBirthdayWishesSentToast = m),
      (l.showBirthdayWishesNotSentToast = p));
  },
  226,
);
