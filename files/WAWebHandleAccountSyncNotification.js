__d(
  "WAWebHandleAccountSyncNotification",
  [
    "WADeprecatedWapParser",
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWap",
    "WAWebAccountSyncJob",
    "WAWebAdvHandlerApi",
    "WAWebApiPendingDeviceSync",
    "WAWebBackendEventBus",
    "WAWebBizBroadcastDeviceRemovalCleanup",
    "WAWebBizCoexUtils",
    "WAWebCommsWapMd",
    "WAWebContactSyncLogger",
    "WAWebFetchAndUpdateBlocklistJob",
    "WAWebGetDisappearingModeJob",
    "WAWebJidToWid",
    "WAWebOfflineDeviceCache",
    "WAWebOfflineHandler",
    "WAWebPDFNTypes",
    "WAWebSetUsernameJob",
    "WAWebTextStatusAccountSyncNotification",
    "WAWebUpdateAllPrivacySettings",
    "WAWebUpdateDisappearingModeForContact",
    "WAWebUserDisclosureCollection",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsMeUser",
    "WAWebUserPrefsMultiDevice",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
    "WAWebWorkerSafeBackendApi",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(e) {
      var t,
        n = e.maybeChild("key-index-list"),
        r =
          n == null
            ? null
            : {
                ts: n.attrTime("ts"),
                signedKeyIndexBytes: n.hasContent() ? n.contentBytes() : null,
                expectedTs:
                  (t = n.maybeAttrTime("expected_ts")) != null ? t : void 0,
              },
        a = e.mapChildrenWithTag("device", function (t) {
          var n,
            r = t.attrDeviceJid("jid");
          if (
            (r != null && r.endsWith("@hosted")) ||
            (r != null && r.endsWith("@hosted.lid"))
          ) {
            var a,
              i =
                (a = o("WAWebWidFactory").createHostedDeviceWidOrThrow(r)) ==
                null
                  ? void 0
                  : a.device;
            if (i == null || i !== o("WAWebBizCoexUtils").HOSTED_DEVICE_ID)
              throw e.createParseError("invalid hosted device jid");
            return {
              id: i,
              keyIndex: t.maybeAttrInt("key-index"),
              isHosted: !0,
            };
          }
          return {
            id:
              (n = o("WAWebWidFactory").createWid(
                t.attrDeviceJid("jid"),
              ).device) != null
                ? n
                : o("WAJids").DEFAULT_DEVICE_ID,
            keyIndex: t.maybeAttrInt("key-index"),
          };
        });
      return a.length === 0 ? null : { deviceList: a, keyIndex: r };
    }
    var d = [
        "status",
        "text_status",
        "privacy",
        "devices",
        "blocklist",
        "picture",
        "cover_photo",
        "tos",
        "disappearing_mode",
        "notice",
        "user",
        "biz_opt_out_list",
      ],
      m = new (r("WADeprecatedWapParser"))(
        "incomingAccountSyncNotification",
        function (e) {
          e.assertTag("notification");
          var t = {
              stanzaId: e.attrString("id"),
              ts: e.attrTime("t"),
              from: o("WAWebJidToWid").deviceJidToDeviceWid(
                e.attrDeviceJid("from"),
              ),
            },
            n = d.find(function (t) {
              return e.hasChild(t);
            });
          if (n == null)
            throw e.createParseError("notification type not supported");
          e: {
            if (n === "status") {
              var r = e.child("status"),
                a = r.hasAttr("action") ? r.attrString("action") : void 0;
              return babelHelpers.extends(
                {
                  type: o("WAWebAccountSyncJob").AccountSyncType.STATUS,
                  action: a,
                },
                t,
              );
            }
            if (n === "text_status") {
              var i = e.child("text_status"),
                l = i.hasAttr("action") ? i.attrString("action") : void 0,
                s = i.hasAttr("text") ? i.attrString("text") : void 0,
                u = i.hasChild("emoji") ? i.child("emoji") : void 0,
                m =
                  u != null && u.hasAttr("content")
                    ? u == null
                      ? void 0
                      : u.attrString("content")
                    : void 0,
                p = i.hasAttr("ephemeral_duration_sec")
                  ? i.attrInt("ephemeral_duration_sec")
                  : void 0,
                _ = i.hasAttr("last_update_time")
                  ? i.attrString("last_update_time")
                  : void 0;
              return babelHelpers.extends(
                {
                  type: o("WAWebAccountSyncJob").AccountSyncType.TEXT_STATUS,
                  action: l,
                  text: s,
                  emoji: m,
                  ephemeralDurationSeconds: p,
                  lastUpdateTime: _,
                },
                t,
              );
            }
            if (n === "privacy")
              return babelHelpers.extends(
                { type: o("WAWebAccountSyncJob").AccountSyncType.PRIVACY },
                t,
              );
            if (n === "devices")
              return babelHelpers.extends(
                {
                  type: o("WAWebAccountSyncJob").AccountSyncType.DEVICES,
                  devices: c(e.child("devices")),
                },
                t,
              );
            if (n === "blocklist") {
              var f = e.child("blocklist"),
                g = [];
              return (
                o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
                  f.forEachChildWithTag("item", function (e) {
                    var t = e.maybeAttrString("username"),
                      n = o("WAWebJidToWid").userJidToUserWid(
                        e.attrUserJid("jid"),
                      );
                    t != null &&
                      g.push({
                        userId: n,
                        username: o("WAWebUsernameTypes").asUsername(t),
                      });
                  }),
                babelHelpers.extends(
                  {
                    type: o("WAWebAccountSyncJob").AccountSyncType.BLOCKLIST,
                    usernames: g,
                  },
                  t,
                )
              );
              break e;
            }
            if (n === "picture")
              return babelHelpers.extends(
                { type: o("WAWebAccountSyncJob").AccountSyncType.PICTURE },
                t,
              );
            if (n === "cover_photo")
              return babelHelpers.extends(
                { type: o("WAWebAccountSyncJob").AccountSyncType.COVER_PHOTO },
                t,
              );
            if (n === "tos") {
              var h = e.child("tos"),
                y = [];
              return (
                h.forEachChildWithTag("notice", function (e) {
                  var t = e.maybeAttrString("state") !== "false",
                    n = e.attrString("id");
                  y.push({ id: n, state: t });
                }),
                babelHelpers.extends(
                  {
                    type: o("WAWebAccountSyncJob").AccountSyncType.TOS,
                    notices: y,
                  },
                  t,
                )
              );
              break e;
            }
            if (n === "disappearing_mode") {
              var C = e.child("disappearing_mode"),
                b,
                v,
                S;
              return (
                C.hasAttr("action")
                  ? (b = C.attrString("action"))
                  : ((v = C.attrInt("duration")), (S = C.attrInt("t"))),
                babelHelpers.extends({}, t, {
                  type: o("WAWebAccountSyncJob").AccountSyncType
                    .DISAPPEARING_MODE,
                  action: b,
                  disappearingModeDuration: v,
                  disappearingModeSettingTimestamp: S,
                })
              );
              break e;
            }
            if (n === "notice") {
              var R = e.child("notice");
              return babelHelpers.extends(
                {
                  type: o("WAWebAccountSyncJob").AccountSyncType.NOTICE,
                  noticeId: R.attrString("id"),
                  noticeStage: R.maybeAttrString("stage"),
                  noticeVersion: R.maybeAttrString("version"),
                  noticeTimestamp: R.attrInt("t"),
                },
                t,
              );
            }
            if (n === "user") {
              var L = e.child("user"),
                E = L.maybeAttrString("state") === "AI available";
              return babelHelpers.extends(
                {
                  type: o("WAWebAccountSyncJob").AccountSyncType.USER,
                  isAiAvailable: E,
                },
                t,
              );
            }
            if (n === "biz_opt_out_list") {
              var k = e.child("biz_opt_out_list"),
                I = k.mapChildren(function (e) {
                  return {
                    action: e.attrString("action"),
                    biz_jid: e.attrUserJid("biz_jid"),
                  };
                }),
                T = k.maybeAttrString("dhash"),
                D = k.maybeAttrString("prev_dhash");
              return babelHelpers.extends(
                {
                  type: o("WAWebAccountSyncJob").AccountSyncType.OPTOUTLIST,
                  list: I,
                  dhash: T,
                  prevDhash: D,
                },
                t,
              );
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                n,
            );
          }
        },
      );
    async function p(t) {
      var n = t.devices,
        r = t.wid,
        a = o("WAWebUserUtils").getMeLidUserOrThrow(),
        i = o("WAWebUserPrefsMeUser").getMaybeMePnUser();
      if (!o("WAWebUserUtils").isMeAccount(r))
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "wid-is-not-self",
                ])),
            )
            .sendLogs("wid-is-not-self"),
          [{ wid: r, devices: n }]
        );
      var l = [{ wid: a, devices: n }];
      return (i != null && l.push({ wid: i, devices: n }), l);
    }
    async function _(e) {
      var t = m.parse(e);
      if (t.error)
        return (
          o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Parsing Error: ",
                "",
              ])),
            t.error.toString(),
          ),
          Promise.reject(t.error)
        );
      var n = t.success,
        r = o("WAWap").wap("ack", {
          id: o("WAWap").CUSTOM_STRING(n.stanzaId),
          to: o("WAWebCommsWapMd").JID(n.from),
          class: "notification",
          type: "account_sync",
        });
      e: {
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.STATUS) break e;
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.TEXT_STATUS) {
          await o(
            "WAWebTextStatusAccountSyncNotification",
          ).applyTextStatusAccountSync(n);
          break e;
        }
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.DEVICES)
          return f(n, r);
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.PICTURE) {
          await o("WAWebAccountSyncJob").getAndUpdateProfilePicture();
          break e;
        }
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.COVER_PHOTO)
          break e;
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.PRIVACY) {
          await y(n.from);
          break e;
        }
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.BLOCKLIST) {
          (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
            n.usernames != null &&
            (await o("WAWebSetUsernameJob").setUsernamesJob(n.usernames)),
            o("WAWebFetchAndUpdateBlocklistJob").fetchAndUpdateBlocklist(
              "notification",
            ));
          break e;
        }
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.OPTOUTLIST) {
          await g(n);
          break e;
        }
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.TOS) {
          n.notices &&
            o("WAWebAccountSyncJob").updateTosStateFromAccountSync(n.notices);
          break e;
        }
        if (
          n.type === o("WAWebAccountSyncJob").AccountSyncType.DISAPPEARING_MODE
        ) {
          await C(n);
          break e;
        }
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.NOTICE) {
          await h(n);
          break e;
        }
        if (n.type === o("WAWebAccountSyncJob").AccountSyncType.USER) {
          n.isAiAvailable === !0 &&
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "Receieved account sync notification for Ai Available",
                ])),
            );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n.type,
        );
      }
      return r;
    }
    async function f(e, t) {
      if (
        o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeFromRestartComplete()
      ) {
        if (
          o(
            "WAWebOfflineHandler",
          ).OfflineMessageHandler.isResumeOnSocketDisconnectInProgress()
        )
          return (
            await o("WAWebApiPendingDeviceSync").addUserToPendingDeviceSync([
              e.from.toString(),
            ]),
            t
          );
      } else
        return (
          o(
            "WAWebOfflineDeviceCache",
          ).OfflinePendingDeviceCache.addOfflinePendingDevice(
            e.from.toString(),
            t,
          ),
          "NO_ACK"
        );
      var n = e.devices;
      if (n) {
        var r,
          a,
          i = await p({
            wid: o("WAWebWidFactory").asUserWidOrThrow(e.from),
            devices: n,
          });
        await o("WAWebAdvHandlerApi").handleADVDeviceSyncResult(i);
        var l = new Set(
          (r =
            (a = n.deviceList) == null
              ? void 0
              : a.map(function (e) {
                  return e.id;
                })) != null
            ? r
            : [],
        );
        await o(
          "WAWebBizBroadcastDeviceRemovalCleanup",
        ).cleanupCampaignsWithInvalidDevices(l);
      } else await o("WAWebAccountSyncJob").getDevices("notification");
      return t;
    }
    async function g(e) {
      var t = o("WAWebUserPrefsMultiDevice").getOptOutListHash(),
        n = e.dhash,
        r = e.list,
        a = e.prevDhash;
      if (t !== a) {
        o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
          "updateOptOutList",
        );
        return;
      } else
        n != null &&
          (r == null ||
            r.forEach(async function (e) {
              var t = e.action,
                n = e.biz_jid,
                r = t === "block",
                a = o("WAWebJidToWid").userJidToUserWid(n);
              await o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
                "updateOptOutListModelInCollection",
                { targetWid: a, isBlocked: r },
              );
            }),
          await o("WAWebUserPrefsMultiDevice").setOptOutlistHash(n));
    }
    async function h(e) {
      var t = e.noticeId,
        n = e.noticeStage,
        r = e.noticeTimestamp,
        a = e.noticeVersion;
      if (t != null && t !== "" && n != null && a != null && r != null) {
        var i = n === o("WAWebPDFNTypes").NOTICE_STAGES.PDFN_ACCEPTED;
        (await o(
          "WAWebUserDisclosureCollection",
        ).UserDisclosureCollection.updateNoticeStage({
          id: t,
          accepted: i,
          policyVersion: a,
        }),
          o("WAWebAccountSyncJob").updateTosStateFromAccountSync([
            { id: t, state: i, timestamp: o("WATimeUtils").castToUnixTime(r) },
          ]));
      }
    }
    async function y(e) {
      var t = await o(
        "WAWebUpdateAllPrivacySettings",
      ).forceUpdateAllPrivacySettings(e);
      o("WAWebBackendEventBus").BackendEventBus.triggerAccountSyncForPrivacy(
        babelHelpers.extends({}, t, {
          privacySettings: o("WAWebUserPrefsGeneral").getUserPrivacySettings(),
        }),
      );
    }
    async function C(e) {
      var t = e.action,
        n = e.from,
        r = e.disappearingModeDuration,
        a = e.disappearingModeSettingTimestamp;
      if (t === "modify") {
        var i = await o("WAWebGetDisappearingModeJob").getDisappearingMode(
          n,
          o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN.DM_FORCE_REFRESH,
        );
        i.error == null &&
          i.disappearingModeDuration != null &&
          i.disappearingModeSettingTimestamp != null &&
          ((r = i.disappearingModeDuration),
          (a = i.disappearingModeSettingTimestamp));
      }
      r != null &&
        a != null &&
        (await o(
          "WAWebUpdateDisappearingModeForContact",
        ).updateDisappearingModeForContact({
          contactId: n,
          newDuration: r,
          newSettingTimestamp: a,
        }));
    }
    l.handleAccountSyncNotification = _;
  },
  98,
);
