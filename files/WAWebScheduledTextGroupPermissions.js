__d(
  "WAWebScheduledTextGroupPermissions",
  ["WAWebApiChatCommon"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t;
      return e.isGroup()
        ? ((t = await o("WAWebApiChatCommon").getChatRecord(e)) == null
            ? void 0
            : t.isReadOnly) === !0
        : !1;
    }
    l.isScheduledTextGroupSendRestricted = e;
  },
  98,
);
