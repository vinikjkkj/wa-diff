__d(
  "WAWebSharableEventOnboardingNux",
  [
    "WALogger",
    "WAWebNux",
    "WAWebNuxAction",
    "WAWebUserPrefsNuxPreferences",
    "WAWebWamEnumEventV2CreationEntryPoint",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = {
        chat: (s = o("WAWebNux")).NUX.SHARABLE_EVENTS_ONBOARDING_CHAT,
        generic: s.NUX.SHARABLE_EVENTS_ONBOARDING_GENERIC,
      },
      c = {
        chat: s.NUX.SHARABLE_SCHEDULED_CALL_ONBOARDING_CHAT,
        generic: s.NUX.SHARABLE_SCHEDULED_CALL_ONBOARDING_GENERIC,
      };
    function d(e, t) {
      if (t == null) return null;
      var n = e ? c : u;
      return o("WAWebUserPrefsNuxPreferences").shouldShowNUX(n.chat)
        ? p(t)
          ? n.chat
          : o("WAWebUserPrefsNuxPreferences").shouldShowNUX(n.generic)
            ? n.generic
            : null
        : null;
    }
    function m(t) {
      return o("WAWebNuxAction")
        .viewNux(t)
        .catch(function (n) {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[sharable_event][onboarding-nux] failed to sync ack for ",
                ": ",
                "",
              ])),
            t,
            r("getErrorSafe")(n).message,
          );
        });
    }
    function p(e) {
      return e ===
        o("WAWebWamEnumEventV2CreationEntryPoint").EVENT_V2_CREATION_ENTRY_POINT
          .INDIVIDUAL_CHAT_ATTACHMENT_TRAY ||
        e ===
          o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.GROUP_CHAT_ATTACHMENT_TRAY ||
        e ===
          o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.INDIVIDUAL_CHAT_DATE_DETECTOR ||
        e ===
          o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.GROUP_CHAT_DATE_DETECTOR ||
        e ===
          o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.SCHEDULED_CALL_GROUP_CHAT ||
        e ===
          o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.SCHEDULED_CALL_INDIVIDUAL_CHAT ||
        e ===
          o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.SCHEDULED_CALL_GROUP_INFO
        ? !0
        : e ===
              o("WAWebWamEnumEventV2CreationEntryPoint")
                .EVENT_V2_CREATION_ENTRY_POINT.EVENTS_LIST_PAGE ||
            e ===
              o("WAWebWamEnumEventV2CreationEntryPoint")
                .EVENT_V2_CREATION_ENTRY_POINT.NEW_CHAT ||
            e ===
              o("WAWebWamEnumEventV2CreationEntryPoint")
                .EVENT_V2_CREATION_ENTRY_POINT.SCHEDULED_CALL_LIST ||
            e ===
              o("WAWebWamEnumEventV2CreationEntryPoint")
                .EVENT_V2_CREATION_ENTRY_POINT
                .SCHEDULED_CALL_CALLS_TAB_H_SCROLL ||
            e ===
              o("WAWebWamEnumEventV2CreationEntryPoint")
                .EVENT_V2_CREATION_ENTRY_POINT.SCHEDULED_CALL_NEW_CALL_PICKER ||
            e ===
              o("WAWebWamEnumEventV2CreationEntryPoint")
                .EVENT_V2_CREATION_ENTRY_POINT.DUPLICATE_EVENT ||
            e ===
              o("WAWebWamEnumEventV2CreationEntryPoint")
                .EVENT_V2_CREATION_ENTRY_POINT.INTRO_PANEL_CARD ||
            e ===
              o("WAWebWamEnumEventV2CreationEntryPoint")
                .EVENT_V2_CREATION_ENTRY_POINT.INTRO_PANEL_TILE
          ? !1
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    ((l.getSharableEventOnboardingNuxKey = d),
      (l.acknowledgeSharableEventOnboardingNux = m));
  },
  98,
);
