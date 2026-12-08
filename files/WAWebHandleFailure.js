__d(
  "WAWebHandleFailure",
  [
    "WAComms",
    "WADeprecatedWapParser",
    "WALogger",
    "WAWebAppCommsCloseReason",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebChatdLoginIdentity",
    "WAWebChatdLoginOutcomeCounters",
    "WAWebCoreActionsODS",
    "WAWebE2ETestPairingConstants",
    "WAWebFailureErrorCodes",
    "WAWebJestE2ELogUtils",
    "WAWebLocalStorage",
    "WAWebLogoutReasonConstants",
    "WAWebODS",
    "WAWebSocketModel",
    "WAWebUpdaterPlatforms",
    "WAWebUpdaterVersion",
    "WAWebWamPlatform",
    "err",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h = new Set([
        (g = o("WAWebFailureErrorCodes")).FAILURE_REASON.REASON_GENERIC_FAILURE,
        g.FAILURE_REASON.REASON_NOT_AUTHORIZED,
        g.FAILURE_REASON.REASON_TEMP_BANNED,
        g.FAILURE_REASON.REASON_LOCKED,
        g.FAILURE_REASON.REASON_CLIENT_TOO_OLD,
        g.FAILURE_REASON.REASON_BANNED,
        g.FAILURE_REASON.REASON_BAD_USER_AGENT,
      ]),
      y = new (r("WADeprecatedWapParser"))("failureParser", function (e) {
        return (
          e.assertTag("failure"),
          {
            reason: e.attrInt("reason", 400, 599),
            location: e.attrString("location"),
            code: e.maybeAttrInt("code"),
            expire: e.maybeAttrInt("expire"),
            message: e.maybeAttrString("message"),
            url: e.maybeAttrString("url"),
            logoutMessageHeader: e.maybeAttrString("logout_message_header"),
            logoutMessageSubtext: e.maybeAttrString("logout_message_subtext"),
            logoutMessageLocale: e.maybeAttrString("logout_message_locale"),
          }
        );
      });
    async function C(t) {
      r("gkx")("26256") &&
        (o("WAWebJestE2ELogUtils").maybeLogToJestE2eJSConsole(
          "received failure stanza, " + t.toString(),
        ),
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").removeItem(
            o("WAWebE2ETestPairingConstants").PAIRING_ATTEMPT_ONGOING_KEY,
          ));
      var n = y.parse(t);
      if (n.error)
        return (
          o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " parsing ",
                "",
              ])),
            n.error.toString(),
            t.toString(),
          ),
          Promise.reject(n.error)
        );
      if (
        (b(n.success.reason),
        !o("WAWebChatdLoginIdentity").maybeFallBackToPnLogin(n.success.reason))
      )
        switch (n.success.reason) {
          case o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_LOCKED:
            await v(n.success);
            break;
          case o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_NOT_AUTHORIZED:
          case o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_BANNED:
            (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "received failure stanza, reason: ",
                  ", logging out",
                ])),
              n.success.reason,
            ),
              o("WAWebCoreActionsODS").isPageLoadComplete() ||
                o("WAWebCoreActionsODS").logPageLoadErrorForcedLogout(),
              r("justknobx")._("4751") &&
                o("WAComms").stopComms(
                  o("WAWebAppCommsCloseReason").AppCommsCloseReason
                    .ClientFailureNotAuthorized,
                ),
              await o("WAWebSocketModel").Socket.clearCredentialsAndStoredData(
                void 0,
                null,
                "failure_stanza",
              ),
              o("WAWebBackendEventBus").BackendEventBus.triggerLogout());
            break;
          case o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_CLIENT_TOO_OLD:
          case o("WAWebFailureErrorCodes").FAILURE_REASON
            .REASON_BAD_USER_AGENT: {
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "Client outdated/bad user agent, updating app",
                ])),
            );
            var a = o("WAWebUpdaterVersion").SANITIZED_VERSION_STR,
              i = o("WAWebUpdaterPlatforms").PLATFORMS[
                o("WAWebWamPlatform").getWamPlatform()
              ];
            (o("WAWebBackendApi").frontendFireAndForget("forceAppUpdate", {
              version: i === "web" ? a : null,
              belowSoft: !1,
              belowHard: 0,
            }),
              o("WAComms").stopComms(
                o("WAWebAppCommsCloseReason").AppCommsCloseReason
                  .ClientFailureClientTooOld,
              ));
            break;
          }
          case o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_TEMP_BANNED: {
            var l = n.success,
              _ = l.code,
              f = l.expire,
              g = l.message,
              h = l.url;
            if (_ != null && f != null)
              o("WAWebBackendEventBus").BackendEventBus.triggerTemporaryBan({
                banned: !0,
                code: _,
                message: g,
                url: h,
                expire: f,
              });
            else
              throw (
                o("WALogger").ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "Incorrect temporary ban data ",
                      " ",
                      "",
                    ])),
                  _,
                  f,
                ),
                r("err")("handleFailure: wrong temp ban data")
              );
            break;
          }
          case o("WAWebFailureErrorCodes").FAILURE_REASON
            .REASON_GENERIC_FAILURE:
          case o("WAWebFailureErrorCodes").FAILURE_REASON
            .REASON_INTERNAL_SERVER_ERROR:
          case o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_EXPERIMENTAL:
            o("WALogger").WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "handleFailure: got failure code ",
                  "",
                ])),
              n.success.reason,
            );
            break;
          case o("WAWebFailureErrorCodes").FAILURE_REASON
            .REASON_SERVICE_UNAVAILABLE:
            (o("WALogger").WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "handleFailure: got failure code ",
                  "",
                ])),
              n.success.reason,
            ),
              o(
                "WAWebBackendEventBus",
              ).BackendEventBus.triggerServiceUnavailable(),
              o("WAWebCoreActionsODS").isPageLoadComplete() ||
                (o("WAWebCoreActionsODS").logPageLoadError(),
                r("WAWebODS").incr("web.page_load.error.service_unavailable")));
            break;
          default:
            return (
              o("WALogger").WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "failure reason ",
                    " not implemented yet",
                  ])),
                n.success.reason,
              ),
              Promise.reject(
                r("err")(
                  "failure reason " + n.success.reason + " not implemented yet",
                ),
              )
            );
        }
    }
    function b(e) {
      if (h.has(e)) {
        var t = (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.decidedByGk === !0 &&
            e.usedLid === !0
          )
            return "chatd-login-refused-first-lid";
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.decidedByGk === !0 &&
            e.usedLid === !1
          )
            return "chatd-login-refused-first-pn";
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.decidedByGk === !1 &&
            e.usedLid === !0
          )
            return "chatd-login-refused-lid";
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.decidedByGk === !1 &&
            e.usedLid === !1
          )
            return "chatd-login-refused-pn";
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })({
          decidedByGk: o(
            "WAWebChatdLoginIdentity",
          ).wasLastChatdLoginDecidedByGk(),
          usedLid: o("WAWebChatdLoginIdentity").didLastChatdLoginUseLid(),
        });
        (o("WALogger")
          .LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[comms] chatd refused the login (",
                ") with failure ",
                "",
              ])),
            t,
            e,
          )
          .sendLogs(t),
          o("WAWebChatdLoginOutcomeCounters").countChatdLoginRefused());
      }
    }
    async function v(e) {
      var t = e.logoutMessageHeader,
        n = e.logoutMessageLocale,
        a = e.logoutMessageSubtext,
        i = e.reason;
      (o("WALogger").LOG(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose([
            "received failure stanza, reason: ",
            ", logging out",
          ])),
        i,
      ),
        o("WAWebCoreActionsODS").isPageLoadComplete() ||
          o("WAWebCoreActionsODS").logPageLoadErrorForcedLogout());
      var l = null,
        s = await o("WAWebBackendApi").frontendSendAndReceive(
          "getNormalizedLocale",
          void 0,
        );
      (n === s &&
        (t != null || a != null) &&
        (l = { logoutMessageHeader: t, logoutMessageSubtext: a }),
        r("justknobx")._("4751") &&
          o("WAComms").stopComms(
            o("WAWebAppCommsCloseReason").AppCommsCloseReason
              .ClientFailureAccountLocked,
          ),
        await o("WAWebSocketModel").Socket.clearCredentialsAndStoredData(
          o("WAWebLogoutReasonConstants").LogoutReason.AccountLocked,
          l,
          "failure_stanza",
        ),
        o("WAWebBackendEventBus").BackendEventBus.triggerLogout());
    }
    l.default = C;
  },
  98,
);
