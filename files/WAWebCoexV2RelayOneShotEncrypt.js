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
        i = t.metricParams,
        l = i.destination,
        s = i.receiverDevice,
        u = t.msg,
        c = t.msgProtobuf,
        d = t.retryCount,
        m = await o("WAWebSharedPrekeyBundle").getSharedPrekeyBundle(
          d > 0 &&
            !o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleEnabled(),
        ),
        p = m.keyInfo,
        _ = {
          coexV2SelfHosted: n,
          editType: a,
          msg: u,
          receiverDevice: s,
          retryCount: d,
          sessionScope: o("WAWebSessionScope").SessionScope.DEFAULT,
          to: l,
        };
      try {
        var f = await o(
          "WAWebSharedPrekeyBundle",
        ).encryptWithSharedPrekeyBundle({
          keyInfo: p,
          plaintext: o("WAWebSendMsgCommonApi").encodeAndPad(c),
          to: o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID,
        });
        return (
          o(
            "WAWebPostE2eMessageSendMetric",
          ).postSuccessDirectE2eMessageSendMetric(
            babelHelpers.extends({}, _, {
              isPq: o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(
                f.ciphertext,
              ),
              type: f.type,
            }),
          ),
          f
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
          ).postFailureDirectE2eMessageSendMetric(babelHelpers.extends({}, _)),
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
