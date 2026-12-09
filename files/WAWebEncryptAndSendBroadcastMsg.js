__d(
  "WAWebEncryptAndSendBroadcastMsg",
  [
    "WAJids",
    "WALogger",
    "WAWap",
    "WAWebAdvSignatureApi",
    "WAWebApiContact",
    "WAWebApiMessageInfoStore",
    "WAWebBackendJobs.flow",
    "WAWebBackendJobsCommon",
    "WAWebBroadcastMessageRPC",
    "WAWebBroadcastSenderKeyManager",
    "WAWebCommsWapMd",
    "WAWebDBDeviceListFanout",
    "WAWebE2EProtoUtils",
    "WAWebGetGroupKeyDistributionMsg",
    "WAWebGroupGetCompanionDsmPhashMsg",
    "WAWebHandleMsgError",
    "WAWebManageE2ESessionsJob",
    "WAWebPhashUtils",
    "WAWebPostPrekeysDepletionMetric",
    "WAWebReportingTokenUtils",
    "WAWebSendMsgCommonApi",
    "WAWebSessionScope",
    "WAWebSignal",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWamEnumMessageType",
    "WAWebWamEnumPrekeysFetchContext",
    "WAWebWamNumberToSizeBucket",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f;
    async function g(t) {
      var n,
        a,
        i = t.authorId,
        l = t.businessMetadata,
        f = t.contextSource,
        g = t.ephSettingMap,
        y = t.msgProtobuf,
        C = t.recipients,
        b = t.sendMsgRecord,
        v = b.data.id,
        S = o("WAWebWidFactory").createWid(v.remote.toString()),
        R = S.toString();
      if (C.length === 0) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[broadcast] no recipients ",
              " msg=",
              "",
            ])),
          R,
          v.id,
        );
        return;
      }
      var L = l != null ? ", campaign=" + l.campaign_id : "";
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "[broadcast] send msg=",
            " to=",
            " ",
            "",
            "",
          ])),
        v.id,
        C.length,
        R,
        L,
      );
      var E = await o("WAWebDBDeviceListFanout").getFanOutList({
          wids: [].concat(C, [i]),
          shouldMergeAltDevices: !0,
        }),
        k = E.map(function (e) {
          return o("WAWebWidFactory").createDeviceWidFromWidOrThrow(e);
        }),
        I = await o("WAWebBroadcastSenderKeyManager").getBroadcastSkDistribList(
          k,
          C,
          R,
          i,
        ),
        T = I.participantList,
        D = I.rotateKey,
        x = I.skDistribList,
        $ = [],
        P = [];
      T.forEach(function (e) {
        o("WAWebUserUtils").isMeAccount(e) ? P.push(e) : $.push(e);
      });
      var N = D === !0 ? ", rotate=1" : "";
      (o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[broadcast] keydist ",
            " new=",
            " exist=",
            " companions=",
            "",
            "",
          ])),
        R,
        x.length,
        $.length,
        P.length,
        N,
      ),
        (D === !0 || ($.length === 0 && P.length === 0)) &&
          (await o("WAWebSignal").Session.deleteGroupSenderKeyInfo(S, i)),
        await o("WAWebApiMessageInfoStore").createOrMergeReceiptRecords(
          k.map(function (e) {
            return { msgKey: v, receiverId: e };
          }),
        ));
      var M = new Set();
      x.forEach(function (e) {
        var t = e.device == null || e.device === o("WAJids").DEFAULT_DEVICE_ID;
        t && M.add(o("WAWebWidFactory").asUserWidOrThrow(e).toString());
      });
      var w = new Set();
      $.forEach(function (e) {
        var t = o("WAWebWidFactory").asUserWidOrThrow(e).toString();
        M.has(t) || w.add(t);
      });
      var A = [].concat(x, P);
      if (A.length > 0)
        try {
          var F,
            O,
            B = await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
              identityChanged: !1,
              sessionScope: o("WAWebSessionScope").SessionScope.DEFAULT,
              wids: A,
            }),
            W = (F = B == null ? void 0 : B.missedPrekeyCount) != null ? F : 0,
            q =
              (O = B == null ? void 0 : B.depletedPrekeyCount) != null ? O : 0;
          (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast] e2e sessions n=",
                " missed=",
                " depleted=",
                "",
              ])),
            A.length,
            W,
            q,
          ),
            o(
              "WAWebPostPrekeysDepletionMetric",
            ).maybePostPrekeysDepletionMetric({
              count: B == null ? void 0 : B.depletedPrekeyCount,
              prekeysFetchReason: o("WAWebWamEnumPrekeysFetchContext")
                .PREKEYS_FETCH_CONTEXT.SEND_MESSAGE,
              messageType: o("WAWebWamEnumMessageType").MESSAGE_TYPE.BROADCAST,
              deviceSizeBucket: r("WAWebWamNumberToSizeBucket")(k.length),
            }));
        } catch (e) {
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast] ensureE2ESessions failed n=",
                  ": ",
                  "",
                ])),
              A.length,
              e,
            )
            .tags("messaging")
            .sendLogs("broadcast-ensure-e2e-sessions-failed");
        }
      var U = await o("WAWebPhashUtils").phashV2(C),
        V = o("WAWebUserUtils").getMeDeviceLidOrThrow(),
        H = await o("WAWebPhashUtils").phashV2([].concat(k, [V])),
        G = new Map(),
        z = new Map(),
        j = [];
      if (
        (C.forEach(function (e) {
          if (e.isLid()) {
            j.push(e);
            var t = o("WAWebApiContact").getPhoneNumber(e);
            t != null && G.set(e.toString(), t);
          }
        }),
        o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
          j.length > 0)
      ) {
        var K = await o("WAWebApiContact").bulkGetContactRecord(j);
        K.forEach(function (e, t) {
          var n = e == null ? void 0 : e.username;
          n != null && z.set(j[t].toString(), n);
        });
      }
      var Q,
        X = x;
      try {
        Q = await h(S, i, x, w, P, y, U, G, z, g != null ? g : new Map());
      } catch (e) {
        if (
          e instanceof Error &&
          e.message.includes("senderSigningKeyPrivate")
        ) {
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast] corrupt sender key, retry full dist",
                ])),
            )
            .sendLogs("broadcast-sender-key-recovery");
          var Y =
            S.toString({ legacy: !0 }) +
            "::" +
            o("WAWebSignalCommonUtils").createSignalAddress(i);
          (await o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .storeSenderKey(Y, ""),
            await o("WAWebSignal").Session.deleteGroupSenderKeyInfo(S, i),
            await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
              identityChanged: !1,
              sessionScope: o("WAWebSessionScope").SessionScope.DEFAULT,
              wids: k,
            }),
            (X = k),
            (Q = await h(
              S,
              i,
              k,
              new Set(),
              [],
              y,
              U,
              G,
              z,
              g != null ? g : new Map(),
            )));
        } else throw e;
      }
      var J = Q,
        Z = J[0],
        ee = J[1],
        te = J[2],
        ne = o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(y),
        re = o("WAWebE2EProtoUtils").getBizNativeFlowName(y);
      (await o("WAWebSendMsgCommonApi").updateIdentityRange(b, k),
        await o("WAWebSignalProtocolStore")
          .getSignalProtocolStore()
          .flushBufferToDiskIfNotMemOnlyMode());
      var oe =
          ((n = y.messageContextInfo) == null ? void 0 : n.messageSecret) !=
          null
            ? await o("WAWebReportingTokenUtils").genReportingTokenBody(
                b.data,
                y,
              )
            : null,
        ae = await o("WAWebBroadcastMessageRPC").sendBroadcastMessageRPC({
          messageId: v.id,
          recipientJid: S,
          phash: H,
          messageType: ne,
          encryptedMessage: ee,
          keyDistribution: Z,
          deviceIdentity: te,
          reportingTokenBody: oe,
          businessMetadata: l,
          contextSource: f,
          nativeFlowName: re,
        }),
        ie = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(ae);
      if (ie.error) throw r("err")("[broadcast] Invalid ack from server");
      if (((a = ie.success) == null ? void 0 : a.error) != null)
        throw (
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast] server rejected message with error code ",
                "",
              ])),
            ie.success.error,
          ),
          new (o("WAWebHandleMsgError").MessageSentAckError)(ie.success.error)
        );
      (await o("WAWebBroadcastSenderKeyManager").markBroadcastHasSenderKey(
        X,
        R,
      ),
        o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[broadcast] sent rcpt=",
              " skDist=",
              "",
            ])),
          C.length,
          X.length,
        ));
    }
    async function h(e, t, n, a, i, l, s, u, c, d) {
      (u === void 0 && (u = new Map()),
        c === void 0 && (c = new Map()),
        d === void 0 && (d = new Map()));
      var m = o("WAWebSendMsgCommonApi").encodeAndPad(l);
      if (!m || m.byteLength === 0)
        throw r("err")(
          "[broadcast:encrypt-send] Encoded plaintext is empty for broadcast " +
            e.toString(),
        );
      var p = await o("WAWebSignal").Cipher.encryptSenderKeyMsgSignalProto(
        e,
        t,
        m,
      );
      if (!(p != null && p.ciphertext) || !(p != null && p.senderKeyBytes))
        throw r("err")(
          "[broadcast:encrypt-send] Sender key encryption failed for broadcast " +
            e.toString() +
            ", author: " +
            t.toString(),
        );
      var _ = p.ciphertext,
        g = p.senderKeyBytes,
        h = o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(l),
        y = null;
      n.length > 0 &&
        (y = await o("WAWebGetGroupKeyDistributionMsg").getKeyDistributionMsg(
          null,
          e,
          n,
          g,
          !0,
          s,
        ));
      var C = [],
        b = !1,
        v = 0;
      if (
        (y &&
          y.length > 0 &&
          y.forEach(function (e) {
            var t = e.ciphertext,
              n = e.participant,
              r = e.type;
            r === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg && (b = !0);
            var a = o("WAWebWidFactory").asUserWidOrThrow(n).toString(),
              i =
                n.device == null || n.device === o("WAJids").DEFAULT_DEVICE_ID,
              l = i ? u.get(a) : null,
              s = i ? c.get(a) : null,
              m = d.get(a);
            C.push(
              o("WAWap").wap(
                "to",
                {
                  jid: o("WAWebCommsWapMd").DEVICE_JID(n),
                  eph_setting:
                    m != null
                      ? o("WAWap").CUSTOM_STRING(m)
                      : o("WAWap").DROP_ATTR,
                  peer_recipient_pn:
                    l != null
                      ? o("WAWebCommsWapMd").USER_JID(l)
                      : o("WAWap").DROP_ATTR,
                  peer_recipient_username:
                    s != null
                      ? o("WAWap").CUSTOM_STRING(
                          o("WAWebUsernameTypes").serializeUsername(s),
                        )
                      : o("WAWap").DROP_ATTR,
                },
                o("WAWap").wap(
                  "enc",
                  {
                    v: o("WAWap").CUSTOM_STRING(
                      o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
                    ),
                    type: o("WAWap").CUSTOM_STRING(String(r)),
                  },
                  new Uint8Array(t),
                ),
              ),
            );
          }),
        i.length > 0 && s != null)
      ) {
        var S = await o(
          "WAWebGroupGetCompanionDsmPhashMsg",
        ).getCompanionDsmPhashMsg({
          companionDevices: i,
          dsmPhash: s,
          groupId: e,
          msgProtobuf: l,
        });
        S != null &&
          S.length > 0 &&
          S.forEach(function (e) {
            var t = e.ciphertext,
              n = e.participant,
              r = e.type;
            r === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg && (b = !0);
            var a = o("WAWebWidFactory").asUserWidOrThrow(n).toString(),
              i = d.get(a);
            C.push(
              o("WAWap").wap(
                "to",
                {
                  jid: o("WAWebCommsWapMd").DEVICE_JID(n),
                  eph_setting:
                    i != null
                      ? o("WAWap").CUSTOM_STRING(i)
                      : o("WAWap").DROP_ATTR,
                },
                o("WAWap").wap(
                  "enc",
                  {
                    v: o("WAWap").CUSTOM_STRING(
                      o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
                    ),
                    type: o("WAWap").CUSTOM_STRING(String(r)),
                  },
                  new Uint8Array(t),
                ),
              ),
            );
          });
      }
      (a.forEach(function (e) {
        var t = o("WAWebWidFactory").createWid(e);
        t.isLid() || v++;
        var n = u.get(e),
          r = c.get(e),
          a = d.get(e);
        C.push(
          o("WAWap").wap("to", {
            jid: o("WAWebCommsWapMd").USER_JID(t),
            eph_setting:
              a != null ? o("WAWap").CUSTOM_STRING(a) : o("WAWap").DROP_ATTR,
            peer_recipient_pn:
              n != null
                ? o("WAWebCommsWapMd").USER_JID(n)
                : o("WAWap").DROP_ATTR,
            peer_recipient_username:
              r != null
                ? o("WAWap").CUSTOM_STRING(
                    o("WAWebUsernameTypes").serializeUsername(r),
                  )
                : o("WAWap").DROP_ATTR,
          }),
        );
      }),
        v > 0 &&
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast] pn-fanout ",
                  "/",
                  "",
                ])),
              v,
              C.length,
            )
            .sendLogs("broadcast-pn-fanout-to-node"));
      var R = null;
      C.length > 0 && (R = o("WAWap").wap("participants", null, C));
      var L = o("WAWap").wap(
          "enc",
          {
            v: o("WAWap").CUSTOM_STRING(
              o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
            ),
            type: o("WAWap").CUSTOM_STRING("skmsg"),
            mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(h),
          },
          _,
        ),
        E = null;
      if (b) {
        var k = await o("WAWebAdvSignatureApi").getADVEncodedIdentity();
        E = o("WAWap").wap("device-identity", null, k);
      }
      return [R, L, E];
    }
    l.encryptAndSendBroadcastMsg = g;
  },
  98,
);
