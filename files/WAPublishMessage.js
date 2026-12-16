__d(
  "WAPublishMessage",
  [
    "FBLogger",
    "WADeleteReceiptsApi",
    "WAGenReportingMeta",
    "WAGlobals",
    "WAIdentityChangeCutoff",
    "WAJids",
    "WAKeyChangedRecipientsError",
    "WALoadReceiptApi",
    "WALogger",
    "WAMsg",
    "WASaveReceiptApi",
    "WASendMsgInternal",
    "WASentBytesCache",
    "WATimeUtils",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    async function c(e, t) {
      var n = e.identities,
        r = e.messagePayload,
        a = {
          author: r.protocolMsgId.author,
          chat: r.protocolMsgId.chat,
          externalId: r.protocolMsgId.externalId,
        },
        i = await o("WALoadReceiptApi").loadReceipt(a),
        l = i.success ? i.value : null,
        s = o("WAIdentityChangeCutoff").excludeChangedAtReceipt(r, n, l);
      if (l != null) return { receipt: l, excludedDevices: s };
      var u = new Map();
      for (var c of n) {
        var d = c[0],
          m = c[1];
        for (var p of m) {
          var _ = p[0],
            f = p[1];
          _ !== o("WAGlobals").getMyDeviceJid() && u.set(_, { pubKey: f });
        }
      }
      for (var g of s) u.delete(g);
      o("WAIdentityChangeCutoff").failIfNoContactLeft(
        "receipt",
        Array.from(s),
        u.keys(),
      );
      var h = new Set(),
        y = { permittedIdentitiesPerDevice: u, recipientDevices: h, id: a };
      return (
        t.addPoint("save_receipts_start"),
        await o("WASaveReceiptApi").saveReceipt(y),
        t.addPoint("save_receipts_end"),
        { receipt: y, excludedDevices: s }
      );
    }
    async function d(t, n) {
      var a = t.identities,
        i = t.messagePayload,
        l = t.sendIdentity,
        u = l === void 0 ? !1 : l;
      n.addPoint("prepare_receipt_start");
      var d = await c({ messagePayload: i, identities: a }, n),
        _ = d.excludedDevices,
        f = d.receipt;
      (n.addPoint("prepare_receipt_end"),
        n.addPoint("calculate_recipients_start"));
      var g = i.backupDirective,
        h = i.frankingKey,
        y = i.frankingVersion,
        C = i.messageBytes,
        b = i.messageType,
        v = i.protocolMsgId,
        S = m(f.permittedIdentitiesPerDevice),
        R =
          b.type === "text" && b.invitedParticipantUserJid != null
            ? S.filter(function (e) {
                return (
                  e.user === b.invitedParticipantUserJid ||
                  e.user === o("WAGlobals").getMyUserJid()
                );
              })
            : S;
      n.addPoint("calculate_recipients_end", {
        int: { recipientsCount: R.length },
      });
      var L =
          b.type === "text" && b.invitedParticipantUserJid != null
            ? b.invitedParticipantUserJid
            : v.chat,
        E = v.chat === o("WAGlobals").getMyUserJid();
      if (R.length === 0 && !E)
        throw r("FBLogger")("wmi").mustfixThrow(
          "Trying to send a message with no recipients",
        );
      if (R.length === 0 && E)
        return {
          serverResponse: {
            type: "success",
            ts: o("WATimeUtils").unixTime(),
            phash: { type: "ok" },
            count: null,
            reportingMeta: null,
          },
          encryption: {
            type: "user",
            messageTo: o("WAGlobals").getMyUserJid(),
            participants: [],
            phash: "",
          },
        };
      var k = u
          ? await o("WAGlobals")
              .getWaOneQueue()
              .enqueue(
                function (e) {
                  var t = e.cryptoManager;
                  return p(t);
                },
                {
                  operationType: "get_my_device_identity",
                  flush: !1,
                  afterInit: !0,
                },
              )
          : null,
        I = await (b.isRevoked === !0
          ? Promise.resolve(null)
          : o("WAGenReportingMeta").genReportingMeta(C.bytes, h, y)),
        T = await o("WASendMsgInternal")
          .sendMessageV2(
            {
              type: "chat",
              messageBytes: C,
              chat: L,
              deviceIdentity: k,
              messageType: b,
              protocolMsgId: v,
              externalId: v.externalId,
              recipients: R,
              reportingMeta: I,
              backupDirective: g,
              pinReceiptIdentities: !0,
              cutoff: {
                excludedDevices: _,
                identitySeqAtClick: i.identitySeqAtClick,
              },
            },
            n,
          )
          .catch(async function (t) {
            throw (
              o("WAKeyChangedRecipientsError").isKeyChangedRecipientsError(t) &&
                (await o("WADeleteReceiptsApi")
                  .deleteReceipts([o("WAMsg").craftWAMsgIdString(f.id)])
                  .catch(function (t) {
                    o("WALogger").ERROR(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "Failed to drop the receipt after a key change: ",
                          "",
                        ])),
                      t,
                    );
                  })),
              t
            );
          }),
        D = T.serverResponse;
      return (
        D.type === "success" &&
          (await o("WASentBytesCache")
            .sentBytesCache()
            .saveSentBytes({
              ts: D.ts,
              frankingKey: h,
              frankingVersion: y,
              messageBytes: C,
              backupDirective: g,
              messageType: b,
              protocolMsgId: v,
              waMsgId: o("WAMsg").craftWAMsgIdString({
                author: v.author,
                chat: v.chat,
                externalId: v.externalId,
              }),
            })
            .catch(function (e) {
              o("WALogger").ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "sendWrittenMsg failed to save sent bytes to cache: ",
                    "",
                  ])),
                e,
              );
            })),
        T
      );
    }
    function m(e) {
      var t = new Map();
      return (
        e.forEach(function (e, n) {
          var r = e.pubKey,
            a = o("WAJids").extractUserJid(n),
            i = { identity: r, jid: n },
            l = t.get(a) || [];
          (l.push(i), t.set(a, l));
        }),
        Array.from(t, function (e) {
          var t = e[0],
            n = e[1];
          return { devicesInfo: n, user: t };
        })
      );
    }
    async function p(e) {
      try {
        var t = await e.storage.loadIdentities(o("WAGlobals").getMyUserJid()),
          n = t.get(o("WAGlobals").getMyDeviceJid());
        if (n != null) return n;
        throw r("err")("missing-identity");
      } catch (e) {
        o("WALogger").ERROR(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "Error loading current device identity ",
              "",
            ])),
          e,
        );
      }
    }
    l.publishMessage = d;
  },
  98,
);
