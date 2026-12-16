__d(
  "WAWebIdentityChangeApi",
  [
    "WAJids",
    "WALogger",
    "WAWebAdvUpdateParticipantApi",
    "WAWebApiContact",
    "WAWebApiDeviceList",
    "WAWebBackendApi",
    "WAWebBizCoexUtils",
    "WAWebContactSystemMsg",
    "WAWebDeviceListPk",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebIdentityCutoffCounters",
    "WAWebMsgType",
    "WAWebOfflineDeviceCache",
    "WAWebProtobufsAdv.pb",
    "WAWebSchemaChat",
    "WAWebSecurityCodeApi",
    "WAWebSendTcTokenWhenDeviceIdentityChange",
    "WAWebSenderKeyRotationGating",
    "WAWebSignal",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t) {
      var n,
        r = (n = e.device) != null ? n : o("WAJids").DEFAULT_DEVICE_ID,
        a = o("WAWebWidFactory").asUserWidOrThrow(e);
      if (r === o("WAJids").DEFAULT_DEVICE_ID) {
        await u({ wid: a });
        var i = await o(
          "WAWebSecurityCodeApi",
        ).addSecurityCodeChangedNotifications({ user: a, offline: t });
        return (
          o(
            "WAWebSendTcTokenWhenDeviceIdentityChange",
          ).sendTcTokenWhenDeviceIdentityChange(a),
          i
        );
      }
      o(
        "WAWebSenderKeyRotationGating",
      ).isSenderKeyIdentityChangeRotationEnabled() &&
        o("WAWebUserUtils").isContactCompanion(e) &&
        (await d(a, r));
    }
    async function u(t) {
      var n = t.fromRetry,
        a = t.offline,
        i = t.stanzaLid,
        l = t.wid,
        s = [o("WAJids").DEFAULT_DEVICE_ID],
        u = [o("WAJids").DEFAULT_DEVICE_ID],
        d = !1;
      if (n === !0) await c(l);
      else if (a === !0)
        (o(
          "WAWebOfflineDeviceCache",
        ).OfflinePendingDeviceCache.addOfflinePendingDevice(String(l), null),
          await o(
            "WAWebAdvUpdateParticipantApi",
          ).updateGroupParticipantsForIdentityChange(
            l,
            u,
            s,
            "updateParticipantsForIdentityChange",
          ));
      else {
        var m = await o("WAWebApiDeviceList").getDeviceRecord(l);
        if (
          (m &&
            !m.deleted &&
            (m.devices.forEach(function (e) {
              e.id !== o("WAJids").DEFAULT_DEVICE_ID && s.push(e.id);
            }),
            m.advAccountType ===
              o("WAWebProtobufsAdv.pb").ADVEncryptionType.HOSTED && (d = !0)),
          Promise.all(
            s.map(function (t) {
              return t === o("WAJids").DEFAULT_DEVICE_ID
                ? Promise.resolve()
                : o("WAWebSignal")
                    .Session.deleteRemoteInfo(
                      o("WAWebWidFactory").createDeviceWidFromUserAndDevice(
                        l.user,
                        l.server,
                        t,
                      ),
                    )
                    .catch(function (t) {
                      o("WALogger")
                        .WARN(
                          e ||
                            (e = babelHelpers.taggedTemplateLiteralLoose([
                              "clearDeviceRecordForIdentityChange: companion identity removal failed",
                            ])),
                        )
                        .catching(r("getErrorSafe")(t));
                    });
            }),
          ),
          await Promise.all([
            o(
              "WAWebAdvUpdateParticipantApi",
            ).updateGroupParticipantsForIdentityChange(
              l,
              u,
              s,
              "updateParticipantsForIdentityChange",
            ),
            o("WAWebApiDeviceList").createOrReplaceDeviceRecord({
              id: o("WAWebDeviceListPk").createDeviceListPK(l),
              deleted: !0,
            }),
          ]),
          d === !0)
        ) {
          (await o("WAWebApiContact").updateContactAdvHostedType(
            l,
            o("WAWebProtobufsAdv.pb").ADVEncryptionType.E2EE,
          ),
            o("WAWebBackendApi").frontendFireAndForget(
              "updateContactAdvAccountType",
              {
                contactId: o("WAWebWidFactory").asUserWidOrThrow(l),
                advAccountType: o("WAWebProtobufsAdv.pb").ADVEncryptionType
                  .E2EE,
              },
            ));
          var p = [l.toString()];
          if (l.isLid()) {
            var _ = o("WAWebApiContact").getPnIfLidIsLatestMapping(l);
            _ != null && p.push(_.toString());
          } else i != null && p.push(i.toString());
          var f = await o("WAWebSchemaChat").getChatTable().bulkGet(p, !1),
            g = f.find(Boolean);
          if (g != null) {
            var h = o("WAWebWidFactory").createWid(g.id),
              y = o("WAWebContactSystemMsg").genNotificationMsg(h, {
                type: "e2e_notification",
                kind: o("WAWebMsgType").MsgKind.E2eNotification,
                subtype: "encrypt_now",
                templateParams: [],
              });
            await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
              chatId: r("nullthrows")(y.from),
              newMsg: y,
              handleSingleMsgOrigin: "bizStateChangeNotification",
            });
          }
          o("WAWebBizCoexUtils").triggerUsyncForCoexUpdate(l);
        }
      }
    }
    async function c(e) {
      o(
        "WAWebSenderKeyRotationGating",
      ).isSenderKeyIdentityChangeRotationEnabled() &&
        (await o(
          "WAWebAdvUpdateParticipantApi",
        ).updateGroupParticipantsForIdentityChange(
          e,
          [o("WAJids").DEFAULT_DEVICE_ID],
          [o("WAJids").DEFAULT_DEVICE_ID],
          "updateGroupParticipantsForRetryIdentityChange",
        ));
    }
    async function d(e, t) {
      var n = o("WAWebApiContact").getAlternateUserWid(e),
        r = n == null ? [e] : [e, n];
      try {
        await Promise.all(
          r.map(function (e) {
            return o(
              "WAWebAdvUpdateParticipantApi",
            ).updateGroupParticipantsForIdentityChange(
              e,
              [t],
              [t],
              "updateGroupParticipantsForCompanionIdentityChange",
            );
          }),
        );
      } catch (e) {
        throw (
          o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
            "web.e2e.identity_cutoff.companion_flag_failed",
          ),
          e
        );
      }
    }
    ((l.handleNewIdentityImpl = s),
      (l.clearDeviceRecordForIdentityChangeImpl = u));
  },
  98,
);
