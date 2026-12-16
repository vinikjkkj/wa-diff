__d(
  "WAWebMuseSharedHistoryPrivacyNoticeTriggers",
  ["JSResourceForInteraction", "WALogger", "WAWebMsgType", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebMuseSharedHistoryPrivacyNotice",
      ).__setRef("WAWebMuseSharedHistoryPrivacyNoticeTriggers");
    async function u(e) {
      var t = await c(e);
      await (t == null ? void 0 : t.insertMuseSharedHistoryPrivacyNotices(e));
    }
    async function c(t) {
      if (
        !t.some(function (e) {
          return e.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_NOTICE;
        })
      )
        return null;
      try {
        return await s.load();
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[groupAgentPrivacyNotice] privacy notice module did not load",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-agent-privacy-notice-load-failed"),
          null
        );
      }
    }
    l.insertMuseSharedHistoryPrivacyNotices = u;
  },
  98,
);
