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
    "WAWebComposeBoxActions",
    "WAWebContactsAndGroupsGroupTitle",
    "WAWebCreateGroupAction",
    "WAWebDrawerManager",
    "WAWebEmployeePendingGroupNotAdded",
    "WAWebFindChatAction",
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
      f = 1500,
      g = new Set();
    function h(e) {
      return g.has(e);
    }
    function y(e, t) {
      return e !== "" && t >= m && t <= p;
    }
    function C(e, t, n) {
      var r = o("WAWebGroupsWithSameMembers")
          .findGroupsWithSameMembers(n)
          .filter(function (e) {
            return R(e) && !L(e);
          }),
        a = r.filter(T).sort(function (e, n) {
          return E(e, n, t);
        }),
        i = a[0];
      return i == null
        ? { group: null, hasDisappearingMatch: r.length > 0 }
        : (g.add(e),
          {
            group: {
              id: o("WAWebWidFactory").asGroupWidOrThrow(i.id),
              name: I(i),
            },
            hasDisappearingMatch: !1,
          });
    }
    function b(e, t, n) {
      return (
        g.add(e),
        o("WAWebCreateGroupAction").createGroup(D(t), n, void 0, void 0, {
          offerRetry: !1,
          openChat: !1,
        })
      );
    }
    async function v(e, t) {
      var n = await o("WAWebFindChatAction").findOrCreateLatestChat(
          e,
          "createGroupAction",
        ),
        r = n.chat;
      await P(r, f);
      var a = function () {
        return o("WAWebChatCollection").ChatCollection.getActive() !== t;
      };
      if (a()) return "moved_on";
      var i = await o("WAWebCmd").Cmd.openChatBottom({
        chat: r,
        chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
          .NewGroupCreation,
        isSuperseded: a,
      });
      if (!i) return a() ? "moved_on" : "not_opened";
      var l = o("WAWebChatCollection").ChatCollection.getActive();
      return (
        (l == null || l === t || l === r) &&
          o("WAWebComposeBoxActions").ComposeBoxActions.focus(r),
        "opened"
      );
    }
    function S(e, t) {
      var n = o("WAWebEmployeePendingGroupNotAdded").getNotAddedAfterCreateText(
        e,
      );
      n != null &&
        o("WDSToastImperativeHost").showWDSToast({
          message: n,
          action: {
            label: s._(/*BTDS*/ ""),
            onPress: function () {
              return x(t);
            },
            testid: "employee-meeting-group-invite-link-action",
          },
          testid: "employee-meeting-group-not-added-toast",
        });
    }
    function R(e) {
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
    function L(e) {
      var t;
      return (
        ((t = o("WAWebChatCollection").ChatCollection.get(e.id)) == null
          ? void 0
          : t.isLocked) === !0
      );
    }
    function E(e, t, n) {
      var r = +(t.subject === n) - +(e.subject === n);
      return r !== 0 ? r : k(t) - k(e);
    }
    function k(e) {
      var t, n;
      return (t =
        (n = o("WAWebChatCollection").ChatCollection.get(e.id)) == null
          ? void 0
          : n.t) != null
        ? t
        : 0;
    }
    function I(e) {
      return e.subject !== ""
        ? e.subject
        : o("WAWebContactsAndGroupsGroupTitle").getMemberNamesTitle(e);
    }
    function T(e) {
      var t;
      return ((t = e.ephemeralDuration) != null ? t : _) === _;
    }
    function D(e) {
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
    function x(t) {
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
            e && $(n);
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
    function $(e) {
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
    function P(e, t) {
      return e.formattedTitle != null
        ? Promise.resolve()
        : new Promise(function (n) {
            var r = function () {
                (window.clearTimeout(o),
                  e.off("change:formattedTitle", r),
                  n());
              },
              o = window.setTimeout(r, t);
            e.on("change:formattedTitle", r);
          });
    }
    ((l.MEETING_GROUP_EPHEMERAL_DURATION = _),
      (l.isGroupNonceSpent = h),
      (l.canCreateGroupDirectly = y),
      (l.findGroupToOffer = C),
      (l.createGroupDirectly = b),
      (l.openCreatedGroupChat = v),
      (l.showNotAddedAfterDirectCreate = S));
  },
  226,
);
