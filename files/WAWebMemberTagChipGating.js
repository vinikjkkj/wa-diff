__d(
  "WAWebMemberTagChipGating",
  ["WAWebABProps", "WAWebGroupABProps", "WAWebWid", "WAWebWidToJid"],
  function (t, n, r, o, a, i, l) {
    var e = -1,
      s = 1;
    function u(e) {
      return m(e) === s;
    }
    function c(e) {
      return o("WAWebABProps").getABPropConfigValue(
        "member_tag_chip_on_contact_card_enabled",
      )
        ? !0
        : e != null &&
            r("WAWebWid").isGroup(e) &&
            o("WAWebGroupABProps").getGroupABPropConfigValue(
              o("WAWebWidToJid").widToGroupJid(e),
              "member_tag_chip_on_contact_card_group_level_enabled",
            );
    }
    function d(e) {
      return o("WAWebABProps").getABPropConfigValue(
        "member_tag_chip_on_preview_enabled",
      )
        ? !0
        : e != null &&
            r("WAWebWid").isGroup(e) &&
            o("WAWebGroupABProps").getGroupABPropConfigValue(
              o("WAWebWidToJid").widToGroupJid(e),
              "member_tag_chip_on_preview_group_level_enabled",
            );
    }
    function m(t) {
      var n = o("WAWebABProps").getABPropConfigValue(
        "member_tag_chip_on_bubble_version",
      );
      return n !== e
        ? n
        : t == null || !r("WAWebWid").isGroup(t)
          ? e
          : o("WAWebGroupABProps").getGroupABPropConfigValue(
              o("WAWebWidToJid").widToGroupJid(t),
              "member_tag_chip_on_bubble_version_group_level",
            );
    }
    ((l.isBubbleChipEnabled = u),
      (l.isContactCardChipEnabled = c),
      (l.isPreviewChipEnabled = d));
  },
  98,
);
