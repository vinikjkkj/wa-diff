__d(
  "WAWebGroupMetaConfigUnit",
  ["WAWebJidToWid", "WAWebLogLineSanitizer"],
  function (t, n, r, o, a, i, l) {
    var e = 6;
    function s(e) {
      return o("WAWebLogLineSanitizer").sanitizeLine(
        o("WAWebJidToWid").groupJidToWid(e).toLogString(),
      );
    }
    function u(e) {
      var t = String(e).split("@"),
        n = t[0];
      return n;
    }
    ((l.META_CONFIG_GROUP_UNIT_TYPE = e),
      (l.groupMetaConfigLogId = s),
      (l.toMetaConfigGroupUnitId = u));
  },
  98,
);
