__d(
  "WAWebMessageAuthorClick",
  ["WAWebGroupMetadataTypeUtils", "WAWebGroupType"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.disableClick,
        n = e.isBotFutureproofPlaceholder,
        r = e.isPhoneNumberForceMasked,
        o = !!t || r === !0;
      return { isClickDisabled: o, isInteractionDisabled: o || n };
    }
    function s(e, t) {
      return (
        (e == null ? void 0 : e.isLid()) === !0 &&
        o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(
          t == null ? void 0 : t.groupMetadata,
        ) === o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
      );
    }
    ((l.getAuthorClickDisabled = e),
      (l.isLinkedAnnouncementGroupLidAuthor = s));
  },
  98,
);
