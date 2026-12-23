__d(
  "WAWebWorkBotIncomingMessage",
  ["WALogger", "WAWebWorkTransportBot"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      return t.equals(o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID)
        ? (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "shouldDropWorkBotMessage: dropping a Work transport bot message",
              ])),
          ),
          !0)
        : !1;
    }
    l.shouldDropWorkBotMessage = s;
  },
  98,
);
