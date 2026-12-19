__d(
  "WAWebContactsAndGroupsContactRowActions",
  [
    "fbt",
    "WALogger",
    "WAWebContactCollection",
    "WAWebContactsAndGroupsContactActions",
    "WAWebContactsAndGroupsLogging",
    "WAWebContactsAndGroupsMessageAction",
    "WAWebContactsAndGroupsOpenContactChat",
    "WAWebContactsAndGroupsRowLogging",
    "WAWebContactsAndGroupsStatusActions",
    "WAWebUserUtils",
    "WDSIconIcCall.react",
    "WDSIconWdsIcChat.react",
    "WDSIconWdsIcStatus.react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e;
    function u(e, t, n, a, i) {
      var l = {
        Icon: r("WDSIconWdsIcChat.react"),
        buttonTestid: "contacts-and-groups-contact-message-button",
        disabled: !1,
        label: _(),
        menuTestid: "contacts-and-groups-contact-message-item",
        onPress: function (n) {
          var t = m(e, "message");
          t != null &&
            (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
              i,
              "message",
            ),
            o(
              "WAWebContactsAndGroupsMessageAction",
            ).openContactsAndGroupsMessage(
              t,
              o("WAWebContactsAndGroupsLogging").getPeopleChatEntryPoint(n),
            ));
        },
      };
      if (!t) return [l];
      var s = {
        Icon: r("WDSIconIcCall.react"),
        buttonTestid: "contacts-and-groups-contact-voice-call",
        disabled: a || !n,
        label: p(),
        menuTestid: "contacts-and-groups-contact-voice-call-item",
        onPress: function () {
          var t = m(e, "voice call");
          t != null &&
            (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
              i,
              "voice_call",
            ),
            o(
              "WAWebContactsAndGroupsContactActions",
            ).startVoiceCallFromContactsAndGroups(t));
        },
      };
      return [l, s];
    }
    function c(e, t, n) {
      return {
        Icon: r("WDSIconWdsIcStatus.react"),
        buttonTestid: "contacts-and-groups-contact-view-status",
        disabled: !1,
        label: s._(/*BTDS*/ ""),
        menuTestid: "contacts-and-groups-contact-view-status-item",
        onPress: function () {
          (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
            n,
            "view_status",
          ),
            o(
              "WAWebContactsAndGroupsStatusActions",
            ).viewContactsAndGroupsStatus(e, t));
        },
      };
    }
    function d(e) {
      return [
        {
          Icon: r("WDSIconWdsIcChat.react"),
          buttonTestid: "contacts-and-groups-contact-message-button",
          disabled: !1,
          label: _(),
          menuTestid: "contacts-and-groups-contact-message-item",
          onPress: function () {
            (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
              e,
              "message",
            ),
              o(
                "WAWebContactsAndGroupsOpenContactChat",
              ).openContactChatFromContactsAndGroupsPage(
                o("WAWebUserUtils").getMeUserOrThrow(),
                "me_row",
              ));
          },
        },
      ];
    }
    function m(t, n) {
      var r = o("WAWebContactCollection").ContactCollection.get(t);
      return (
        r == null &&
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[contacts-and-groups-contacts] ",
                " skipped, contact not in the collection",
              ])),
            n,
          ),
        r
      );
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _() {
      return s._(/*BTDS*/ "");
    }
    ((l.getContactRowActionsFor = u),
      (l.getContactViewStatusAction = c),
      (l.getMeRowActions = d));
  },
  226,
);
