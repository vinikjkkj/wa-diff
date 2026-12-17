__d(
  "WAWebBorderlessMemberLabelChipGating",
  ["WAWebABProps", "WAWebGroupABProps", "WAWebWidToJid"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = -1,
      s = 1;
    function u(e) {
      return c(e) === s;
    }
    function c(t) {
      var n = o("WAWebABProps").getABPropConfigValue(
        "member_tag_chip_on_bubble_version",
      );
      return n !== e || t == null
        ? n
        : o("WAWebGroupABProps").getGroupABPropConfigValue(
            o("WAWebWidToJid").widToGroupJid(t),
            "member_tag_chip_on_bubble_version_group_level",
          );
    }
    l.isMemberLabelChipOnBubbleEnabled = u;
  },
  98,
);
