__d(
  "WAWebScheduledTextGroupPermissions",
  [
    "WAWebApiChatCommon",
    "WAWebDBGroupsGroupMetadata",
    "WAWebDBParticipantTypes",
    "WAWebSchemaParticipant",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t;
      if (!e.isGroup()) return !1;
      var n = await Promise.all([
          o("WAWebApiChatCommon").getChatRecord(e),
          o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e),
        ]),
        r = n[0],
        a = n[1];
      if ((r == null ? void 0 : r.isReadOnly) === !0) return !0;
      if ((a == null ? void 0 : a.announce) !== !0) return !1;
      var i = await o("WAWebSchemaParticipant")
        .getParticipantTable()
        .get(e.toString());
      if (
        i == null ||
        i.staleType === o("WAWebDBParticipantTypes").STALE_TYPES.PARTICIPANT
      )
        return !1;
      var l = [].concat(i.admins, (t = i.superAdmins) != null ? t : []);
      return !l.some(o("WAWebUserUtils").isSerializedWidMe);
    }
    l.isScheduledTextGroupSendRestricted = e;
  },
  98,
);
