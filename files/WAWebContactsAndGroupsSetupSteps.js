__d(
  "WAWebContactsAndGroupsSetupSteps",
  [
    "fbt",
    "WALogger",
    "WAWebChatGroupUtils",
    "WAWebContactsAndGroupsMemberActions",
    "WAWebGetMaybeChatById",
    "WAWebGroupInviteUtils.react",
    "WAWebGroupMetadataGetters",
    "WAWebInfoFlowStep",
    "WAWebNameGroupToShare.react",
    "WDSIconIcEdit.react",
    "WDSIconIcLink.react",
    "WDSIconIcPersonAdd.react",
    "WDSIconIcPhotoCamera.react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e, u, c;
    function d(t, n, a) {
      var i = function (a) {
          var r = o("WAWebGetMaybeChatById").getMaybeChatById(t);
          if (r == null) {
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[contacts-and-groups-setup-steps] open group info skipped, chat left the collection",
                ])),
            );
            return;
          }
          n({ chat: r, contact: null, step: a });
        },
        l = function () {
          return i(o("WAWebInfoFlowStep").InfoFlowStep.GroupInfo);
        };
      return [
        {
          actions: [
            {
              Icon: r("WDSIconIcPhotoCamera.react"),
              key: "photo",
              label: s._(/*BTDS*/ ""),
              onPress: l,
            },
          ],
          key: "photo",
          title: s._(/*BTDS*/ ""),
          why: s._(/*BTDS*/ ""),
        },
        {
          actions: [
            {
              Icon: r("WDSIconIcEdit.react"),
              key: "description",
              label: s._(/*BTDS*/ ""),
              onPress: l,
            },
          ],
          key: "description",
          title: s._(/*BTDS*/ ""),
          why: s._(/*BTDS*/ ""),
        },
        {
          actions: [
            {
              Icon: r("WDSIconIcPersonAdd.react"),
              key: "add-members",
              label: s._(/*BTDS*/ ""),
              onPress: function () {
                var e = o("WAWebGetMaybeChatById").getMaybeChatById(t);
                if (e == null) {
                  o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[contacts-and-groups-setup-steps] add members skipped, chat left the collection",
                      ])),
                  );
                  return;
                }
                o(
                  "WAWebContactsAndGroupsMemberActions",
                ).addMembersFromContactsAndGroups(e);
              },
            },
            {
              Icon: r("WDSIconIcLink.react"),
              key: "invite-link",
              label: s._(/*BTDS*/ ""),
              onPress: function () {
                var e = o("WAWebGetMaybeChatById").getMaybeChatById(t);
                if (e == null) {
                  o("WALogger").WARN(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[contacts-and-groups-setup-steps] invite link skipped, chat left the collection",
                      ])),
                  );
                  return;
                }
                m(e, a, function () {
                  return i(o("WAWebInfoFlowStep").InfoFlowStep.GroupInviteLink);
                });
              },
            },
          ],
          key: "invite",
          title: s._(/*BTDS*/ ""),
          why: s._(/*BTDS*/ ""),
        },
      ];
    }
    function m(e, t, n) {
      var r = e.groupMetadata;
      if (o("WAWebChatGroupUtils").isInviteGrowthLockedGroup(e)) {
        o("WAWebGroupInviteUtils.react").openGrowthLockedModal(
          (r == null ? void 0 : r.participants.iAmAdmin()) === !0,
          !0,
          r == null ? void 0 : r.memberLinkMode,
        );
        return;
      }
      if (r != null && o("WAWebGroupMetadataGetters").getIsUnnamed(r)) {
        o("WAWebNameGroupToShare.react").openNameGroupToShareModal({
          chat: e,
          onNamed: n,
          signal: t,
        });
        return;
      }
      n();
    }
    l.getSetupSteps = d;
  },
  226,
);
