__d(
  "WAWebMentionDisplayName",
  [
    "WAWebChatContactUtils",
    "WAWebElevatedPushNamesFlag",
    "WAWebMiscGatingUtils",
    "WAWebWamEnumOppositeVisibleIdentificationType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return o("WAWebMiscGatingUtils").isDropLastNameEnabled() && e != null;
    }
    function s(e) {
      var t = e.displayName,
        n = e.displayNameType,
        r = e.formattedName,
        a = e.formattedUsernameOrPhone,
        i = e.notifyName;
      return o("WAWebElevatedPushNamesFlag").pushNameCanBeUsedFor({
        formattedName: r,
        formattedUsernameOrPhone: a,
        notifyName: i,
      })
        ? {
            ariaLabel: o("WAWebChatContactUtils")
              .getAccessibleNotifyName(i)
              .toString(),
            isPlaceholder: !1,
            text: o("WAWebChatContactUtils")
              .getFormattedNotifyName(i, !1)
              .toString(),
          }
        : {
            isPlaceholder:
              n ===
              o("WAWebWamEnumOppositeVisibleIdentificationType")
                .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PLACEHOLDER,
            text: t,
          };
    }
    function u(e) {
      var t = e.displayName,
        n = e.displayNameType,
        r = e.shortName,
        a = e.useShortName;
      return a
        ? { isPlaceholder: !1, text: r }
        : {
            isPlaceholder:
              n ===
              o("WAWebWamEnumOppositeVisibleIdentificationType")
                .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PLACEHOLDER,
            text: t,
          };
    }
    ((l.usesShortNameMentions = e),
      (l.getTextMentionDisplayName = s),
      (l.getShortNameMentionDisplayName = u));
  },
  98,
);
