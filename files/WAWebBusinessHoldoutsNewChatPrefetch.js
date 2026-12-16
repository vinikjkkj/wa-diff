__d(
  "WAWebBusinessHoldoutsNewChatPrefetch",
  ["JSResourceForInteraction", "WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = ["FMX_BUSINESS", "AMP_BUSINESS"],
      u = r("JSResourceForInteraction")("WAWebBusinessHoldouts").__setRef(
        "WAWebBusinessHoldoutsNewChatPrefetch",
      );
    async function c(t) {
      var n;
      try {
        n = await u.load();
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[biz-holdouts] loading the new-chat prefetch failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("biz-holdouts-new-chat-prefetch-load-failed");
        return;
      }
      s.forEach(function (e) {
        return n.prefetch(e, [t]);
      });
    }
    l.prefetchBusinessHoldoutsForNewChat = c;
  },
  98,
);
