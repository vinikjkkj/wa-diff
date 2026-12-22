__d(
  "WAWebContactsAndGroupsContactRowActions",
  [
    "fbt",
    "WALogger",
    "WAWebCallButtonStrings",
    "WAWebContactCollection",
    "WAWebContactsAndGroupsAddToGroupText",
    "WAWebContactsAndGroupsContactActions",
    "WAWebContactsAndGroupsLogging",
    "WAWebContactsAndGroupsMessageAction",
    "WAWebContactsAndGroupsOpenContactChat",
    "WAWebContactsAndGroupsRowLogging",
    "WAWebContactsAndGroupsStatusActions",
    "WAWebUserUtils",
    "WDSIconIcCall.react",
    "WDSIconIcEdit.react",
    "WDSIconIcGroupAdd.react",
    "WDSIconIcPersonAdd.react",
    "WDSIconIcVideocam.react",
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
        label: C(),
        menuTestid: "contacts-and-groups-contact-message-item",
        onPress: function (n) {
          var t = h(e, "message");
          t != null &&
            (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
              i,
              "message",
              n,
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
          disabled: a || !n.canCall,
          isUnavailable: !n.canCall,
          label: y(),
          menuTestid: "contacts-and-groups-contact-voice-call-item",
          onPress: function (n) {
            var t = h(e, "voice call");
            t != null &&
              (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
                i,
                "voice_call",
                n,
              ),
              o(
                "WAWebContactsAndGroupsContactActions",
              ).startVoiceCallFromContactsAndGroups(t));
          },
        },
        u = {
          Icon: r("WDSIconIcVideocam.react"),
          buttonTestid: "contacts-and-groups-contact-video-call",
          disabled: a || !n.canVideoCall,
          isUnavailable: !n.canVideoCall,
          label: o("WAWebCallButtonStrings").getVideoCallLabel(),
          menuTestid: "contacts-and-groups-contact-video-call-item",
          onPress: function (n) {
            var t = h(e, "video call");
            t != null &&
              (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
                i,
                "video_call",
                n,
              ),
              o(
                "WAWebContactsAndGroupsContactActions",
              ).startVideoCallFromContactsAndGroups(t));
          },
        };
      return [l, s, u];
    }
    function c(e, t, n) {
      return {
        Icon: r("WDSIconIcGroupAdd.react"),
        buttonTestid: "contacts-and-groups-contact-add-to-group-button",
        disabled: !1,
        label: o("WAWebContactsAndGroupsAddToGroupText").getAddToGroupText(),
        menuTestid: "contacts-and-groups-contact-add-to-group",
        onPress: function (a) {
          (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
            n,
            "add_to_group",
            a,
          ),
            t(e));
        },
      };
    }
    function d(e, t, n, a) {
      return o("WAWebUserUtils").isMeAccount(e)
        ? null
        : {
            Icon: r(t ? "WDSIconIcEdit.react" : "WDSIconIcPersonAdd.react"),
            buttonTestid: "contacts-and-groups-contact-edit-button",
            disabled: !1,
            label: t ? b() : v(),
            menuTestid: "contacts-and-groups-contact-edit-item",
            onPress: function (i) {
              var r = h(e, "edit contact");
              r != null &&
                (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
                  a,
                  t ? "edit_contact" : "save_contact",
                  i,
                ),
                n(r));
            },
          };
    }
    var m = 4;
    function p(e, t) {
      var n = t.filter(function (e) {
        return e.isUnavailable !== !0;
      });
      return (e != null ? [e].concat(n) : n).slice(0, m);
    }
    function _(e, t, n, r) {
      return t ? null : d(e, !1, n, r);
    }
    function f(e, t, n) {
      return {
        Icon: r("WDSIconWdsIcStatus.react"),
        buttonTestid: "contacts-and-groups-contact-view-status",
        disabled: !1,
        label: s._(/*BTDS*/ ""),
        menuTestid: "contacts-and-groups-contact-view-status-item",
        onPress: function (a) {
          (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
            n,
            "view_status",
            a,
          ),
            o(
              "WAWebContactsAndGroupsStatusActions",
            ).viewContactsAndGroupsStatus(e, t));
        },
      };
    }
    function g(e) {
      return [
        {
          Icon: r("WDSIconWdsIcChat.react"),
          buttonTestid: "contacts-and-groups-contact-message-button",
          disabled: !1,
          label: C(),
          menuTestid: "contacts-and-groups-contact-message-item",
          onPress: function (n) {
            (o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
              e,
              "message",
              n,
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
    function h(t, n) {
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
    function y() {
      return s._(/*BTDS*/ "");
    }
    function C() {
      return s._(/*BTDS*/ "");
    }
    function b() {
      return s._(/*BTDS*/ "");
    }
    function v() {
      return s._(/*BTDS*/ "");
    }
    ((l.getContactRowActionsFor = u),
      (l.getContactAddToGroupAction = c),
      (l.getContactEditAction = d),
      (l.getContactQuickActions = p),
      (l.getContactSaveAction = _),
      (l.getContactViewStatusAction = f),
      (l.getMeRowActions = g));
  },
  226,
);
