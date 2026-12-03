__d(
  "WAWebContactsAndGroupsContactRowActions",
  [
    "fbt",
    "WALogger",
    "WAWebContactCollection",
    "WAWebContactsAndGroupsContactActions",
    "WAWebContactsAndGroupsMessageAction",
    "WAWebContactsAndGroupsRowLogging",
    "WAWebContactsAndGroupsStatusActions",
    "WAWebShouldShowCallButtons",
    "WDSIconIcCall.react",
    "WDSIconWdsIcChat.react",
    "WDSIconWdsIcStatus.react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e;
    function u(e, t, n, a) {
      var i = e.contactId,
        l = {
          Icon: r("WDSIconWdsIcChat.react"),
          buttonTestid: "contacts-and-groups-contact-message-button",
          disabled: !1,
          label: p(),
          menuTestid: "contacts-and-groups-contact-message-item",
          onPress: function () {
            var e = d(i, "message");
            e != null &&
              (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
                a,
                "message",
              ),
              o(
                "WAWebContactsAndGroupsMessageAction",
              ).openContactsAndGroupsMessage(e));
          },
        };
      if (!t || !o("WAWebShouldShowCallButtons").canCallContactFor(e))
        return [l];
      var s = {
        Icon: r("WDSIconIcCall.react"),
        buttonTestid: "contacts-and-groups-contact-voice-call",
        disabled: n,
        label: m(),
        menuTestid: "contacts-and-groups-contact-voice-call-item",
        onPress: function () {
          var e = d(i, "voice call");
          e != null &&
            (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
              a,
              "voice_call",
            ),
            o(
              "WAWebContactsAndGroupsContactActions",
            ).startVoiceCallFromContactsAndGroups(e));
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
    function d(t, n) {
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
    function m() {
      return s._(/*BTDS*/ "");
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    ((l.getContactRowActionsFor = u), (l.getContactViewStatusAction = c));
  },
  226,
);
