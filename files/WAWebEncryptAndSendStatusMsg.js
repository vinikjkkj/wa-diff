__d(
  "WAWebEncryptAndSendStatusMsg",
  [
    "WAJids",
    "WALogger",
    "WAPromiseTimeout",
    "WASmaxStatusPublishPostBroadcastStatusRPC",
    "WAWap",
    "WAWebABProps",
    "WAWebAdvSignatureApi",
    "WAWebApiMessageInfoStore",
    "WAWebBackendJobs.flow",
    "WAWebBackendJobsCommon",
    "WAWebCommsAckParser",
    "WAWebCommsWapMd",
    "WAWebDBDeviceListFanout",
    "WAWebDeprecatedSendIqWorkerCompatible",
    "WAWebE2EProtoUtils",
    "WAWebEncryptMsgProtobuf",
    "WAWebGetGroupKeyDistributionMsg",
    "WAWebLidMigrationUtils",
    "WAWebLidStatusMigrationUtils",
    "WAWebManageE2ESessionsJob",
    "WAWebMsgFanoutTypes",
    "WAWebMsgKey",
    "WAWebNoop",
    "WAWebOfflineResumeSendBarrier",
    "WAWebPostPrekeysDepletionMetric",
    "WAWebProtobufsE2E.pb",
    "WAWebReportingTokenUtils",
    "WAWebSchemaMessageInfo",
    "WAWebSendMsgCommonApi",
    "WAWebSendMsgCreateFanoutStanza",
    "WAWebSendMsgMetaNode",
    "WAWebSendMsgQueueMap",
    "WAWebSessionScope",
    "WAWebSignal",
    "WAWebSignalProtocolStore",
    "WAWebSignalSessionApi",
    "WAWebStatusGatingUtils",
    "WAWebStatusPublishRequestArgs",
    "WAWebStatusSessionGatingUtils",
    "WAWebUserPrefsStatus",
    "WAWebUserPrefsStatusType",
    "WAWebUserUtils",
    "WAWebWamEnumMessageDistributionEnumType",
    "WAWebWamEnumMessageType",
    "WAWebWamEnumPrekeysFetchContext",
    "WAWebWamNumberToSizeBucket",
    "WAWebWidFactory",
    "compactMap",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["statusSetting"],
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R = 1e4,
      L = new Map();
    async function E(e) {
      var t = await o("WAWebSchemaMessageInfo")
        .getMessageInfoTable()
        .equals(["msgKey"], String(e));
      return (
        t.length === 0 &&
          (t = await o("WAWebSchemaMessageInfo")
            .getMessageInfoTable()
            .equals(
              ["msgKey"],
              String(o("WAWebLidMigrationUtils").getAlternateMsgKey(e)),
            )),
        t.map(function (e) {
          return o("WAWebLidStatusMigrationUtils").matWidConvert(
            o("WAWebWidFactory").createWid(e.receiverUserJid),
          );
        })
      );
    }
    function k(e, t) {
      var n = e.filter(function (e) {
        return !e.isLid();
      });
      n.length > 0 &&
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "encryptAndSendStatusMsg: PN in ",
              ": ",
              "",
            ])),
          t,
          n.map(function (e) {
            var t = o("WAWebLidMigrationUtils").toUserLid(e);
            return (
              e.toLogString() + " (hasLidMapping=" + String(t != null) + ")"
            );
          }),
        );
    }
    async function I(e) {
      var t = e.audience,
        n = e.metricsReporter,
        a = e.msgProtobuf,
        i = e.sendMsgRecord,
        l = o("WAWebOfflineResumeSendBarrier").getOfflineResumeSendBarrier();
      l != null && (await l);
      var s = i.data.id,
        h = o("WAWebWidFactory").createWid(o("WAJids").STATUS_JID),
        y = o("WAWebUserUtils").getMeDeviceLidOrThrow(),
        C = X(a),
        b = o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(a);
      b === "reaction" &&
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "encryptAndSendStatusMsg: unexpected reaction type for status message ",
                "",
              ])),
            s.id,
          )
          .sendLogs("status-unexpected-reaction-type");
      var v,
        S,
        R = null,
        L = babelHelpers.extends(
          {},
          t != null ? t : await o("WAWebUserPrefsStatus").getStatusList(),
        ),
        I = r("compactMap")(L.list, o("WAWebLidMigrationUtils").toUserLid);
      if (
        ((L.list = I.map(function (e) {
          return e;
        })),
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "encryptAndSendStatusMsg: start to send ",
              ", revoke: ",
              "",
            ])),
          s.id,
          C,
        ),
        C == null && L.list.length === 0)
      ) {
        x(L.setting, L.list);
        return;
      }
      var T = o("WAWebStatusSessionGatingUtils").getStatusSessionScope();
      if (C) {
        var M;
        (M = n.sendPerfReporter) == null || M.setIsRevokeMessage(!0);
        var O = await E(C);
        if (Y(O, L.list))
          return P({
            authorId: y,
            metricsReporter: n,
            msgProtobuf: a,
            revokeSenderList: O,
            sendMsgRecord: i,
            sessionScope: T,
          });
        ((v = O), (S = !1));
      } else ((v = L.list), (S = !0), (R = L.setting));
      var B = o("WAWebABProps").getABPropConfigValue(
          "web_status_sender_key_rotation_enabled",
        ),
        W = r("WAWebNoop"),
        q = async function () {
          var e, t;
          if (B && C != null && (await $(v))) return null;
          var l = B && C == null ? await D(v, R) : v;
          k(l, "senderList");
          var u = await o("WAWebDBDeviceListFanout").getFanOutList({
            wids: [].concat(l, [y]),
            shouldMergeAltDevices: !0,
          });
          (o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "encryptAndSendStatusMsg: all device list size ",
                "",
              ])),
            u.length,
          ),
            k(u, "deviceList after fanout"));
          var c = o("WAWebUserPrefsStatus").getStatusSenderKeyForgetSeq(),
            g = await o("WAWebUserPrefsStatus").getStatusSkDistribList(u, {
              isFullAudience: S,
            }),
            b = g.participantList,
            L = g.rotateKey,
            E = g.skDistribList;
          if (
            (B &&
              L &&
              (await o("WAWebSignalSessionApi").deleteOwnSenderKey(h, y),
              await o("WAWebUserPrefsStatus").consumeStatusSenderKeyRotation()),
            B &&
              (W = o("WAWebUserPrefsStatus").trackStatusSenderKeyDistribution(
                E,
              )),
            E.length > 0)
          ) {
            var I, x, P, M;
            (o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "encryptAndSendStatusMsg: distribute ",
                  " sender key",
                ])),
              E.length,
            ),
              (I = n.sendReporter) == null ||
                I.setMessageDistributionType(
                  o("WAWebWamEnumMessageDistributionEnumType")
                    .MESSAGE_DISTRIBUTION_ENUM_TYPE
                    .SENDER_KEY_DISTRIBUTION_MESSAGE,
                ),
              (x = n.sendReporter) == null || x.setSessionScope(T),
              (P = n.sendReporter) == null || P.setDeviceCount(E.length),
              (M = n.sendPerfReporter) == null ||
                M.setSenderKeyDistributionCount(E.length));
          }
          if (
            (await o("WAWebApiMessageInfoStore").createOrMergeReceiptRecords(
              u.map(function (e) {
                return { msgKey: s, receiverId: e };
              }),
            ),
            o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "encryptAndSendStatusMsg: create receipts records",
                ])),
            ),
            E.length > 0)
          )
            try {
              var w, O;
              (w = n.sendPerfReporter) == null || w.startPrekeysFetchStage();
              var q = await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
                identityChanged: !1,
                sessionScope: T,
                wids: E,
              });
              ((O = n.sendPerfReporter) == null ||
                O.setFetchedPrekeyCount(
                  q == null ? void 0 : q.missedPrekeyCount,
                ),
                o(
                  "WAWebPostPrekeysDepletionMetric",
                ).maybePostPrekeysDepletionMetric({
                  count: q == null ? void 0 : q.depletedPrekeyCount,
                  prekeysFetchReason: o("WAWebWamEnumPrekeysFetchContext")
                    .PREKEYS_FETCH_CONTEXT.SEND_MESSAGE,
                  messageType: o("WAWebWamEnumMessageType").MESSAGE_TYPE.STATUS,
                  deviceSizeBucket: r("WAWebWamNumberToSizeBucket")(u.length),
                }));
            } catch (e) {
              o("WALogger")
                .ERROR(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "encryptAndSendStatusMsg: ensureE2ESessions: failed for ",
                      " devices: ",
                      "",
                    ])),
                  E.length,
                  e,
                )
                .tags("messaging");
            }
          ((e = n.sendPerfReporter) == null || e.postPrekeysFetchStage(),
            (t = n.sendPerfReporter) == null || t.startClientEncryptStage());
          var U = o("WAWebStatusGatingUtils").isStatusPublishViaSmaxEnabled()
              ? await F({
                  authorId: y,
                  msgProtobuf: a,
                  participantList: b,
                  sendMsgRecord: i,
                  sessionScope: T,
                  skDistribList: E,
                  statusSetting: R,
                  to: h,
                })
              : await A({
                  authorId: y,
                  msgProtobuf: a,
                  participantList: b,
                  sendMsgRecord: i,
                  sessionScope: T,
                  skDistribList: E,
                  statusSetting: R,
                  to: h,
                }),
            V = U.keyedDevices,
            H = U.send;
          return (
            o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "encryptAndSendStatusMsg: encrypt message body done",
                ])),
            ),
            N({ keyedDevices: V, participantList: b, skDistribList: E }),
            await o("WAWebSendMsgCommonApi").updateIdentityRange(i, u),
            await o("WAWebSignalProtocolStore")
              .getSignalProtocolStore()
              .flushBufferToDiskIfNotMemOnlyMode(),
            {
              epoch: o("WAWebUserPrefsStatus").getStatusSenderKeyEpoch(),
              forgetSeq: c,
              keyedDevices: V,
              send: H,
            }
          );
        };
      try {
        var U,
          V,
          H,
          G = B
            ? await o("WAWebSendMsgQueueMap").sendMsgQueueMap.enqueue(
                h.toString(),
                q,
              )
            : await q();
        if (G == null)
          return P({
            authorId: y,
            metricsReporter: n,
            msgProtobuf: a,
            revokeSenderList: v,
            sendMsgRecord: i,
            sessionScope: T,
          });
        var z = G.epoch,
          j = G.forgetSeq,
          K = G.keyedDevices,
          Q = G.send;
        ((U = n.sendPerfReporter) == null || U.postClientEncryptStage(),
          (V = n.sendPerfReporter) == null || V.startWrittenWireStage(),
          o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "encryptAndSendStatusMsg: start sending ",
                "",
              ])),
            s.id,
          ));
        var J = await Q();
        (C != null && w(J),
          (H = n.sendPerfReporter) == null || H.postWrittenWireStage(),
          await o("WAWebUserPrefsStatus").markStatusHasSenderKey(K, {
            epoch: z,
            forgetSeq: j,
            keepPendingRotation: B,
          }));
      } finally {
        W();
      }
    }
    async function T() {
      var e = await o("WAWebUserPrefsStatus").getStatusList(),
        t = e.list;
      return r("compactMap")(t, o("WAWebLidMigrationUtils").toUserLid);
    }
    async function D(e, t) {
      var n = await T();
      if (
        t !== o("WAWebUserPrefsStatusType").StatusPrivacySettingType.CustomList
      )
        return n;
      var r = new Set(
          n.map(function (e) {
            return o("WAWebWidFactory").asUserWidOrThrow(e).toString();
          }),
        ),
        a = e.filter(function (e) {
          return r.has(o("WAWebWidFactory").asUserWidOrThrow(e).toString());
        });
      return (x(t, a), a);
    }
    function x(e, t) {
      if (
        e ===
          o("WAWebUserPrefsStatusType").StatusPrivacySettingType.CustomList &&
        t.length === 0
      )
        throw r("err")(
          "encryptAndSendStatusMsg: custom list has no recipients",
        );
    }
    async function $(e) {
      var t = await o("WAWebUserPrefsStatus").getStatusList(),
        n = t.list;
      return Y(
        [].concat(e),
        r("compactMap")(n, o("WAWebLidMigrationUtils").toUserLid),
      );
    }
    async function P(e) {
      var t = e.authorId,
        n = e.metricsReporter,
        r = e.msgProtobuf,
        a = e.revokeSenderList,
        i = e.sendMsgRecord,
        l = e.sessionScope;
      (o("WALogger").LOG(
        h ||
          (h = babelHelpers.taggedTemplateLiteralLoose([
            "encryptAndSendStatusMsg: start to send direct revoke message",
          ])),
      ),
        k(a, "direct revoke senderList"));
      var s = await o("WAWebDBDeviceListFanout").getFanOutList({
        wids: [].concat(a, [t]),
        shouldMergeAltDevices: !0,
      });
      (k(s, "direct revoke deviceList"),
        await J({
          deviceList: s,
          metricsReporter: n,
          msgProtobuf: r,
          sendMsgRecord: i,
          sessionScope: l,
        }));
    }
    function N(e) {
      var t = e.keyedDevices,
        n = e.participantList,
        o = e.skDistribList;
      if (o.length > 0 && t.length === 0 && n.length === 0)
        throw r("err")(
          "encryptAndSendStatusMsg: no recipient can decrypt the status",
        );
    }
    var M = (function (e) {
      function t(t) {
        var n,
          r = "status publish rejected: " + t;
        return (
          (n = e.call(this, r) || this),
          (n.name = "StatusServerRejectedError"),
          (n.message = r),
          (n.code = t),
          n
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(babelHelpers.wrapNativeSuper(Error));
    function w(e) {
      if (e instanceof o("WAWap").WapNode && e.attrs.error != null)
        throw new M(String(e.attrs.error));
    }
    async function A(e) {
      var t = e.authorId,
        n = e.msgProtobuf,
        r = e.participantList,
        a = e.sendMsgRecord,
        i = e.sessionScope,
        l = e.skDistribList,
        s = e.statusSetting,
        u = e.to,
        c = a.data.id,
        d = await G({
          authorId: t,
          msgProtobuf: n,
          participantList: r,
          sessionScope: i,
          shouldSkipFailedPrimaryDevices: z(),
          skDistribList: l,
          to: u,
        }),
        m = d[0],
        p = d[1],
        _ = d[2],
        f = d[3],
        g = Q({
          sessionScope:
            f.length > 0 ? i : o("WAWebSessionScope").SessionScope.DEFAULT,
          statusSetting: s,
        }),
        h = await o("WAWebReportingTokenUtils").genReportingTokenBody(
          a.data,
          n,
        ),
        y = o("WAWap").wap(
          "message",
          {
            id: o("WAWap").CUSTOM_STRING(c.id),
            to: o("WAWebCommsWapMd").CHAT_JID(u),
            type: o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(n),
            edit: o("WAWebSendMsgCommonApi").editAttribute(n, a.data.subtype),
          },
          m,
          p,
          _,
          g,
          h,
        ),
        C = K(y);
      return {
        keyedDevices: f,
        send: function () {
          return o(
            "WAWebDeprecatedSendIqWorkerCompatible",
          ).deprecatedSendStanzaAndReturnAck(
            y,
            o("WAWebCommsAckParser").toCoreAckTemplate({
              id: c.id,
              class: C,
              from: u,
              participant: null,
            }),
          );
        },
      };
    }
    async function F(t) {
      var n = t.statusSetting,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e),
        o = await O(babelHelpers.extends({}, r, { statusSetting: n })),
        a = o.keyedDevices,
        i = o.requestArgs;
      return {
        keyedDevices: a,
        send: function () {
          return B(i);
        },
      };
    }
    async function O(e) {
      var t = e.authorId,
        n = e.msgProtobuf,
        r = e.participantList,
        a = e.sendMsgRecord,
        i = e.sessionScope,
        l = e.skDistribList,
        s = e.statusSetting,
        u = e.to,
        c = a.data.id,
        d = await V(u, t, l, n, i, z()),
        m = d.advIdentity,
        p = d.encMediaType,
        _ = d.keyDistributions,
        f = d.senderKeyCiphertext,
        g = j(_, r, l),
        h = g.keyedDevices,
        y = g.recipients,
        C = o("WAWebStatusPublishRequestArgs").toStatusBroadcastPublishArgs({
          ciphertextVersion: o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION,
          clientReportingToken: await o(
            "WAWebReportingTokenUtils",
          ).genClientReportingTokenMixinArgs(a.data, n),
          deviceIdentity: m,
          editOrRevoke: o(
            "WAWebStatusPublishRequestArgs",
          ).toStatusEditOrRevokeArgs(n, a.data.subtype),
          encMediaType: p,
          msgType: o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(n),
          participants: y,
          senderKeyCiphertext: new Uint8Array(f),
          senderKeyDistributions: _,
          statusId: c.id,
          statusSetting: s,
          useStatusSessionScope:
            _.length > 0 && i === o("WAWebSessionScope").SessionScope.STATUS,
        });
      return { keyedDevices: h, requestArgs: C };
    }
    async function B(e) {
      var t = e.statusId,
        n = L.get(t),
        r = W(n, e),
        o = U(r);
      return (
        L.set(t, o),
        o.then(function () {
          L.get(t) === o && L.delete(t);
        }),
        n == null ? r : q(n, r)
      );
    }
    async function W(e, t) {
      e != null && (await e);
      var n = await o(
        "WASmaxStatusPublishPostBroadcastStatusRPC",
      ).sendPostBroadcastStatusRPC(t);
      if (n.name === "PostBroadcastStatusResponseNegative") {
        var r = n.value.error;
        throw (
          o("WALogger")
            .ERROR(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "status publish rejected with ",
                  "",
                ])),
              r,
            )
            .tags("messaging")
            .sendLogs("status-publish-smax-negative-ack"),
          new M(String(r))
        );
      }
    }
    async function q(e, t) {
      try {
        await o("WAPromiseTimeout").promiseTimeout(
          e,
          R,
          "Timed out waiting for the previous status publish",
        );
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "status publish timed out waiting for the previous publish",
                ])),
            )
            .tags("messaging")
            .sendLogs("status-publish-serialization-timeout"),
          e
        );
      }
      return t;
    }
    function U(e) {
      return Promise.allSettled([e]).then(r("WAWebNoop"));
    }
    async function V(e, t, n, r, a, i) {
      var l;
      i === void 0 && (i = !1);
      var s = o("WAWebSendMsgCommonApi").encodeAndPad(r),
        u = o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(r),
        c = await o("WAWebSignal").Cipher.encryptSenderKeyMsgSignalProto(
          e,
          t,
          s,
        ),
        d = c.ciphertext,
        m = c.senderKeyBytes;
      o("WALogger").LOG(
        b ||
          (b = babelHelpers.taggedTemplateLiteralLoose([
            "[session] genStatusEncryptedParts: sessionScope=",
            " skDistribListLen=",
            "",
          ])),
        a,
        String(n.length),
      );
      var p =
          n.length > 0
            ? (l = await o(
                "WAWebGetGroupKeyDistributionMsg",
              ).getKeyDistributionMsg(null, e, n, m, !1, void 0, a, i)) != null
              ? l
              : []
            : [],
        _ = p.map(function (e) {
          return babelHelpers.extends({}, e, {
            isPqSession: o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(
              e.ciphertext,
            ),
          });
        }),
        f = await H(_);
      return {
        advIdentity: f,
        encMediaType: u,
        keyDistributions: _,
        senderKeyCiphertext: d,
      };
    }
    async function H(e) {
      return e.some(function (e) {
        var t = e.type;
        return t === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg;
      })
        ? await o("WAWebAdvSignatureApi").getADVEncodedIdentity()
        : null;
    }
    async function G(e) {
      var t = e.authorId,
        n = e.msgProtobuf,
        r = e.participantList,
        a = e.sessionScope,
        i = e.shouldSkipFailedPrimaryDevices,
        l = i === void 0 ? !1 : i,
        s = e.skDistribList,
        u = e.to,
        c = await V(u, t, s, n, a, l),
        d = c.advIdentity,
        m = c.encMediaType,
        p = c.keyDistributions,
        _ = c.senderKeyCiphertext,
        f = j(p, r, s),
        g = f.keyedDevices,
        h = f.recipients,
        y = p.map(function (e) {
          var t,
            n = e.ciphertext,
            r = e.participant,
            a = e.type;
          return (t = o("WAWap")).wap(
            "to",
            { jid: o("WAWebCommsWapMd").DEVICE_JID(r) },
            t.wap(
              "enc",
              {
                v: t.CUSTOM_STRING(
                  o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
                ),
                type: t.CUSTOM_STRING(a),
              },
              n,
            ),
          );
        }),
        C = h.map(function (e) {
          return o("WAWap").wap("to", {
            jid: o("WAWebCommsWapMd").USER_JID(e),
          });
        }),
        b = null;
      (C.length > 0 || y.length > 0) &&
        (b = o("WAWap").wap("participants", null, y.concat(C)));
      var v = o("WAWap").wap(
          "enc",
          {
            v: o("WAWap").CUSTOM_STRING(
              o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
            ),
            type: o("WAWap").CUSTOM_STRING(
              o("WAWebBackendJobs.flow").CiphertextType.Skmsg,
            ),
            mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(m),
          },
          _,
        ),
        S = d != null ? o("WAWap").wap("device-identity", null, d) : null;
      return [b, v, S, g];
    }
    function z() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_status_skip_failed_primary_skdm_enabled",
      );
    }
    function j(e, t, n) {
      var r = e.map(function (e) {
          var t = e.participant;
          return t;
        }),
        a = new Set(r.map(String)),
        i = n.filter(function (e) {
          return (
            o("WAWebSendMsgCommonApi").isPrimaryDevice(e) && !a.has(String(e))
          );
        });
      return { keyedDevices: r, recipients: [].concat(t, i) };
    }
    function K(e) {
      if (o("WAWebStatusGatingUtils").isStatusStanzaSendEnabled()) {
        e.tag = "status";
        var t =
          Array.isArray(e.content) &&
          e.content.some(function (e) {
            return e instanceof o("WAWap").WapNode && e.tag === "participants";
          });
        return (t || delete e.attrs.device_fanout, "status");
      }
      return "message";
    }
    function Q(e) {
      var t = e.contentType,
        n = e.sessionScope,
        r = e.statusSetting;
      return [
        t == null,
        r == null,
        n !== o("WAWebSessionScope").SessionScope.STATUS,
      ].every(function (e) {
        return e;
      })
        ? null
        : o("WAWap").wap("meta", {
            content_type:
              t != null ? o("WAWap").CUSTOM_STRING(t) : o("WAWap").DROP_ATTR,
            status_setting:
              r != null
                ? o("WAWap").CUSTOM_STRING(
                    o(
                      "WAWebStatusPublishRequestArgs",
                    ).toStatusSettingMetaAttribute(r),
                  )
                : o("WAWap").DROP_ATTR,
            session_scope:
              n === o("WAWebSessionScope").SessionScope.STATUS
                ? o("WAWap").CUSTOM_STRING("status")
                : o("WAWap").DROP_ATTR,
          });
    }
    function X(e) {
      var t = e.protocolMessage,
        n = null;
      if (
        (t == null ? void 0 : t.type) ===
          o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.REVOKE &&
        t != null &&
        t.key
      ) {
        var a = t.key,
          i = a.id,
          l = a.participant,
          s = a.remoteJid;
        s != null &&
          i != null &&
          l != null &&
          (n = new (r("WAWebMsgKey"))({
            remote: o("WAWebWidFactory").createWid(s),
            fromMe: !0,
            id: i,
            participant: o("WAWebWidFactory").createWid(l),
          }));
      }
      return n;
    }
    function Y(e, t) {
      var n = new Set(
        t.map(function (e) {
          return o("WAWebWidFactory").asUserWidOrThrow(e).toString();
        }),
      );
      return e.some(function (e) {
        return (
          !o("WAWebUserUtils").isMeAccount(e) &&
          !n.has(o("WAWebWidFactory").asUserWidOrThrow(e).toString())
        );
      });
    }
    async function J(e) {
      var t,
        n,
        r = e.deviceList,
        a = e.metricsReporter,
        i = e.msgProtobuf,
        l = e.sendMsgRecord,
        s = e.sessionScope,
        u = o("WAWebOfflineResumeSendBarrier").getOfflineResumeSendBarrier();
      u != null && (await u);
      var c = l.data.id,
        d = o("WAWebWidFactory").createWid(o("WAJids").STATUS_JID);
      o("WALogger").LOG(
        v ||
          (v = babelHelpers.taggedTemplateLiteralLoose([
            "encryptAndSendStatusDirectMsg: send ",
            " to ",
            " device",
          ])),
        c.id,
        r.length,
      );
      var m = l.data.to,
        p = o("WAWebStatusGatingUtils").isStatusPublishViaSmaxEnabled(),
        _ = await o("WAWebSendMsgCreateFanoutStanza").createFanoutMsgStanza({
          chatId: m,
          collectDeviceEncs: p,
          deviceList: r,
          metricReporter: a,
          msgProtobuf: i,
          msgRecord: l,
          option: {
            fanoutType: o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT,
            sessionScope: s,
          },
        }),
        f = _.deviceEncs,
        g = _.stanza,
        h = p
          ? await Z({
              deviceEncs: f,
              msgProtobuf: i,
              sendMsgRecord: l,
              sessionScope: s,
            })
          : ee({ sendMsgRecord: l, sessionScope: s, stanza: g, to: d });
      (await o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .flushBufferToDiskIfNotMemOnlyMode(),
        (t = a.sendPerfReporter) == null || t.startWrittenWireStage(),
        o("WALogger").LOG(
          S ||
            (S = babelHelpers.taggedTemplateLiteralLoose([
              "encryptAndSendStatusDirectMsg: start sending ",
              "",
            ])),
          c.id,
        ));
      var y = await h();
      if (y != null && X(i) != null) throw new M(String(y));
      return ((n = a.sendPerfReporter) == null || n.postWrittenWireStage(), y);
    }
    async function Z(e) {
      var t = e.deviceEncs,
        n = e.msgProtobuf,
        r = e.sendMsgRecord,
        a = e.sessionScope,
        i = r.data.id,
        l = await H(t),
        s = o("WAWebStatusPublishRequestArgs").toStatusDirectPublishArgs({
          ciphertextVersion: o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION,
          clientReportingToken: await o(
            "WAWebReportingTokenUtils",
          ).genClientReportingTokenMixinArgs(r.data, n),
          deviceEncs: t,
          deviceIdentity: l,
          editOrRevoke: o(
            "WAWebStatusPublishRequestArgs",
          ).toStatusEditOrRevokeArgs(n, r.data.subtype),
          encMediaType: o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(n),
          hideDecryptFail:
            o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(n) ===
            o("WAWebBackendJobs.flow").DecryptFailType.Hide,
          isStatusNotify: o("WAWebSendMsgMetaNode").isStatusNotificationPayload(
            n,
          ),
          msgType: o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(n),
          statusId: i.id,
          useStatusSessionScope:
            a === o("WAWebSessionScope").SessionScope.STATUS,
        });
      return async function () {
        return (await B(s), null);
      };
    }
    function ee(e) {
      var t = e.sendMsgRecord,
        n = e.sessionScope,
        a = e.stanza,
        i = e.to,
        l = t.data.id,
        s = K(a);
      return (
        te(a, Q({ sessionScope: n })),
        async function () {
          var e = await o(
              "WAWebDeprecatedSendIqWorkerCompatible",
            ).deprecatedSendStanzaAndReturnAck(
              a,
              o("WAWebCommsAckParser").toCoreAckTemplate({
                id: l.id,
                class: s,
                from: i,
                participant: null,
              }),
            ),
            t = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(e);
          if (t.error != null)
            throw r("err")(
              "encryptAndSendStatusDirectMsg: invalid ack from server",
            );
          return t.success.error;
        }
      );
    }
    function te(e, t) {
      if (t != null) {
        var n = Array.isArray(e.content) ? e.content : [],
          r = n.find(function (e) {
            return e instanceof o("WAWap").WapNode && e.tag === "meta";
          });
        if (r instanceof o("WAWap").WapNode) {
          r.attrs = babelHelpers.extends({}, r.attrs, t.attrs);
          return;
        }
        e.content = [].concat(n, [t]);
      }
    }
    ((l.calculateRevokeSenderList = E),
      (l.encryptAndSendStatusMsg = I),
      (l.StatusServerRejectedError = M),
      (l.genStatusBroadcastPublishRequest = O),
      (l.sendStatusPublishOrThrow = B),
      (l.genStatusEncryptedParts = V),
      (l.genMessageBody = G),
      (l.maybeApplyStatusTag = K),
      (l.buildStatusMetaNode = Q),
      (l.encryptAndSendStatusDirectMsg = J),
      (l.mergeStatusMetaNode = te));
  },
  98,
);
