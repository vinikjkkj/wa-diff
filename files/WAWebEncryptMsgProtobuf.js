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
    var e, s, u, c;
    async function d(t, n, a, i, l, u, c, d) {
      (l === void 0 && (l = o("WAWebWamEnumEditType").EDIT_TYPE.NOT_EDITED),
        c === void 0 && (c = !1));
      var p = t.isBot() ? o("WAWebWamBotProfile").getWamBotProfile(t) : null;
      try {
        var g = await o("WAWebSignal").Cipher.encryptSignalProto(
            t,
            o("WAWebSendMsgCommonApi").encodeAndPad(a, {
              type: i == null ? void 0 : i.type,
              subtype: i == null ? void 0 : i.subtype,
            }),
            u,
            c,
          ),
          h = g.ciphertext,
          y = g.type,
          C = f(h);
        return (
          m(p, function (e) {
            return o(
              "WAWebPostE2eMessageSendMetric",
            ).postSuccessDirectE2eMessageSendMetric({
              to: t,
              retryCount: n,
              type: y,
              msg: i,
              editType: l,
              sessionScope: u,
              coexV2SelfHosted: d,
              isPq: C,
              botProfile: e,
            });
          }),
          { type: y, ciphertext: h }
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
        var b = _(a);
        if (
          (m(p, function (e) {
            return o(
              "WAWebPostE2eMessageSendMetric",
            ).postFailureDirectE2eMessageSendMetric(
              babelHelpers.extends(
                { to: t, retryCount: n },
                b ===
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
                  e2eFailureReason: b,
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
    function m(e, t) {
      if (e == null) {
        t(null);
        return;
      }
      e.then(t).catch(p);
    }
    function p(e) {
      o("WALogger")
        .WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "failed to post e2e_message_send",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .tags("messaging");
    }
    function _(e) {
      return e instanceof o("WAWebHandleMsgError").MessageValidationError
        ? e.e2eFailureReason
        : o("WAWebSignalE2eFailureReason").getSignalEncryptE2eFailureReason(
            r("getErrorSafe")(e).message,
          );
    }
    function f(e) {
      if (e.byteLength === 0) return !1;
      var t = new Uint8Array(e, 0, 1)[0];
      return t >>> 4 === 4;
    }
    async function g(e, t, n, a) {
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
      var d = o("WAWebWamMsgUtils").getWamBotChatEncryptionType(t, a);
      d != null && (s.encryptionType = d);
      var p =
          e.invokedBotWid != null && e.invokedBotWid.isBot()
            ? e.invokedBotWid
            : null,
        f = p != null ? o("WAWebWamBotProfile").getWamBotProfile(p) : null,
        g = o("WAWebUserUtils").getMeDeviceLidOrThrow();
      try {
        return babelHelpers.extends(
          {},
          await o("WAWebSignal").Cipher.encryptSenderKeyMsgSignalProto(t, g, n),
        );
      } catch (e) {
        ((s.e2eSuccessful = !1), (s.weight = 1));
        var h = _(e);
        return (
          h != null && (s.e2eFailureReason = h),
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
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
        m(f, function (e) {
          (p != null &&
            (s.botType = o("WAWebWamMsgUtils").getWamBotType({
              chatId: p,
              botProfile: e,
            })),
            s.commit());
        });
      }
    }
    ((l.encryptMsgProtobuf = d),
      (l.isPqxdhCiphertext = f),
      (l.encryptMsgSenderKey = g));
  },
  98,
);
