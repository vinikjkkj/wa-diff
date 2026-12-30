__d(
  "WAWebChatAssignmentLogEvents",
  [
    "WAWebABProps",
    "WAWebAgentCollection",
    "WAWebChatAssignmentGatingUtils",
    "WAWebChatAssignmentLogEvents.flow",
    "WAWebChatCollection",
    "WAWebChatFlowTypes",
    "WAWebFrontendChatGetters",
    "WAWebMdChatAssignmentSecondaryActionWamEvent",
    "WAWebMdChatAssignmentWamEvent",
    "WAWebMiscBrowserUtils",
    "WAWebUserUtils",
    "WAWebWamEnumChatAssignmentActionType",
    "WAWebWamEnumChatAssignmentChatType",
    "WAWebWamEnumChatAssignmentEntryPointType",
    "WAWebWamEnumMdChatAssignmentAssignmentType",
    "WAWebWamEnumMdChatAssignmentSecondaryActionType",
    "WAWebWamEnumMdChatAssignmentSourceType",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = o("WAWebUserUtils")
        .getMeDevicePnOrThrow_DO_NOT_USE()
        .getDeviceId();
      return o("WAWebAgentCollection")
        .AgentCollection.getModelsArray()
        .find(function (t) {
          return t.deviceId === e;
        });
    }
    function s(t, n) {
      var a,
        i,
        l = e(),
        s = o("WAWebABProps").getABPropConfigValue(
          "smb_md_agent_chat_assignment_system_messages_logging_v2_enabled",
        );
      return (
        s || delete n.mdChatAssignmentSecondaryActionAssignmentType,
        new (o(
          "WAWebMdChatAssignmentSecondaryActionWamEvent",
        ).MdChatAssignmentSecondaryActionWamEvent)(
          babelHelpers.extends(
            {
              mdChatAssignmentSecondaryActionAgentId:
                (a = l == null ? void 0 : l.id) != null ? a : "",
              mdChatAssignmentSecondaryActionBrowserId: r(
                "WAWebMiscBrowserUtils",
              ).persistentExpiringId(),
              mdChatAssignmentSecondaryActionChatType:
                t == null ? void 0 : t.getMdChatAssignmentChatType(),
              mdChatAssignmentSecondaryActionMdId:
                (i = l == null ? void 0 : l.deviceId) != null ? i : -1,
            },
            n,
          ),
        )
      );
    }
    function u(e) {
      o("WAWebChatAssignmentGatingUtils").chatAssignmentEnabled() &&
        s(e, {
          mdChatAssignmentSecondaryActionSource: o(
            "WAWebWamEnumMdChatAssignmentSourceType",
          ).MD_CHAT_ASSIGNMENT_SOURCE_TYPE.NONE,
          mdChatAssignmentSecondaryActionType: o(
            "WAWebWamEnumMdChatAssignmentSecondaryActionType",
          ).MD_CHAT_ASSIGNMENT_SECONDARY_ACTION_TYPE.ACTION_TOOLTIP_SHOWN,
        }).commit();
    }
    function c(e) {
      o("WAWebChatAssignmentGatingUtils").chatAssignmentEnabled() &&
        s(e, {
          mdChatAssignmentSecondaryActionAssignmentType:
            e.assignedAgent == null
              ? o("WAWebWamEnumMdChatAssignmentAssignmentType")
                  .MD_CHAT_ASSIGNMENT_ASSIGNMENT_TYPE.ASSIGNED
              : o("WAWebWamEnumMdChatAssignmentAssignmentType")
                  .MD_CHAT_ASSIGNMENT_ASSIGNMENT_TYPE.UNASSIGNED,
          mdChatAssignmentSecondaryActionSource: o(
            "WAWebWamEnumMdChatAssignmentSourceType",
          ).MD_CHAT_ASSIGNMENT_SOURCE_TYPE.BOOTSTRAP,
          mdChatAssignmentSecondaryActionType: o(
            "WAWebWamEnumMdChatAssignmentSecondaryActionType",
          ).MD_CHAT_ASSIGNMENT_SECONDARY_ACTION_TYPE
            .ACTION_SYSTEM_MESSAGE_ADDED_TO_CHAT_HISTORY,
        }).commit();
    }
    function d(e) {
      o("WAWebChatAssignmentGatingUtils").chatAssignmentEnabled() &&
        s(e, {
          mdChatAssignmentSecondaryActionAssignmentType:
            e.assignedAgent == null
              ? o("WAWebWamEnumMdChatAssignmentAssignmentType")
                  .MD_CHAT_ASSIGNMENT_ASSIGNMENT_TYPE.ASSIGNED
              : o("WAWebWamEnumMdChatAssignmentAssignmentType")
                  .MD_CHAT_ASSIGNMENT_ASSIGNMENT_TYPE.UNASSIGNED,
          mdChatAssignmentSecondaryActionSource: o(
            "WAWebWamEnumMdChatAssignmentSourceType",
          ).MD_CHAT_ASSIGNMENT_SOURCE_TYPE.NONE,
          mdChatAssignmentSecondaryActionType: o(
            "WAWebWamEnumMdChatAssignmentSecondaryActionType",
          ).MD_CHAT_ASSIGNMENT_SECONDARY_ACTION_TYPE
            .ACTION_SYSTEM_MESSAGE_CREATION_ERROR,
        }).commit();
    }
    function m(e) {
      if (o("WAWebChatAssignmentGatingUtils").chatAssignmentEnabled()) {
        var t = o("WAWebChatCollection").ChatCollection.get(e);
        t != null &&
          s(t, {
            mdChatAssignmentSecondaryActionSource: o(
              "WAWebWamEnumMdChatAssignmentSourceType",
            ).MD_CHAT_ASSIGNMENT_SOURCE_TYPE.NONE,
            mdChatAssignmentSecondaryActionType: o(
              "WAWebWamEnumMdChatAssignmentSecondaryActionType",
            ).MD_CHAT_ASSIGNMENT_SECONDARY_ACTION_TYPE
              .ACTION_CHAT_STATUS_TICKER_SHOWN,
          }).commit();
      }
    }
    function p(t) {
      var n,
        a,
        i,
        l = t.assigneeId,
        s = t.chat,
        u = t.props,
        c = e(),
        d = o("WAWebAgentCollection").AgentCollection.get(l),
        m = o("WAWebUserUtils").getMeDevicePnOrThrow_DO_NOT_USE().getDeviceId(),
        p = l === (c == null ? void 0 : c.id);
      return new (o("WAWebMdChatAssignmentWamEvent").MdChatAssignmentWamEvent)(
        babelHelpers.extends(
          {
            assignerAgentId: (n = c == null ? void 0 : c.id) != null ? n : "",
            assignerBrowserId: r(
              "WAWebMiscBrowserUtils",
            ).persistentExpiringId(),
            assignerMdId: m,
            chatAssignmentAgentId:
              (a = d == null ? void 0 : d.id) != null ? a : "",
            chatAssignmentBrowserId: p
              ? r("WAWebMiscBrowserUtils").persistentExpiringId()
              : "",
            chatAssignmentChatType: g(s),
            chatAssignmentMdId:
              (i = d == null ? void 0 : d.deviceId) != null ? i : -1,
          },
          u,
        ),
      );
    }
    function _(e) {
      return e ===
        o("WAWebChatAssignmentLogEvents.flow").ChatAssignmentEntryPointType
          .MULTI_SELECT
        ? o("WAWebWamEnumChatAssignmentEntryPointType")
            .CHAT_ASSIGNMENT_ENTRY_POINT_TYPE.MULTI_SELECT
        : e ===
            o("WAWebChatAssignmentLogEvents.flow").ChatAssignmentEntryPointType
              .SYSTEM_MESSAGE
          ? o("WAWebWamEnumChatAssignmentEntryPointType")
              .CHAT_ASSIGNMENT_ENTRY_POINT_TYPE.SYSTEM_MESSAGE
          : e ===
              o("WAWebChatAssignmentLogEvents.flow")
                .ChatAssignmentEntryPointType.CONVERSATION_MENU
            ? o("WAWebWamEnumChatAssignmentEntryPointType")
                .CHAT_ASSIGNMENT_ENTRY_POINT_TYPE.CONVERSATION_OVERFLOW_MENU
            : e ===
                o("WAWebChatAssignmentLogEvents.flow")
                  .ChatAssignmentEntryPointType.CONTACT_INFO_SCREEN
              ? o("WAWebWamEnumChatAssignmentEntryPointType")
                  .CHAT_ASSIGNMENT_ENTRY_POINT_TYPE.CONTACT_INFO_SCREEN
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function f(e, t, n, r, a) {
      if (o("WAWebChatAssignmentGatingUtils").chatAssignmentEnabled()) {
        var i;
        (t === ""
          ? (i = o("WAWebWamEnumChatAssignmentActionType")
              .CHAT_ASSIGNMENT_ACTION_TYPE.ACTION_UNASSIGNED)
          : n
            ? (i = o("WAWebWamEnumChatAssignmentActionType")
                .CHAT_ASSIGNMENT_ACTION_TYPE.ACTION_REASSIGNED)
            : (i = o("WAWebWamEnumChatAssignmentActionType")
                .CHAT_ASSIGNMENT_ACTION_TYPE.ACTION_ASSIGNED),
          p({
            assigneeId: t,
            chat: e,
            props: {
              chatAssignmentAction: i,
              chatAssignmentEntryPoint: _(r),
              chatsCnt: a,
            },
          }).commit());
      }
    }
    function g(e) {
      var t = o("WAWebFrontendChatGetters").getKind(e);
      if (t == null) {
        var n = new TypeError("Invalid Chat.kind " + String(t));
        throw (n.stack, n);
      }
      return t === o("WAWebChatFlowTypes").ChatKindType.Chat
        ? o("WAWebWamEnumChatAssignmentChatType").CHAT_ASSIGNMENT_CHAT_TYPE
            .INDIVIDUAL
        : t === o("WAWebChatFlowTypes").ChatKindType.Group
          ? o("WAWebWamEnumChatAssignmentChatType").CHAT_ASSIGNMENT_CHAT_TYPE
              .GROUP
          : t === o("WAWebChatFlowTypes").ChatKindType.Broadcast ||
              t === o("WAWebChatFlowTypes").ChatKindType.Community
            ? o("WAWebWamEnumChatAssignmentChatType").CHAT_ASSIGNMENT_CHAT_TYPE
                .COMMUNITY
            : t === o("WAWebChatFlowTypes").ChatKindType.Newsletter
              ? o("WAWebWamEnumChatAssignmentChatType")
                  .CHAT_ASSIGNMENT_CHAT_TYPE.CHANNEL
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    ((l.logNuxShown = u),
      (l.logSystemMessageGeneratedFromCompanion = c),
      (l.logSystemMessageFailedToGenerate = d),
      (l.logChatStatusTickerShown = m),
      (l.logChatAssignment = f));
  },
  98,
);
