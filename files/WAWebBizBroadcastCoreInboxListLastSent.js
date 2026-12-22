__d(
  "WAWebBizBroadcastCoreInboxListLastSent",
  [
    "WAWebAck",
    "WAWebBizBroadcastCampaignAPI",
    "WAWebBizBroadcastCampaignMsgKeyUtils",
    "WAWebBroadcastConsts",
    "WAWebRunInBatches",
    "WAWebSchemaBusinessBroadcastCampaign",
    "WAWebSchemaMessage",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 50;
    function s(e, t) {
      if (!e.includes("_")) return e || null;
      var n = e.split("_", 3),
        r = n[0],
        o = n[1],
        a = n[2];
      return (r === "true" && o === t && a) || null;
    }
    async function u(t) {
      var n = new Map();
      if (t.length === 0) return n;
      var r = await o(
          "WAWebBizBroadcastCampaignAPI",
        ).getBizBroadcastCampaignsByBroadcastJids(Array.from(new Set(t))),
        a = new Map();
      for (var i of r) {
        var l = i.broadcastJid,
          u = i.msgId,
          c = i.status;
        if (
          !(
            c !==
              o("WAWebSchemaBusinessBroadcastCampaign")
                .BusinessBroadcastCampaignStatus.SENT || u == null
          )
        ) {
          var d = s(u, l);
          d != null &&
            a.set(
              o("WAWebBizBroadcastCampaignMsgKeyUtils")
                .reconstructCampaignMsgKey(d, l)
                .toString(),
              l,
            );
        }
      }
      return (
        await o("WAWebRunInBatches").runInBatches(
          Array.from(a.keys()),
          async function (e) {
            var t = await o("WAWebSchemaMessage")
              .getMessageTable()
              .startsWithAnyOf(["id"], e);
            for (var r of t) {
              var i = r.ack,
                l = r.id,
                s = r.t;
              {
                var u;
                if (
                  i == null ||
                  !Number.isInteger(i) ||
                  i < o("WAWebAck").ACK.SENT ||
                  i > o("WAWebAck").ACK.PLAYED ||
                  s == null
                )
                  continue;
                var c = a.get(l.split("_", 3).join("_")),
                  d = s * o("WAWebBroadcastConsts").MS_PER_SEC;
                c != null &&
                  Number.isSafeInteger(d) &&
                  d > ((u = n.get(c)) != null ? u : 0) &&
                  n.set(c, d);
              }
            }
          },
          { batchSize: e },
        ),
        n
      );
    }
    l.readCoreInboxListLastSentMessageAtMs = u;
  },
  98,
);
