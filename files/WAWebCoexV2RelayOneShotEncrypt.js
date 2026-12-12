__d(
  "WAWebCoexV2RelayOneShotEncrypt",
  [
    "WALogger",
    "WAWebCoexV2BotWid",
    "WAWebEncryptMsgProtobuf",
    "WAWebHandleMsgError",
    "WAWebPostE2eMessageSendMetric",
    "WAWebSendMsgCommonApi",
    "WAWebSessionScope",
    "WAWebSharedPrekeyBundle",
    "WAWebSharedPrekeyBundleGating",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n = t.coexV2SelfHosted,
        a = t.editType,
        i = t.msg,
        l = t.msgProtobuf,
        s = t.retryCount,
        u = await o("WAWebSharedPrekeyBundle").getSharedPrekeyBundle(
          s > 0 &&
            !o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleEnabled(),
        ),
        c = u.keyInfo,
        d = {
          coexV2SelfHosted: n,
          editType: a,
          msg: i,
          retryCount: s,
          sessionScope: o("WAWebSessionScope").SessionScope.DEFAULT,
          to: o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID,
        };
      try {
        var m = await o(
          "WAWebSharedPrekeyBundle",
        ).encryptWithSharedPrekeyBundle({
          keyInfo: c,
          plaintext: o("WAWebSendMsgCommonApi").encodeAndPad(l),
          to: o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID,
        });
        return (
          o(
            "WAWebPostE2eMessageSendMetric",
          ).postSuccessDirectE2eMessageSendMetric(
            babelHelpers.extends({}, d, {
              isPq: o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(
                m.ciphertext,
              ),
              type: m.type,
            }),
          ),
          m
        );
      } catch (t) {
        throw (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] one-shot relay encryption failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          o(
            "WAWebPostE2eMessageSendMetric",
          ).postFailureDirectE2eMessageSendMetric(babelHelpers.extends({}, d)),
          t instanceof o("WAWebHandleMsgError").MessageValidationError
            ? t
            : r("err")(
                "[coexv2] one-shot relay encryption failed: " +
                  r("getErrorSafe")(t).message,
              )
        );
      }
    }
    function u() {
      return o("WAWebSharedPrekeyBundle").warmSharedPrekeyBundle();
    }
    async function c(e) {
      var t = e.forceFetch,
        n = e.plaintext,
        r =
          t &&
          !o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleEnabled(),
        a = r
          ? null
          : o("WAWebSharedPrekeyBundle").getUsableSharedPrekeyBundle(),
        i =
          a != null
            ? a
            : await o("WAWebSharedPrekeyBundle").getSharedPrekeyBundle(r),
        l = i.keyInfo;
      return o("WAWebSharedPrekeyBundle").encryptWithSharedPrekeyBundle({
        keyInfo: l,
        plaintext: n,
        to: o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID,
      });
    }
    ((l.encryptSimpleSignalOneShot = s),
      (l.warmCoexV2BotPrekeyBundle = u),
      (l.encryptForCoexV2Bot = c));
  },
  98,
);
