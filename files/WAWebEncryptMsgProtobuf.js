__d(
  "WAWebEncryptMsgProtobuf",
  [
    "WALogger",
    "WAWebBackendJobs.flow",
    "WAWebBackendJobsCommon",
    "WAWebE2eMessageSendWamEvent",
    "WAWebHandleMsgError",
    "WAWebMsgGetters",
    "WAWebPostE2eMessageSendMetric",
    "WAWebSendMsgCommonApi",
    "WAWebSharedPrekeyBundle",
    "WAWebSignal",
    "WAWebSignalE2eFailureReason",
    "WAWebSignalSessionApi",
    "WAWebUserUtils",
    "WAWebWamAddressingModeUtils",
    "WAWebWamBotProfile",
    "WAWebWamEnumE2eDestination",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWamEnumEditType",
    "WAWebWamMsgUtils",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    async function m(t, n, a, i, l, u, c, d) {
      (l === void 0 && (l = o("WAWebWamEnumEditType").EDIT_TYPE.NOT_EDITED),
        c === void 0 && (c = !1));
      var m = t.isBot() ? o("WAWebWamBotProfile").getWamBotProfile(t) : null;
      try {
        var f = await p({
            omitSessionPersistence: c,
            plaintext: o("WAWebSendMsgCommonApi").encodeAndPad(a, {
              type: i == null ? void 0 : i.type,
              subtype: i == null ? void 0 : i.subtype,
            }),
            sessionScope: u,
            to: t,
          }),
          y = f.ciphertext,
          C = f.type,
          b = h(y);
        return (
          _(m, function (e) {
            return o(
              "WAWebPostE2eMessageSendMetric",
            ).postSuccessDirectE2eMessageSendMetric({
              to: t,
              retryCount: n,
              type: C,
              msg: i,
              editType: l,
              sessionScope: u,
              coexV2SelfHosted: d,
              isPq: b,
              botProfile: e,
            });
          }),
          { type: C, ciphertext: y }
        );
      } catch (a) {
        (o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "encryptMsgProtobuf: encryption fail for ",
                ", ",
                "",
              ])),
            t.toString(),
            r("getErrorSafe")(a),
          )
          .tags("messaging"),
          o("WAWebSignalSessionApi")
            .maybeDeleteUnconvertedSession(t, u)
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "maybeDeleteUnconvertedSession: cleanup failed for ",
                      ", ",
                      "",
                    ])),
                  t.toString(),
                  r("getErrorSafe")(e),
                )
                .tags("messaging");
            }));
        var v = g(a);
        if (
          (_(m, function (e) {
            return o(
              "WAWebPostE2eMessageSendMetric",
            ).postFailureDirectE2eMessageSendMetric(
              babelHelpers.extends(
                { to: t, retryCount: n },
                v ===
                  o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                    .NO_SESSION_AVAILABLE
                  ? { type: o("WAWebBackendJobs.flow").CiphertextType.Pkmsg }
                  : null,
                {
                  msg: i,
                  editType: l,
                  sessionScope: u,
                  coexV2SelfHosted: d,
                  botProfile: e,
                  e2eFailureReason: v,
                },
              ),
            );
          }),
          a instanceof o("WAWebHandleMsgError").MessageValidationError)
        )
          throw a;
        return Promise.reject(
          r("err")(
            "[messaging] encryptMsgProtobuf: encryption fail for " +
              t.toString() +
              ", " +
              r("getErrorSafe")(a).message,
          ),
        );
      }
    }
    async function p(e) {
      var t = e.omitSessionPersistence,
        n = e.plaintext,
        a = e.sessionScope,
        i = e.to;
      if (!o("WAWebSharedPrekeyBundle").shouldEncryptWithSharedPrekeyBundle(i))
        return o("WAWebSignal").Cipher.encryptSignalProto(i, n, a, t);
      var l = await o("WAWebSharedPrekeyBundle")
          .getSharedPrekeyBundle(!1)
          .catch(function (e) {
            throw (
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "encryptMsgProtobuf: no shared prekey bundle for ",
                      "",
                    ])),
                  i.toString(),
                )
                .catching(r("getErrorSafe")(e))
                .tags("messaging"),
              r("err")(
                o("WAWebSignalE2eFailureReason").NO_SHARED_PREKEY_BUNDLE_ERROR,
              )
            );
          }),
        s = l.keyInfo;
      return o("WAWebSharedPrekeyBundle").encryptWithSharedPrekeyBundle({
        keyInfo: s,
        plaintext: n,
        to: i,
      });
    }
    function _(e, t) {
      if (e == null) {
        t(null);
        return;
      }
      e.then(t).catch(f);
    }
    function f(e) {
      o("WALogger")
        .WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "failed to post e2e_message_send",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .tags("messaging");
    }
    function g(e) {
      return e instanceof o("WAWebHandleMsgError").MessageValidationError
        ? e.e2eFailureReason
        : o("WAWebSignalE2eFailureReason").getSignalEncryptE2eFailureReason(
            r("getErrorSafe")(e).message,
          );
    }
    function h(e) {
      if (e.byteLength === 0) return !1;
      var t = new Uint8Array(e, 0, 1)[0];
      return t >>> 4 === 4;
    }
    async function y(e, t, n, a) {
      var i,
        l,
        s = new (o("WAWebE2eMessageSendWamEvent").E2eMessageSendWamEvent)({
          e2eSuccessful: !0,
          e2eCiphertextType: o(
            "WAWebBackendJobsCommon",
          ).getMetricE2eCiphertextType(
            o("WAWebBackendJobs.flow").CiphertextType.Skmsg,
          ),
          e2eCiphertextVersion: o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION,
          e2eDestination: o("WAWebWamEnumE2eDestination").E2E_DESTINATION.GROUP,
          messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(e),
          retryCount: 0,
          isLid: !!a.isLid || ((i = e.author) == null ? void 0 : i.isLid()),
          typeOfGroup: (l = a.wamTypeOfGroup) != null ? l : void 0,
          editType: o("WAWebMsgGetters").getWamEditType(e),
          localAddressingMode: o(
            "WAWebWamAddressingModeUtils",
          ).getAddressingModeMetricsFromGroupMetadata(a),
        }),
        u = o("WAWebWamMsgUtils").getWamAgentEngagementType(e);
      u != null && (s.agentEngagementType = u);
      var c = o("WAWebWamMsgUtils").getWamBotChatEncryptionType(t, a);
      c != null && (s.encryptionType = c);
      var m =
          e.invokedBotWid != null && e.invokedBotWid.isBot()
            ? e.invokedBotWid
            : null,
        p = m != null ? o("WAWebWamBotProfile").getWamBotProfile(m) : null,
        f = o("WAWebUserUtils").getMeDeviceLidOrThrow();
      try {
        return babelHelpers.extends(
          {},
          await o("WAWebSignal").Cipher.encryptSenderKeyMsgSignalProto(t, f, n),
        );
      } catch (e) {
        ((s.e2eSuccessful = !1), (s.weight = 1));
        var h = g(e);
        return (
          h != null && (s.e2eFailureReason = h),
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "encryptMsgSenderKey: encryption fail for ",
                  ", ",
                  "",
                ])),
              t.toString(),
              r("getErrorSafe")(e),
            )
            .tags("messaging"),
          Promise.reject(
            r("err")(
              "[messaging] encryptMsgSenderKey: encryption fail for " +
                t.toString() +
                ", " +
                r("getErrorSafe")(e).message,
            ),
          )
        );
      } finally {
        _(p, function (e) {
          (m != null &&
            (s.botType = o("WAWebWamMsgUtils").getWamBotType({
              chatId: m,
              botProfile: e,
            })),
            s.commit());
        });
      }
    }
    ((l.encryptMsgProtobuf = m),
      (l.isPqxdhCiphertext = h),
      (l.encryptMsgSenderKey = y));
  },
  98,
);
