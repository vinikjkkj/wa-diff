__d(
  "WAWebMetaAiThreadCreationTos",
  [
    "WALogger",
    "WAWebBotDisclaimerManager",
    "WAWebBotFrontendUtils",
    "WAWebBotLogging",
    "WAWebBotTosIds",
    "WAWebModalManager",
    "WAWebNoop",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u() {
      try {
        var t = o("WAWebBotLogging").BotEntryPointType.Shortcut,
          n = o("WAWebBotTosIds").getApplicableBotNoticeId(t);
        if (!Number.isSafeInteger(n) || n <= 0) return !1;
        var a = [n]
          .concat(
            o("WAWebBotDisclaimerManager").getRelevantBotEntryPointNoticeIds(t),
          )
          .filter(function (e) {
            return Number.isSafeInteger(e) && e > 0;
          });
        if (
          a.some(function (e) {
            return o("WAWebBotDisclaimerManager").hasAcceptedTos(String(e));
          })
        )
          return !0;
        var i = await o("WAWebBotFrontendUtils").getMetaAiChat(),
          l = await c(i, n);
        return (
          l &&
          a.some(function (e) {
            return o("WAWebBotDisclaimerManager").hasAcceptedTos(String(e));
          })
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Meta AI thread creation consent could not be confirmed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("meta-ai-thread-creation-tos-failed"),
          !1
        );
      }
    }
    function c(e, t) {
      return new Promise(function (n) {
        var a = !1,
          i = !1,
          l = r("WAWebNoop"),
          u = function (t) {
            ((i = !0), l(), n(t));
          },
          c = function (t) {
            i ||
              (t === "tos-prompt-shown" || t === "tos-legacy-start"
                ? (l(),
                  (l = m(function () {
                    return u(!0);
                  })))
                : d(t) && ((a = !0), u(!1)));
          };
        o("WAWebBotDisclaimerManager")
          .enterBotTosFlow({
            chat: e,
            noticeId: String(t),
            botEntryPoint: o("WAWebBotLogging").BotEntryPointType.Shortcut,
            wamEntryPoint: o("WAWebBotLogging").getWamBotEntryPoint(
              o("WAWebBotLogging").BotEntryPointType.Shortcut,
            ),
            onStage: c,
          })
          .then(
            function () {
              return u(!0);
            },
            function (e) {
              (!a &&
                e !== o("WAWebBotDisclaimerManager").TOS_DID_NOT_ACCEPT_ERROR &&
                e !==
                  o("WAWebBotDisclaimerManager")
                    .TOS_ACCEPTANCE_NOT_SUPPORTED_ERROR &&
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "Meta AI thread creation consent flow failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("meta-ai-thread-creation-tos-flow-failed"),
                u(!1));
            },
          );
      });
    }
    function d(e) {
      return (
        e === "tos-dismissed" ||
        e === "tos-dismissed-nonblocking" ||
        e === "tos-unsupported"
      );
    }
    function m(e) {
      return (
        o("WAWebModalManager").ModalManager.on("close_modal", e),
        function () {
          o("WAWebModalManager").ModalManager.off("close_modal", e);
        }
      );
    }
    l.ensureMetaAiThreadCreationTos = u;
  },
  98,
);
