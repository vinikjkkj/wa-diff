__d(
  "WAWebOneToOneInviteEntryPoint",
  ["WAWebWamEnumCompanionInviteOriginType"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e ===
        o("WAWebWamEnumCompanionInviteOriginType").COMPANION_INVITE_ORIGIN_TYPE
          .CHATLIST_SEARCH
        ? "chatlist_search"
        : e ===
            o("WAWebWamEnumCompanionInviteOriginType")
              .COMPANION_INVITE_ORIGIN_TYPE.CONTACT_PICKER_LIST
          ? "contact_picker_list"
          : e ===
              o("WAWebWamEnumCompanionInviteOriginType")
                .COMPANION_INVITE_ORIGIN_TYPE.CONTACT_PICKER_SEARCH
            ? "contact_picker_search"
            : e ===
                o("WAWebWamEnumCompanionInviteOriginType")
                  .COMPANION_INVITE_ORIGIN_TYPE.CONTACT_EDIT_DRAWER
              ? "add_contact_form"
              : e ===
                    o("WAWebWamEnumCompanionInviteOriginType")
                      .COMPANION_INVITE_ORIGIN_TYPE.UNKNOWN ||
                  e ===
                    o("WAWebWamEnumCompanionInviteOriginType")
                      .COMPANION_INVITE_ORIGIN_TYPE
                      .GROUPS_CREATE_PARTICIPANT_SELECTOR ||
                  e ===
                    o("WAWebWamEnumCompanionInviteOriginType")
                      .COMPANION_INVITE_ORIGIN_TYPE
                      .GROUPS_ADD_PARTICIPANT_SELECTOR
                ? "unknown"
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
    }
    l.getOutContactMexEntryPoint = e;
  },
  98,
);
