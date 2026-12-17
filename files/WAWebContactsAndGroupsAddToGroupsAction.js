__d(
  "WAWebContactsAndGroupsAddToGroupsAction",
  [
    "fbt",
    "WAConcurrentIterate",
    "WALogger",
    "WAWebABProps",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebContactsAndGroupsContactName",
    "WAWebContactsAndGroupsGroupInteractions",
    "WAWebContactsAndGroupsOneByOne",
    "WAWebContactsAndGroupsSelectionActions",
    "WAWebGroupModifyParticipantsJob",
    "WAWebGroupMutationParticipantUtils",
    "WAWebGroupParticipantsService",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebModalManager",
    "WAWebModifyParticipantsRateLimitText",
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
      var i = await b(e, t);
      if (y(i))
        return (
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "error",
            message: o(
              "WAWebContactsAndGroupsSelectionActions",
            ).getNotAddedPeopleText(i.notAddablePeople),
          }),
          { errorCode: g, failedCount: e.length }
        );
      var l = i.failedGroupCount + i.unavailableGroupCount,
        u = E(i, t);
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
                        return S(i.inviteResults, 0);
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
    function y(e) {
      return (
        e.notAddablePeople.length > 0 &&
        e.addedGroupCount === 0 &&
        e.failedGroupCount === 0 &&
        e.unavailableGroupCount === 0 &&
        e.inviteResults.length === 0
      );
    }
    function C(e) {
      return (
        e.addedGroupCount === 0 &&
        e.isOnlyRateLimited &&
        e.unavailableGroupCount === 0 &&
        e.inviteResults.length === 0
      );
    }
    async function b(t, n) {
      var a = !1,
        i = null,
        l = null,
        s = [];
      await o("WAConcurrentIterate").concurrentIterate(
        t.length,
        async function (u) {
          var c = t[u];
          try {
            s.push(
              a
                ? {
                    addedPeople: [],
                    chat: c,
                    failed: !0,
                    isRateLimited: !0,
                    needsInvite: [],
                  }
                : await v(c, n),
            );
          } catch (t) {
            var d =
              t instanceof
                o("WAWebBackendErrors")
                  .GroupAddParticipantTimeRateLimitServerError ||
              t instanceof
                o("WAWebBackendErrors")
                  .GroupAddParticipantCountRateLimitServerError ||
              (t instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
                t.status === m);
            (a || (a = d),
              i != null || (i = L(t)),
              l != null ||
                (l = o("WAWebContactsAndGroupsOneByOne").getBulkErrorCode(t)),
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "addContactsToGroupsFromContactsAndGroups: a group failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t)),
              s.push({
                addedPeople: [],
                chat: c,
                failed: !0,
                isRateLimited: d,
                needsInvite: [],
              }));
          }
        },
        d,
      );
      var u = s.filter(function (e) {
          return e.needsInvite.length > 0;
        }),
        c = new Set(
          s.flatMap(function (e) {
            return e.addedPeople;
          }),
        );
      return {
        addedGroupCount: s.filter(function (e) {
          return e.addedPeople.length > 0;
        }).length,
        addedPeopleCount: c.size,
        errorCode: l,
        failedGroupCount: s.filter(function (e) {
          return e.failed;
        }).length,
        inviteResults: u,
        isOnlyRateLimited: s.every(function (e) {
          return !e.failed || e.isRateLimited === !0;
        }),
        isRateLimited: a,
        notAddablePeople: Array.from(
          new Set(
            s.flatMap(function (e) {
              var t;
              return (t = e.notAddable) != null ? t : [];
            }),
          ),
        ).filter(function (e) {
          var t;
          return !c.has(
            (t = o("WAWebContactsAndGroupsGroupInteractions").getPersonKey(
              e.id,
            )) != null
              ? t
              : e.id.toString(),
          );
        }),
        rateLimitText: i,
        privacyPeopleCount: new Set(
          u.flatMap(function (e) {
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
        unavailableGroupCount: s.filter(function (e) {
          return e.unavailable === !0;
        }).length,
      };
    }
    async function v(e, t) {
      var n,
        r =
          ((n = e.groupMetadata) == null ? void 0 : n.isLidAddressingMode) ===
          !0,
        a = o("WAWebContactsAndGroupsSelectionActions").getContactsToAdd(e, t),
        i = o("WAWebContactsAndGroupsSelectionActions").partitionAddableToGroup(
          a,
          r,
        ),
        l = i[0],
        s = i[1];
      if (l.length === 0)
        return {
          addedPeople: [],
          chat: e,
          failed: !1,
          needsInvite: [],
          notAddable: s,
        };
      if (
        !o("WAWebContactsAndGroupsSelectionActions").canAddMembers(e) ||
        l.length > o("WAWebContactsAndGroupsSelectionActions").getRoomLeft(e)
      )
        return {
          addedPeople: [],
          chat: e,
          failed: !1,
          needsInvite: [],
          unavailable: !0,
        };
      var u = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupParticipantsService").GroupParticipantsService,
              ).addGroupParticipants
            : o("WAWebGroupModifyParticipantsJob").addGroupParticipants
        )(
          e.id,
          l.map(function (e) {
            return o(
              "WAWebGroupMutationParticipantUtils",
            ).getGroupAddParticipant(e, r, "addParticipants");
          }),
        ),
        c = u.participants;
      o(
        "WAWebGroupRootKeyEntryPoints",
      ).distributeCurrentRootKeyToChangedParticipants(
        e.id,
        l.map(function (e) {
          var t = e.id;
          return t;
        }),
        c,
        "group_join",
      );
      var d = c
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
        m = c.filter(function (e) {
          return e.code === _;
        }),
        g = c.some(function (e) {
          var t = e.code;
          return t !== f;
        });
      return {
        addedPeople: d,
        chat: e,
        failed: d.length === 0 && m.length === 0 && g,
        needsInvite: m,
        notAddable: s,
      };
    }
    function S(e, t) {
      var n,
        r = e[t];
      if (r != null) {
        var o = (n = r.chat.groupMetadata) == null ? void 0 : n.participants;
        if (o == null) {
          S(e, t + 1);
          return;
        }
        o.sendForNeededAddRequest([].concat(r.needsInvite), function () {
          return S(e, t + 1);
        });
      }
    }
    function R(e) {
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
    function L(e) {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_group_create_or_add_rate_limiting_error_ux",
      )
        ? e instanceof
          o("WAWebBackendErrors").GroupAddParticipantTimeRateLimitServerError
          ? o(
              "WAWebModifyParticipantsRateLimitText",
            ).WAWebModifyParticipantsTimeRateLimitText(e)
          : e instanceof
              o("WAWebBackendErrors")
                .GroupAddParticipantCountRateLimitServerError
            ? o(
                "WAWebModifyParticipantsRateLimitText",
              ).WAWebModifyParticipantsCountRateLimitText(e)
            : null
        : null;
    }
    function E(e, t) {
      var n = e.rateLimitText;
      if (n != null && C(e)) return n;
      var r = e.failedGroupCount + e.unavailableGroupCount;
      if (r > 0 && e.inviteResults.length > 0)
        return s._(/*BTDS*/ "", [
          s._param("addedCount", e.addedGroupCount),
          s._param("totalCount", e.totalGroupCount),
        ]);
      var a = R(e);
      if (a != null) return a;
      if (e.inviteResults.length > 0) return k(e, t);
      if (e.notAddablePeople.length > 0)
        return s._(/*BTDS*/ "", [
          s._plural(e.addedGroupCount, "groupCount"),
          s._plural(e.notAddablePeople.length, "peopleCount"),
        ]);
      var i = t[0];
      return t.length === 1 && i != null
        ? s._(/*BTDS*/ "", [
            s._plural(e.addedGroupCount, "number"),
            s._param(
              "name",
              o(
                "WAWebContactsAndGroupsContactName",
              ).getContactsAndGroupsShortName(i),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._plural(e.addedPeopleCount, "peopleCount"),
            s._plural(e.addedGroupCount, "groupCount"),
          ]);
    }
    function k(e, t) {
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
