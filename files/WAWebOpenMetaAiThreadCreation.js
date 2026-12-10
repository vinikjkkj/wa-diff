__d(
  "WAWebOpenMetaAiThreadCreation",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotGating",
    "WAWebBotUtils",
    "WAWebMetaAiThreadChat",
    "WAWebMetaAiThreadCreationTos",
    "WAWebModalManager",
    "WAWebUserUtils",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = r("JSResourceForInteraction")(
        "WAWebMetaAiThreadCreationDialog.react",
      ).__setRef("WAWebOpenMetaAiThreadCreation");
    function d(e) {
      return (
        (o("WAWebBotUtils").isMetaAiBot(e) ||
          o("WAWebMetaAiThreadChat").isMetaAiThreadChat(e)) &&
        o("WAWebBotGating").isMetaAiThreadWebCreationEnabled()
      );
    }
    async function m(t) {
      if (!(o("WAWebUserUtils").getMaybeMeLidUser() == null || !d(t)))
        try {
          if (
            !(await o(
              "WAWebMetaAiThreadCreationTos",
            ).ensureMetaAiThreadCreationTos())
          )
            return;
          var n = await c.load();
          d(t) &&
            o("WAWebModalManager").ModalManager.open(
              u.jsx(n, { onClose: o("WAWebModalManager").closeModalManager }),
            );
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[meta-ai-thread-creation] dialog-load-failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("meta-ai-thread-creation-dialog-load-failed");
        }
    }
    ((l.canCreateMetaAiThreadFrom = d), (l.openMetaAiThreadCreation = m));
  },
  98,
);
