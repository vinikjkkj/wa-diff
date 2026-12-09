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
    "WAWebSignalSessionApi",
    "WAWebUserUtils",
    "WAWebWamAddressingModeUtils",
    "WAWebWamBotProfile",
    "WAWebWamEnumE2eDestination",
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
        var f = await o("WAWebSignal").Cipher.encryptSignalProto(
            t,
            o("WAWebSendMsgCommonApi").encodeAndPad(a, {
              type: i == null ? void 0 : i.type,
              subtype: i == null ? void 0 : i.subtype,
            }),
            u,
            c,
          ),
          g = f.ciphertext,
          h = f.type,
          y = _(g);
        return (
          m(p, function (e) {
            return o(
              "WAWebPostE2eMessageSendMetric",
            ).postSuccessDirectE2eMessageSendMetric({
              to: t,
              retryCount: n,
              type: h,
              msg: i,
              editType: l,
              sessionScope: u,
              coexV2SelfHosted: d,
              isPq: y,
              botProfile: e,
            });
          }),
          { type: h, ciphertext: g }
        );
      } catch (a) {
        if (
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
            }),
          m(p, function (e) {
            return o(
              "WAWebPostE2eMessageSendMetric",
            ).postFailureDirectE2eMessageSendMetric({
              to: t,
              retryCount: n,
              msg: i,
              editType: l,
              sessionScope: u,
              coexV2SelfHosted: d,
              botProfile: e,
            });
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
              "encryptMsgProtobuf: failed to post e2e_message_send",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .tags("messaging");
    }
    function _(e) {
      if (e.byteLength === 0) return !1;
      var t = new Uint8Array(e, 0, 1)[0];
      return t >>> 4 === 4;
    }
    async function f(e, t, n, a) {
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
      var d = o("WAWebUserUtils").getMeDeviceLidOrThrow();
      try {
        return babelHelpers.extends(
          {},
          await o("WAWebSignal").Cipher.encryptSenderKeyMsgSignalProto(t, d, n),
        );
      } catch (e) {
        return (
          (s.e2eSuccessful = !1),
          (s.weight = 1),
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
        s.commit();
      }
    }
    ((l.encryptMsgProtobuf = d),
      (l.isPqxdhCiphertext = _),
      (l.encryptMsgSenderKey = f));
  },
  98,
);
