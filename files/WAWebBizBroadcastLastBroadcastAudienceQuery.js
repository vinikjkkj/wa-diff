__d(
  "WAWebBizBroadcastLastBroadcastAudienceQuery",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBizBroadcastBlockedUserIds",
    "WAWebBizBroadcastLastBroadcastAnchor",
    "WAWebDBMessageRangeBounds",
    "WAWebDBMessageRangeIndex",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebRunInBatches",
    "WAWebSchemaChat",
    "WAWebSchemaMessage",
    "WAWebSchemaMessageInfo",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 2 * o("WATimeUtils").DAY_SECONDS,
      c = 32,
      d = new Set([
        (s = o("WAWebMsgType")).MSG_TYPE.CIPHERTEXT,
        s.MSG_TYPE.DEBUG_PLACEHOLDER,
        s.MSG_TYPE.POLL_UPDATE,
        s.MSG_TYPE.REACTION_ENC,
        s.MSG_TYPE.REVOKED,
        s.MSG_TYPE.UNKNOWN,
      ]);
    async function m(e) {
      var t = e.anchorStanzaId,
        n = e.recipients,
        r = e.sentAtS,
        o = await f();
      if (o == null) return { kind: "unavailable", reason: "data_unavailable" };
      var a = n.filter(function (e) {
          var t = e.chatWid,
            n = e.lid;
          return !o.has(t) && !o.has(n);
        }),
        i = await Promise.all([g(a, t, r), C(a, t)]),
        l = i[0],
        s = i[1];
      return { kind: "available", readLids: s, repliedLids: l };
    }
    async function p(e) {
      var t = await o(
        "WAWebBizBroadcastLastBroadcastAnchor",
      ).findLastBroadcastAnchor(e);
      return t == null
        ? null
        : babelHelpers.extends({}, t, {
            recipients: t.recipients.map(function (e) {
              var t = e.chatWid,
                n = e.lid;
              return {
                chatJid: o("WAWebWidToJid").widToUserJid(t),
                lidJid: o("WAWebWidToJid").userLidtoLidUserJid(n),
              };
            }),
          });
    }
    async function _(e) {
      var t = e.anchorStanzaId,
        n = e.recipients,
        r = e.sentAtS,
        a = await m({
          anchorStanzaId: t,
          recipients: n.map(function (e) {
            var t = e.chatJid,
              n = e.lidJid;
            return {
              chatWid: o("WAWebWidFactory").createUserWidOrThrow(t),
              lid: o("WAWebWidFactory").createUserLidOrThrow(n),
            };
          }),
          sentAtS: r,
        });
      return a.kind === "available"
        ? {
            kind: "available",
            readLids: a.readLids.map(o("WAWebWidToJid").userLidtoLidUserJid),
            repliedLids: a.repliedLids.map(
              o("WAWebWidToJid").userLidtoLidUserJid,
            ),
          }
        : a;
    }
    async function f() {
      try {
        return await o("WAWebBizBroadcastBlockedUserIds").getBlockedUserIds();
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[bb-second-send-audience] blocklist read failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bb-second-send-audience-data-unavailable", {
              sampling: 0,
              sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
              skipFBLoggerReporting: !0,
            }),
          null
        );
      }
    }
    async function g(e, t, n) {
      var r = [];
      return (
        await o("WAWebRunInBatches").runInBatches(
          e,
          async function (e) {
            var a = await o("WAWebSchemaChat")
                .getChatTable()
                .anyOf(
                  ["accountLid"],
                  e.map(function (e) {
                    var t = e.lid;
                    return t.toString();
                  }),
                  { shouldDecrypt: !1 },
                ),
              i = new Map(
                a.map(function (e) {
                  return [e.accountLid, e.id];
                }),
              ),
              l = await Promise.all(
                e.map(function (e) {
                  var r = e.lid,
                    a = i.get(r.toString());
                  return a == null
                    ? !1
                    : h(o("WAWebWidFactory").createWid(a), t, n);
                }),
              );
            e.forEach(function (e, t) {
              var n = e.lid;
              l[t] && r.push(n);
            });
          },
          { batchSize: c },
        ),
        r
      );
    }
    async function h(e, t, n) {
      var r = await o("WAWebDBMessageRangeBounds").getLastMessageTimestamp(e);
      if (r == null || r <= n) return !1;
      var a = !1;
      return (
        await o("WAWebSchemaMessage")
          .getMessageTable()
          .between(
            ["messageRangeIndex"],
            o("WAWebDBMessageRangeBounds").beginningOfMessageRange(
              e,
              o("WAWebDBMessageRangeIndex").MessagePropertyType
                .IncomingChatMessage,
              n,
            ),
            o("WAWebDBMessageRangeBounds").endOfMessageRange(
              e,
              o("WAWebDBMessageRangeIndex").MessagePropertyType
                .IncomingChatMessage,
            ),
            { lowerInclusive: !1, shouldDecrypt: !1 },
            function (e) {
              return ((a = y(e, t, n)), a);
            },
          ),
        a
      );
    }
    function y(e, t, n) {
      return e.quotedStanzaID === t || (e.t <= n + u && !d.has(e.type));
    }
    async function C(e, t) {
      var n = [],
        a = function (n) {
          return new (r("WAWebMsgKey"))({
            fromMe: !0,
            id: t,
            remote: n,
          }).toString();
        };
      return (
        await o("WAWebRunInBatches").runInBatches(
          e,
          async function (e) {
            var t = e.map(function (e) {
                var t = e.chatWid,
                  n = e.lid;
                return t === n ? [a(n)] : [a(t), a(n)];
              }),
              r = await o("WAWebSchemaMessageInfo")
                .getMessageInfoTable()
                .anyOf(["msgKey"], t.flat(), { shouldDecrypt: !1 }),
              i = new Set();
            for (var l of r)
              l.read != null &&
                !o("WAWebUserUtils").isMeAccount(
                  o("WAWebWidFactory").createUserWidOrThrow(l.receiverUserJid),
                ) &&
                i.add(l.msgKey);
            e.forEach(function (e, r) {
              var o = e.lid;
              t[r].some(function (e) {
                return i.has(e);
              }) && n.push(o);
            });
          },
          { batchSize: c },
        ),
        n
      );
    }
    ((l.queryLastBroadcastEngagement = m),
      (l.queryLastBroadcastAnchorPayload = p),
      (l.queryLastBroadcastEngagementPayload = _));
  },
  98,
);
