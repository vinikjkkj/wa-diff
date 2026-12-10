__d(
  "WAWebEmployeePendingGroupDirectCreate",
  [
    "fbt",
    "WALogger",
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebChatCollection",
    "WAWebChatEntryPoint",
    "WAWebChatGroupUtils",
    "WAWebCmd",
    "WAWebContactsAndGroupsGroupTitle",
    "WAWebCreateGroupAction",
    "WAWebDrawerManager",
    "WAWebEmployeePendingGroupNotAdded",
    "WAWebGetMaybeChatById",
    "WAWebGroupInfoEntry",
    "WAWebGroupInviteUtils.react",
    "WAWebGroupsWithSameMembers",
    "WAWebInfoFlowLoadable",
    "WAWebInfoFlowStep",
    "WAWebKeyboardTabUtils",
    "WAWebWidFactory",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = 2,
      p = 32,
      _ = 0,
      f = new Set();
    function g(e) {
      return f.has(e);
    }
    function h(e, t) {
      return e !== "" && t >= m && t <= p;
    }
    function y(e, t, n) {
      var r = o("WAWebGroupsWithSameMembers")
          .findGroupsWithSameMembers(n)
          .filter(function (e) {
            return v(e) && !S(e);
          }),
        a = r.filter(k).sort(function (e, n) {
          return R(e, n, t);
        }),
        i = a[0];
      return i == null
        ? { group: null, hasDisappearingMatch: r.length > 0 }
        : (f.add(e),
          {
            group: {
              id: o("WAWebWidFactory").asGroupWidOrThrow(i.id),
              name: E(i),
            },
            hasDisappearingMatch: !1,
          });
    }
    function C(e, t, n) {
      return (
        f.add(e),
        o("WAWebCreateGroupAction").createGroup(I(t), n, void 0, void 0, {
          offerRetry: !1,
        })
      );
    }
    function b(e, t) {
      var n = o("WAWebEmployeePendingGroupNotAdded").getNotAddedAfterCreateText(
        e,
      );
      n != null &&
        o("WDSToastImperativeHost").showWDSToast({
          message: n,
          action: {
            label: s._(/*BTDS*/ ""),
            onPress: function () {
              return T(t);
            },
            testid: "employee-meeting-group-invite-link-action",
          },
          testid: "employee-meeting-group-not-added-toast",
        });
    }
    function v(e) {
      var t = e.participants;
      return (
        t.iAmMember() &&
        e.isParentGroup !== !0 &&
        e.parentGroup == null &&
        !e.suspended &&
        !e.terminated &&
        (!e.announce || t.iAmAdmin())
      );
    }
    function S(e) {
      var t;
      return (
        ((t = o("WAWebChatCollection").ChatCollection.get(e.id)) == null
          ? void 0
          : t.isLocked) === !0
      );
    }
    function R(e, t, n) {
      var r = +(t.subject === n) - +(e.subject === n);
      return r !== 0 ? r : L(t) - L(e);
    }
    function L(e) {
      var t, n;
      return (t =
        (n = o("WAWebChatCollection").ChatCollection.get(e.id)) == null
          ? void 0
          : n.t) != null
        ? t
        : 0;
    }
    function E(e) {
      return e.subject !== ""
        ? e.subject
        : o("WAWebContactsAndGroupsGroupTitle").getMemberNamesTitle(e);
    }
    function k(e) {
      var t;
      return ((t = e.ephemeralDuration) != null ? t : _) === _;
    }
    function I(e) {
      return {
        title: e,
        thumb: null,
        full: null,
        ephemeralDuration: _,
        restrict: !0,
        announce: !0,
        memberAddMode: !0,
        memberShareGroupHistoryMode: !0,
        membershipApprovalMode: !1,
      };
    }
    function T(t) {
      var n = o("WAWebGetMaybeChatById").getMaybeChatById(t);
      if (n == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[employee_pending_actions] invite link skipped, group not in the collection",
            ])),
        );
        return;
      }
      if (o("WAWebChatGroupUtils").isInviteGrowthLockedGroup(n)) {
        var a, i;
        o("WAWebGroupInviteUtils.react").openGrowthLockedModal(
          ((a = n.groupMetadata) == null
            ? void 0
            : a.participants.iAmAdmin()) === !0,
          !0,
          (i = n.groupMetadata) == null ? void 0 : i.memberLinkMode,
        );
        return;
      }
      o("WAWebCmd")
        .Cmd.openChatBottom({
          chat: n,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
            .NewGroupCreation,
        })
        .then(
          function (e) {
            e && D(n);
          },
          function (e) {
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[employee_pending_actions] invite link skipped, group chat did not open",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          },
        );
    }
    function D(e) {
      o("WAWebDrawerManager").DrawerManager.openDrawerRight(
        o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
          ? {
              descriptorType: "info_flow",
              chat: e,
              initialStep: o("WAWebInfoFlowStep").InfoFlowStep.GroupInfo,
              initialSubStep:
                o("WAWebInfoFlowStep").InfoFlowStep.GroupInviteLink,
            }
          : d.jsx(o("WAWebInfoFlowLoadable").InfoFlowLoadable, {
              chat: e,
              initialStep: o("WAWebInfoFlowStep").InfoFlowStep.GroupInfo,
              initialSubStep:
                o("WAWebInfoFlowStep").InfoFlowStep.GroupInviteLink,
              onEnd: o("WAWebDrawerManager").closeDrawerRight,
            }),
        o("WAWebGroupInfoEntry").withGroupInfoEntry(
          e,
          { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
          o("WAWebInfoFlowStep").InfoFlowStep.GroupInfo,
        ),
      );
    }
    ((l.MEETING_GROUP_EPHEMERAL_DURATION = _),
      (l.isGroupNonceSpent = g),
      (l.canCreateGroupDirectly = h),
      (l.findGroupToOffer = y),
      (l.createGroupDirectly = C),
      (l.showNotAddedAfterDirectCreate = b));
  },
  226,
);
