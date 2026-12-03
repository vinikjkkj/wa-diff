__d(
  "WAWebPlayChatListInstantsActionLoadable",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebInstantViewerLoadable",
    "WAWebLazyLoadedRetriable",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebPlayChatListInstantsAction",
        )
          .__setRef("WAWebPlayChatListInstantsActionLoadable")
          .load();
        return e.playChatListInstants;
      }, "PlayChatListInstantsAction"),
      c = async function () {
        o("WAWebInstantViewerLoadable").preloadInstantViewer();
        var t;
        try {
          t = await u();
        } catch (t) {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[instants] chat-list Zap player failed to load",
              ])),
          );
          return;
        }
        return t.apply(void 0, arguments);
      };
    function d() {
      u().catch(function (e) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[instants] chat-list Zap player preload failed, pressing the pill loads it again",
            ])),
        );
      });
    }
    ((l.playChatListInstantsLoadable = c), (l.preloadPlayChatListInstants = d));
  },
  98,
);
