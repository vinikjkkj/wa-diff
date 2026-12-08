__d(
  "WAWebChatSendStarMsgsBridge",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebDBProcessMessage",
    "WAWebStarMessageSync",
    "WAWebSyncdCoreApi",
    "WAWebSyncdWamAppState",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = r("JSResourceForInteraction")(
        "WAWebNewsletterStarCountSender",
      ).__setRef("WAWebChatSendStarMsgsBridge");
    function d(e, t, n) {
      return p(t, n);
    }
    function m(e, t) {
      return p(e, !1);
    }
    async function p(t, n) {
      n || o("WAWebSyncdWamAppState").addUnsetActionCount(t.length);
      var a = await r("WAWebStarMessageSync").getStarMessageMutations(
          t.map(function (e) {
            return e.id;
          }),
          n,
        ),
        i = t.filter(function (e) {
          return e.star !== n && e.id.remote.isNewsletter();
        });
      return o("WAWebSyncdCoreApi")
        .lockForSync(
          ["message", "message-association"],
          a,
          function () {
            return n
              ? o("WAWebDBProcessMessage")
                  .starMessages(
                    t.map(function (e) {
                      return e.id.toString();
                    }),
                  )
                  .catch(function (t) {
                    throw (
                      o("WALogger")
                        .ERROR(
                          e ||
                            (e = babelHelpers.taggedTemplateLiteralLoose([
                              "star messages failed",
                            ])),
                        )
                        .verbose()
                        .sendLogs("star messages failed"),
                      r("err")("star messages failed")
                    );
                  })
              : o("WAWebDBProcessMessage")
                  .unstarMessages(
                    t.map(function (e) {
                      return e.id.toString();
                    }),
                  )
                  .catch(function (e) {
                    throw (
                      o("WALogger")
                        .ERROR(
                          s ||
                            (s = babelHelpers.taggedTemplateLiteralLoose([
                              "unstar messages failed",
                            ])),
                        )
                        .verbose()
                        .sendLogs("unstar messages failed"),
                      r("err")("unstar messages failed")
                    );
                  });
          },
          "setMessagesStarred",
        )
        .then(function () {
          i.length > 0 && _(i, n);
        });
    }
    function _(e, t) {
      c.load()
        .then(function (n) {
          return n.reportNewsletterStarCount(e, t);
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-star-count] reporting the stars count change failed",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        });
    }
    ((l.sendStarMsgs = d), (l.sendUnstarAll = m));
  },
  98,
);
