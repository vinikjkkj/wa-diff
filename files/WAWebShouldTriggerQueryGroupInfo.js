__d(
  "WAWebShouldTriggerQueryGroupInfo",
  ["WAWebSchemaGroupMetadata", "justknobx"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.disableForCAGs,
        n = e.groupWid,
        a = await o("WAWebSchemaGroupMetadata")
          .getGroupMetadataTable()
          .get(n.toString());
      if (a == null) return !1;
      var i = (a == null ? void 0 : a.defaultSubgroup) === !0;
      return i && t
        ? !1
        : r("justknobx")._("3188")
          ? a.isLidAddressingMode !== !0
          : e.isLidAddressingMode != null &&
            !!e.isLidAddressingMode != !!a.isLidAddressingMode;
    }
    l.shouldTriggerQueryGroupInfo = e;
  },
  98,
);
