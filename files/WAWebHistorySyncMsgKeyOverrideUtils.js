__d(
  "WAWebHistorySyncMsgKeyOverrideUtils",
  ["WALogger", "WAWebMsgKey"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, n, a) {
      var i = t.id;
      if (i.remote.equals(n)) return t;
      if (a) {
        var l, s, u;
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] msgKey remote!=chatId type=",
                " sub=",
                " kind=",
                "",
              ])),
            (l = t.type) != null ? l : "unknown",
            (s = t.subtype) != null ? s : "unknown",
            (u = t.kind) != null ? u : "unknown",
          )
          .sendLogs("history-sync-override-msg-key");
      }
      var c = new (r("WAWebMsgKey"))({
        fromMe: i.fromMe,
        remote: n,
        id: i.id,
        participant: i.participant,
      });
      return babelHelpers.extends(
        {},
        t,
        { id: c },
        t.carouselCardsParsed != null
          ? {
              carouselCardsParsed: t.carouselCardsParsed.map(function (e) {
                return babelHelpers.extends({}, e, {
                  id: new (r("WAWebMsgKey"))({
                    fromMe: e.id.fromMe,
                    remote: n,
                    id: e.id.id,
                    participant: e.id.participant,
                  }),
                  parentMsgId: c,
                });
              }),
            }
          : void 0,
      );
    }
    l.maybeOverrideMsgKeyRemoteWithChatId = s;
  },
  98,
);
