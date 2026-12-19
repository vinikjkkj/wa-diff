__d(
  "WAWebBizBroadcastLastBroadcastAudienceBridge",
  [
    "JSResourceForInteraction",
    "WAWebBizBroadcastBackendWorkerQuery",
    "WAWebWidFactory",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
        "WAWebBizBroadcastLastBroadcastAudienceWorker",
      ).__setRef("WAWebBizBroadcastLastBroadcastAudienceBridge"),
      s = o("WAWebBizBroadcastBackendWorkerQuery").createBackendWorkerQuery({
        isClassicWorker: function (t) {
          return t.sendAndReceive(
            "businessBroadcastLastBroadcastAudience",
            "isClassicWorker",
            {},
          );
        },
        loadInPageQueries: function () {
          return e.load();
        },
        startupTimeoutMessage:
          "[bb-second-send-audience] worker startup timed out",
      });
    async function u(e) {
      var t = await s({
        queryInPage: function (n) {
          return n.queryLastBroadcastAnchorPayload(e);
        },
        queryInWorker: function (n) {
          return n.sendAndReceive(
            "businessBroadcastLastBroadcastAudience",
            "findAnchor",
            { nowMs: e },
          );
        },
        requestTimeoutMessage:
          "[bb-second-send-audience] anchor request timed out",
      });
      return t == null
        ? null
        : babelHelpers.extends({}, t, {
            recipients: t.recipients.map(function (e) {
              var t = e.chatJid,
                n = e.lidJid;
              return {
                chatWid: o("WAWebWidFactory").createUserWidOrThrow(t),
                lid: o("WAWebWidFactory").createUserLidOrThrow(n),
              };
            }),
          });
    }
    async function c(e) {
      var t = e.anchorStanzaId,
        n = e.recipients,
        r = e.sentAtS,
        a = {
          anchorStanzaId: t,
          recipients: n.map(function (e) {
            var t = e.chatWid,
              n = e.lid;
            return {
              chatJid: o("WAWebWidToJid").widToUserJid(t),
              lidJid: o("WAWebWidToJid").userLidtoLidUserJid(n),
            };
          }),
          sentAtS: r,
        },
        i = await s({
          queryInPage: function (t) {
            return t.queryLastBroadcastEngagementPayload(a);
          },
          queryInWorker: function (t) {
            return t.sendAndReceive(
              "businessBroadcastLastBroadcastAudience",
              "queryEngagement",
              a,
            );
          },
          requestTimeoutMessage:
            "[bb-second-send-audience] engagement request timed out",
        });
      return i.kind === "available"
        ? {
            kind: "available",
            readLids: i.readLids.map(function (e) {
              return o("WAWebWidFactory").createUserLidOrThrow(e);
            }),
            repliedLids: i.repliedLids.map(function (e) {
              return o("WAWebWidFactory").createUserLidOrThrow(e);
            }),
          }
        : { kind: "unavailable", reason: i.reason };
    }
    ((l.queryLastBroadcastAnchor = u), (l.queryLastBroadcastEngagement = c));
  },
  98,
);
