__d(
  "WAService",
  [
    "MsgrSchedulerQPL",
    "PersistedQueueApi",
    "TaskSchedulerPriority",
    "WAAbPropsInit",
    "WABaseGlobals",
    "WACastStanzas",
    "WAComms",
    "WACommsInit",
    "WACryptoLibraryConfig",
    "WACryptoManager",
    "WACryptoManagerUtils",
    "WADanglingQueue",
    "WADeviceNotificationFlushable",
    "WAGetClockSkewApi",
    "WAGlobals",
    "WAJids",
    "WAMPSFlushable",
    "WAOfflineUtils",
    "WAOneQueue",
    "WAProtocolQueue",
    "WAPullMode",
    "WATagsLogger",
    "WATimeUtils",
    "WAWaitForComms",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = o("WATagsLogger").TAGS(["backend"]);
    async function d(t) {
      var n,
        a = t.config,
        i = t.dependencies,
        l = t.getCommsConfig,
        d = t.hmacKey,
        m = t.qpl,
        p = t.regData,
        _ = t.serverRPC;
      c.LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "initWAInfra for deviceJid: ",
            "",
          ])),
        p.deviceJid,
      );
      var f = o("WACryptoManagerUtils").createCryptoManager(p.regInfo),
        g = o("WAProtocolQueue").protocolQueue(),
        h = new (o("WAOneQueue").WAOneQueue)({
          castAcks: o("WACastStanzas").castStanzasToServer,
          context: { cryptoManager: f.manager },
          danglingQueue: { clear: o("WADanglingQueue").danglingQueueClear },
          enqueuePriority: o("TaskSchedulerPriority").BLOCKING_PRIORITY,
          flushables: [
            o("WADeviceNotificationFlushable").deviceNotificationFlushable,
            o("WAMPSFlushable").mpsFlushable,
            o("WAProtocolQueue").pqFlushable,
            o("WACryptoManager").cryptoManagerFlushable(f.manager),
          ],
          mode: o("WAOfflineUtils").ServerRPCMode.INIT,
          promotionTimeoutMs: 200,
          pullMode: new (o("WAPullMode").PullMode)(
            o("WAPullMode").defaultOfflineBatchSize,
            {
              isAdaptiveLowWatermarkEnabled: function () {
                return r("gkx")("29355");
              },
              onAdaptiveStanzaNotFlushed: function () {
                return o("WAMPSFlushable").mpsFlushable.maybeFlushOffline();
              },
            },
          ),
          schedulerLifecycleListener: o(
            "MsgrSchedulerQPL",
          ).makeMsgrSchedulerQPLListener({ defaultSamplingRate: 8e3 }),
          schedulerName: "wa",
        });
      (o("WADanglingQueue").initDanglingQueue(
        o("PersistedQueueApi").persistedQueueApi(),
      ),
        o("WABaseGlobals").setGlobals({
          myJids: { deviceJid: p.deviceJid, userJid: p.userJid },
          jidUtils: o("WAJids").createJidUtils({ platform: "msgr" }),
        }),
        o("WAGlobals").setGlobals({
          config: a,
          dependencies: i,
          myJids: { deviceJid: p.deviceJid, userJid: p.userJid },
          waOneQueue: h,
          hmacKey: d,
          qpl: m,
        }),
        o("WACryptoLibraryConfig").setCryptoLibraryConfig({
          signalFutureMessagesMax: a.getSignalFutureMessagesMax(),
          S508658AutoAcknowledgeStaleSessions: !1,
          isPqKeysUploadEnabled: a.isPqKeysUploadEnabled(),
          isPq1on1MessageEnabled: a.isPq1on1MessageEnabled(),
          archiveReplacedSessionOnRebuild:
            (n =
              a.isArchiveReplacedSessionOnRebuildEnabled == null
                ? void 0
                : a.isArchiveReplacedSessionOnRebuildEnabled()) != null
              ? n
              : !1,
        }));
      var y = await o("WAGetClockSkewApi").getClockSkew(),
        C = y.clockSkew;
      (o("WATimeUtils").setClockSkew(C),
        await o("WAAbPropsInit").initAbProps());
      function b() {
        return (
          c.LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "New comms connection",
              ])),
          ),
          o("WACommsInit")
            .initComms({
              stanzaHandler: _.handleStanza,
              getCommsConfig: l,
              regInfo: p.regInfo,
              oneQueue: h,
              fullCommsSync: !0,
            })
            .catch(function (e) {
              o("WAWaitForComms").failComms(e);
            }),
          o("WAWaitForComms").waitForComms()
        );
      }
      return (
        c.LOG(
          u || (u = babelHelpers.taggedTemplateLiteralLoose(["Worker inited"])),
        ),
        {
          oneQueue: h,
          protocolQueue: g,
          startComms: b,
          stopComms: function () {
            return o("WAComms").stopComms();
          },
        }
      );
    }
    l.makeWAService = d;
  },
  98,
);
