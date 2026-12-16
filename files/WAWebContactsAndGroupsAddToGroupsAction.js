__d(
  "WAWebContactsAndGroupsAddToGroupsAction",
  [
    "fbt",
    "WAConcurrentIterate",
    "WALogger",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebContactsAndGroupsContactName",
    "WAWebContactsAndGroupsGroupInteractions",
    "WAWebContactsAndGroupsOneByOne",
    "WAWebContactsAndGroupsSelectionActions",
    "WAWebGroupModifyParticipantsJob",
    "WAWebGroupMutationParticipantUtils",
    "WAWebGroupParticipantsService",
    "WAWebModalManager",
    "WAWebReachoutTimelockRestrictedModalLoadable",
    "WAWebReachoutTimelockUtils",
    "WDSIconIcGroupAdd.react",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = 2,
      m = 429,
      p = "200",
      _ = "403",
      f = "409",
      g = 0;
    async function h(e, t, n) {
      var a;
      if (o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked())
        return (
          o("WAWebModalManager").ModalManager.open(
            c.jsx(
              o("WAWebReachoutTimelockRestrictedModalLoadable")
                .ReachoutTimelockRestrictedModalLoadable,
              {},
            ),
          ),
          { errorCode: g, failedCount: e.length }
        );
      n();
      var i = await y(e, t),
        l = i.failedGroupCount + i.unavailableGroupCount,
        u = S(i, t);
      return (
        l === 0 && i.inviteResults.length === 0
          ? o("WDSToastImperativeHost").showWDSToast({
              testid: "toast-body",
              align: "start",
              type: "default",
              Icon: r("WDSIconIcGroupAdd.react"),
              message: u,
            })
          : o("WDSToastImperativeHost").showWDSToast({
              testid: "toast-body",
              align: "start",
              type: "error",
              message: u,
              action:
                i.inviteResults.length > 0
                  ? {
                      label: s._(/*BTDS*/ ""),
                      onPress: function () {
                        return b(i.inviteResults, 0);
                      },
                    }
                  : void 0,
            }),
        {
          errorCode: i.isRateLimited
            ? m
            : (a = i.errorCode) != null
              ? a
              : l > 0
                ? g
                : null,
          failedCount: l,
        }
      );
    }
    async function y(t, n) {
      var a = !1,
        i = null,
        l = [];
      await o("WAConcurrentIterate").concurrentIterate(
        t.length,
        async function (s) {
          var u = t[s];
          try {
            l.push(
              a
                ? { addedPeople: [], chat: u, failed: !0, needsInvite: [] }
                : await C(u, n),
            );
          } catch (t) {
            (a ||
              (a =
                t instanceof
                  o("WAWebBackendErrors")
                    .GroupAddParticipantTimeRateLimitServerError ||
                t instanceof
                  o("WAWebBackendErrors")
                    .GroupAddParticipantCountRateLimitServerError ||
                (t instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
                  t.status === m)),
              i != null ||
                (i = o("WAWebContactsAndGroupsOneByOne").getBulkErrorCode(t)),
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "addContactsToGroupsFromContactsAndGroups: a group failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t)),
              l.push({
                addedPeople: [],
                chat: u,
                failed: !0,
                needsInvite: [],
              }));
          }
        },
        d,
      );
      var s = l.filter(function (e) {
        return e.needsInvite.length > 0;
      });
      return {
        addedGroupCount: l.filter(function (e) {
          return e.addedPeople.length > 0;
        }).length,
        addedPeopleCount: new Set(
          l.flatMap(function (e) {
            return e.addedPeople;
          }),
        ).size,
        errorCode: i,
        failedGroupCount: l.filter(function (e) {
          return e.failed;
        }).length,
        inviteResults: s,
        isRateLimited: a,
        privacyPeopleCount: new Set(
          s.flatMap(function (e) {
            return e.needsInvite.map(function (e) {
              var t,
                n = e.userWid;
              return (t = o(
                "WAWebContactsAndGroupsGroupInteractions",
              ).getPersonKey(n)) != null
                ? t
                : n.toString();
            });
          }),
        ).size,
        totalGroupCount: t.length,
        unavailableGroupCount: l.filter(function (e) {
          return e.unavailable === !0;
        }).length,
      };
    }
    async function C(e, t) {
      var n,
        r = o("WAWebContactsAndGroupsSelectionActions").getContactsToAdd(e, t);
      if (r.length === 0)
        return { addedPeople: [], chat: e, failed: !1, needsInvite: [] };
      if (
        !o("WAWebContactsAndGroupsSelectionActions").canAddMembers(e) ||
        r.length > o("WAWebContactsAndGroupsSelectionActions").getRoomLeft(e)
      )
        return {
          addedPeople: [],
          chat: e,
          failed: !1,
          needsInvite: [],
          unavailable: !0,
        };
      var a =
          ((n = e.groupMetadata) == null ? void 0 : n.isLidAddressingMode) ===
          !0,
        i = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupParticipantsService").GroupParticipantsService,
              ).addGroupParticipants
            : o("WAWebGroupModifyParticipantsJob").addGroupParticipants
        )(
          e.id,
          r.map(function (e) {
            return o(
              "WAWebGroupMutationParticipantUtils",
            ).getGroupAddParticipant(e, a, "addParticipants");
          }),
        ),
        l = i.participants,
        s = l
          .filter(function (e) {
            return e.code === p;
          })
          .map(function (e) {
            var t,
              n = e.userWid;
            return (t = o(
              "WAWebContactsAndGroupsGroupInteractions",
            ).getPersonKey(n)) != null
              ? t
              : n.toString();
          }),
        u = l.filter(function (e) {
          return e.code === _;
        }),
        c = l.some(function (e) {
          var t = e.code;
          return t !== f;
        });
      return {
        addedPeople: s,
        chat: e,
        failed: s.length === 0 && u.length === 0 && c,
        needsInvite: u,
      };
    }
    function b(e, t) {
      var n,
        r = e[t];
      if (r != null) {
        var o = (n = r.chat.groupMetadata) == null ? void 0 : n.participants;
        if (o == null) {
          b(e, t + 1);
          return;
        }
        o.sendForNeededAddRequest([].concat(r.needsInvite), function () {
          return b(e, t + 1);
        });
      }
    }
    function v(e) {
      var t = e.addedGroupCount,
        n = e.failedGroupCount,
        r = e.totalGroupCount,
        o = e.unavailableGroupCount;
      return n > 0 && o > 0
        ? s._(/*BTDS*/ "", [
            s._param("addedCount", t),
            s._param("totalCount", r),
          ])
        : n > 0
          ? s._(/*BTDS*/ "", [
              s._param("addedCount", t),
              s._param("totalCount", r),
            ])
          : o > 0
            ? s._(/*BTDS*/ "", [
                s._param("addedCount", t),
                s._param("totalCount", r),
              ])
            : null;
    }
    function S(e, t) {
      var n = e.failedGroupCount + e.unavailableGroupCount;
      if (n > 0 && e.inviteResults.length > 0)
        return s._(/*BTDS*/ "", [
          s._param("addedCount", e.addedGroupCount),
          s._param("totalCount", e.totalGroupCount),
        ]);
      var r = v(e);
      if (r != null) return r;
      if (e.inviteResults.length > 0) return R(e, t);
      var a = t[0];
      return t.length === 1 && a != null
        ? s._(/*BTDS*/ "", [
            s._plural(e.addedGroupCount, "number"),
            s._param(
              "name",
              o(
                "WAWebContactsAndGroupsContactName",
              ).getContactsAndGroupsShortName(a),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._plural(e.addedPeopleCount, "peopleCount"),
            s._plural(e.addedGroupCount, "groupCount"),
          ]);
    }
    function R(e, t) {
      var n = t[0];
      return t.length === 1 && n != null
        ? s._(/*BTDS*/ "", [
            s._plural(e.addedGroupCount, "addedGroupCount"),
            s._plural(e.inviteResults.length, "blockedGroupCount"),
            s._param(
              "name",
              o(
                "WAWebContactsAndGroupsContactName",
              ).getContactsAndGroupsShortName(n),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._plural(e.addedGroupCount, "addedGroupCount"),
            s._plural(e.privacyPeopleCount, "peopleCount"),
          ]);
    }
    l.addContactsToGroupsFromContactsAndGroups = h;
  },
  226,
);
