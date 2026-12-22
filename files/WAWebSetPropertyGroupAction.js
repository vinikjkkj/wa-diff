__d(
  "WAWebSetPropertyGroupAction",
  [
    "fbt",
    "Promise",
    "WAFilteredCatch",
    "WALogger",
    "WAPromiseEach",
    "WAWebActionToast.react",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebCommunityGroupJourneyEventImpl",
    "WAWebGroupConstants",
    "WAWebGroupHistoryShareMode",
    "WAWebGroupMemberLinkMode",
    "WAWebGroupModifyInfoJob",
    "WAWebGroupSettingsService",
    "WAWebLimitSharingUIUtils",
    "WAWebMexUpdateGroupPropertyJob",
    "WAWebMiscErrors",
    "WAWebSchemaGroupMetadata",
    "WAWebSendForAdminReviewUtils",
    "WAWebStateUtils",
    "WAWebToastManager",
    "WAWebWamEnumChatFilterActionTypes",
    "WAWebWamEnumSurfaceType",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m = d || (d = o("react")),
      p = {
        announcement: "announce",
        restrict: "restrict",
        no_frequently_forwarded: "noFrequentlyForwarded",
        ephemeral: "ephemeralDuration",
        membership_approval_mode: "membershipApprovalMode",
        report_to_admin_mode: "reportToAdminMode",
        allow_non_admin_sub_group_creation: "allowNonAdminSubGroupCreation",
        member_add_mode: "memberAddMode",
        member_link_mode: "memberLinkMode",
        member_share_group_history_mode: "memberShareGroupHistoryMode",
      };
    function _(e, t) {
      return e === o("WAWebGroupConstants").GROUP_SETTING_TYPE.EPHEMERAL
        ? t
        : e === o("WAWebGroupConstants").GROUP_SETTING_TYPE.MEMBER_ADD_MODE
          ? t === 1
            ? o("WAWebSchemaGroupMetadata").MemberAddMode.ALL_MEMBER_ADD
            : o("WAWebSchemaGroupMetadata").MemberAddMode.ADMIN_ADD
          : e === o("WAWebGroupConstants").GROUP_SETTING_TYPE.MEMBER_LINK_MODE
            ? t === 1
              ? o("WAWebGroupMemberLinkMode").MemberLinkMode.ALL_MEMBER_LINK
              : o("WAWebGroupMemberLinkMode").MemberLinkMode.ADMIN_LINK
            : e ===
                o("WAWebGroupConstants").GROUP_SETTING_TYPE
                  .MEMBER_SHARE_GROUP_HISTORY_MODE
              ? t === 1
                ? o("WAWebGroupHistoryShareMode").MemberShareGroupHistoryMode
                    .ALL_MEMBER_SHARE
                : o("WAWebGroupHistoryShareMode").MemberShareGroupHistoryMode
                    .ADMIN_SHARE
              : t === 1;
    }
    function f(e, t, n) {
      return b({
        chat: o("WAWebStateUtils").unproxy(e),
        settingType: t,
        value: n,
      });
    }
    function g(e, t, n) {
      return b({
        chat: o("WAWebStateUtils").unproxy(e),
        openToast: S,
        settingType: t,
        value: n,
      });
    }
    function h(e, t) {
      var n,
        r,
        a =
          ((n = {}),
          (n[(r = o("WAWebGroupConstants")).GROUP_SETTING_TYPE.ANNOUNCEMENT] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          (n[r.GROUP_SETTING_TYPE.REPORT_TO_ADMIN_MODE] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          (n[r.GROUP_SETTING_TYPE.RESTRICT] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          (n[r.GROUP_SETTING_TYPE.NO_FREQUENTLY_FORWARDED] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          (n[r.GROUP_SETTING_TYPE.EPHEMERAL] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          (n[r.GROUP_SETTING_TYPE.MEMBERSHIP_APPROVAL_MODE] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          (n[r.GROUP_SETTING_TYPE.ALLOW_NON_ADMIN_SUB_GROUP_CREATION] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          (n[r.GROUP_SETTING_TYPE.MEMBER_ADD_MODE] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          (n[r.GROUP_SETTING_TYPE.MEMBER_LINK_MODE] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          (n[r.GROUP_SETTING_TYPE.LIMIT_SHARING] = o(
            "WAWebLimitSharingUIUtils",
          ).getLimitSharingGroupUpdateActionStrings()),
          (n[r.GROUP_SETTING_TYPE.MEMBER_SHARE_GROUP_HISTORY_MODE] = {
            on: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
            off: [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")],
          }),
          n);
      return a[e][t];
    }
    function y(e, t, n) {
      return t ===
        o("WAWebGroupConstants").GROUP_SETTING_TYPE.MEMBER_ADD_MODE && e.isCAG()
        ? C(n)
        : h(t, n);
    }
    function C(e) {
      return e === "on"
        ? [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")]
        : [s._(/*BTDS*/ ""), s._(/*BTDS*/ "")];
    }
    function b(t) {
      var r,
        a,
        i = t.chat,
        l = t.openToast,
        d = l === void 0 ? v : l,
        f = t.settingType,
        g = t.toastId,
        h = g === void 0 ? o("WAWebActionToast.react").genId() : g,
        C = t.value;
      if (!f)
        return (c || (c = n("Promise"))).reject(
          new (o("WAWebMiscErrors").ActionError)(),
        );
      if (
        f === o("WAWebGroupConstants").GROUP_SETTING_TYPE.EPHEMERAL &&
        !((r = i.groupMetadata) != null && r.canSetEphemeralSetting())
      )
        return (c || (c = n("Promise"))).reject(
          new (o("WAWebMiscErrors").ActionError)(),
        );
      var S = !1;
      if (
        (f === o("WAWebGroupConstants").GROUP_SETTING_TYPE.EPHEMERAL &&
          (S = !0),
        (f === o("WAWebGroupConstants").GROUP_SETTING_TYPE.LIMIT_SHARING ||
          f === o("WAWebGroupConstants").GROUP_SETTING_TYPE.MEMBER_ADD_MODE) &&
          i.isCAGAdmin() &&
          (S = !0),
        !S && !((a = i.groupMetadata) != null && a.canSetGroupProperty()))
      )
        return (c || (c = n("Promise"))).reject(
          new (o("WAWebMiscErrors").ActionError)(),
        );
      var L = s._(/*BTDS*/ ""),
        E = function (t) {
          return (
            t === void 0 && (t = !0),
            new (o("WAWebActionToast.react").ActionType)(
              s._(/*BTDS*/ ""),
              t
                ? {
                    actionText: L,
                    actionHandler: function () {
                      return b({
                        chat: i,
                        settingType: f,
                        toastId: h,
                        value: C,
                      });
                    },
                  }
                : void 0,
            )
          );
        },
        k =
          f === o("WAWebGroupConstants").GROUP_SETTING_TYPE.ANNOUNCEMENT ||
          f === o("WAWebGroupConstants").GROUP_SETTING_TYPE.RESTRICT ||
          f ===
            o("WAWebGroupConstants").GROUP_SETTING_TYPE.NO_FREQUENTLY_FORWARDED
            ? 1
            : 0,
        I = C === k ? "off" : "on",
        T = y(i, f, I),
        D = T[0],
        x = T[1],
        $ = new (o("WAWebActionToast.react").ActionType)(D),
        P = function () {
          if (f !== o("WAWebGroupConstants").GROUP_SETTING_TYPE.LIMIT_SHARING) {
            var e;
            (e = i.groupMetadata) == null || e.set(p[f], _(f, C));
          }
          if (
            (f ===
              o("WAWebGroupConstants").GROUP_SETTING_TYPE
                .REPORT_TO_ADMIN_MODE &&
              !C &&
              o("WAWebSendForAdminReviewUtils").clearLastReportTimestamp(i),
            f ===
              o("WAWebGroupConstants").GROUP_SETTING_TYPE
                .ALLOW_NON_ADMIN_SUB_GROUP_CREATION)
          ) {
            var t =
              C === 0
                ? o("WAWebWamEnumChatFilterActionTypes")
                    .CHAT_FILTER_ACTION_TYPES
                    .SELECT_COMMUNITY_ADMINS_CAN_ADD_GROUPS
                : o("WAWebWamEnumChatFilterActionTypes")
                    .CHAT_FILTER_ACTION_TYPES.SELECT_EVERYONE_CAN_ADD_GROUPS;
            new (o(
              "WAWebCommunityGroupJourneyEventImpl",
            ).CommunityGroupJourneyEvent)({
              action: t,
              surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
                .COMMUNITY_SETTINGS,
              chat: i,
            }).commit();
          }
          return new (o("WAWebActionToast.react").ActionType)(x);
        },
        N = function (n, r, a) {
          return (
            a === void 0 && (a = !0),
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Error while setting property ",
                  "",
                ])),
              f,
            ),
            E(a)
          );
        },
        M = function (t) {
          var e = o("WAPromiseEach").promiseEach(t, function (e) {
            return (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebGroupSettingsService").GroupSettingsService,
                  ).mexUpdateGroupPropertyJob
                : o("WAWebMexUpdateGroupPropertyJob").mexUpdateGroupPropertyJob
            )(i.id.toString(), e);
          });
          return {
            action: e,
            pendingAction: e
              .then(function (e) {
                return P();
              })
              .catch(function (e) {
                var t = !0,
                  n = R(e),
                  r = n.code;
                return (
                  e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
                    ((r = e.status),
                    (e.status === 403 ||
                      e.status === 405 ||
                      e.status === 429) &&
                      (t = !1)),
                  N(r, n.text, t)
                );
              }),
          };
        },
        w = function () {
          var e = (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebGroupSettingsService").GroupSettingsService,
                ).setGroupProperty
              : o("WAWebGroupModifyInfoJob").setGroupProperty
          )(i.id, f, C);
          return {
            action: e,
            pendingAction: e
              .then(
                function (e) {
                  switch (e == null ? void 0 : e.name) {
                    case "SetPropertyResponseSuccess":
                      return P();
                    case "SetPropertyResponseClientError": {
                      var t = e.value.errorSetPropertyClientErrors.value,
                        n = t.code,
                        r = t.text;
                      return N(n, r);
                    }
                    case "SetPropertyResponseServerError": {
                      var o = e.value.errorServerErrors.value,
                        a = o.code,
                        i = o.text;
                      return N(a, i);
                    }
                  }
                },
                function (e) {
                  var t = e.value.errorServerErrors.value,
                    n = t.code,
                    r = t.text;
                  return N(n, r);
                },
              )
              .catch(
                o("WAFilteredCatch").filteredCatch(
                  o("WAWebBackendErrors").ServerStatusCodeError,
                  function (e) {
                    if (e.status === 404)
                      return new (o("WAWebActionToast.react").ActionType)(
                        s._(/*BTDS*/ "").toString() +
                          " " +
                          s._(/*BTDS*/ "").toString(),
                      );
                  },
                ),
              )
              .catch(function (e) {
                return (
                  o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "Error while setting property",
                      ])),
                  ),
                  E()
                );
              }),
          };
        },
        A;
      switch (f) {
        case o("WAWebGroupConstants").GROUP_SETTING_TYPE
          .ALLOW_NON_ADMIN_SUB_GROUP_CREATION:
          A = M([{ allow_non_admin_sub_group_creation: C === 1 }]);
          break;
        case o("WAWebGroupConstants").GROUP_SETTING_TYPE.LIMIT_SHARING:
          A = M([
            {
              limit_sharing: {
                limit_sharing_enabled: C === 1,
                limit_sharing_trigger: "CHAT_SETTING",
              },
            },
          ]);
          break;
        case o("WAWebGroupConstants").GROUP_SETTING_TYPE.MEMBER_ADD_MODE: {
          var F,
            O = [{ member_add_mode: C === 1 ? "ALL_MEMBER_ADD" : "ADMIN_ADD" }];
          (C === 0 &&
            !i.isCAG() &&
            ((F = i.groupMetadata) == null ? void 0 : F.memberLinkMode) !==
              o("WAWebGroupMemberLinkMode").MemberLinkMode.ADMIN_LINK &&
            O.push({ member_link_mode: "ADMIN_LINK" }),
            (A = M(O)));
          break;
        }
        case o("WAWebGroupConstants").GROUP_SETTING_TYPE.MEMBER_LINK_MODE:
          A = M([
            { member_link_mode: C === 1 ? "ALL_MEMBER_LINK" : "ADMIN_LINK" },
          ]);
          break;
        case o("WAWebGroupConstants").GROUP_SETTING_TYPE
          .MEMBER_SHARE_GROUP_HISTORY_MODE:
          A = M([
            {
              member_share_group_history_mode:
                C === 1 ? "ALL_MEMBER_SHARE" : "ADMIN_SHARE",
            },
          ]);
          break;
      }
      A || (A = w());
      var B = A,
        W = B.action,
        q = B.pendingAction;
      return (
        d(
          m.jsx(o("WAWebActionToast.react").ActionToast, {
            id: h,
            initialAction: $,
            pendingAction: q,
          }),
        ),
        W
      );
    }
    function v(e) {
      o("WAWebToastManager").ToastManager.open(e);
    }
    function S(e) {}
    function R(e) {
      if (e == null || typeof e != "object")
        return { code: void 0, text: void 0 };
      var t = e.code,
        n = e.message;
      return {
        code: typeof t == "number" ? t : void 0,
        text: typeof n == "string" ? n : void 0,
      };
    }
    ((l.setGroupProperty = f),
      (l.setGroupPropertyWithoutToast = g),
      (l.getActionString = h));
  },
  226,
);
