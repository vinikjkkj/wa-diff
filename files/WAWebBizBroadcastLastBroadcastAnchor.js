__d(
  "WAWebBizBroadcastLastBroadcastAnchor",
  [
    "WALogger",
    "WAWebApiHydrateWidsUtil",
    "WAWebBizBroadcastCampaignAPI",
    "WAWebBizBroadcastCampaignMsgKeyUtils",
    "WAWebBizBroadcastCampaignTimestamp",
    "WAWebBizBroadcastInsightsStorageUtils",
    "WAWebBroadcastInsightStatus",
    "WAWebMsgType",
    "WAWebSchemaBusinessBroadcastCampaign",
    "WAWebSchemaMessage",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 5;
    async function u(e) {
      var t = await o(
        "WAWebBizBroadcastCampaignAPI",
      ).getBizBroadcastCampaignsByStatus(
        o("WAWebSchemaBusinessBroadcastCampaign")
          .BusinessBroadcastCampaignStatus.SENT,
      );
      return c([].concat(t).sort(p), e, 0);
    }
    async function c(e, t, n) {
      var r = e[0],
        a = babelHelpers.arrayLikeToArray(e).slice(1);
      if (r == null || n >= s) return null;
      var i = await d(r);
      if (i == null) return c(a, t, n);
      var l = await o(
        "WAWebBizBroadcastInsightsStorageUtils",
      ).getInsightsForCampaign(r.campaignId);
      if (l == null) return null;
      var u = i.t * 1e3;
      return o("WAWebBroadcastInsightStatus").getInsightStatus({
        deliveredCount: l.deliveredCount,
        nowMs: t,
        readCount: l.readCount,
        recipientCount: l.recipientCount,
        sentTimestampMs: u,
      }) !== o("WAWebBroadcastInsightStatus").InsightStatus.SENT
        ? c(a, t, n)
        : i.type === o("WAWebMsgType").MSG_TYPE.REVOKED
          ? c(a, t, n + 1)
          : {
              campaignId: r.campaignId,
              recipients: m(i),
              sentAtMs: u,
              stanzaId: o(
                "WAWebBizBroadcastCampaignMsgKeyUtils",
              ).extractStanzaId(i.id),
            };
    }
    async function d(t) {
      var n = t.broadcastJid,
        a = t.msgId;
      if (a == null) return null;
      try {
        var i = o("WAWebBizBroadcastCampaignMsgKeyUtils")
            .reconstructCampaignMsgKey(a, n)
            .toString(),
          l = function (t) {
            return (
              t === i || (t == null ? void 0 : t.startsWith(i + "_")) === !0
            );
          },
          s = await o("WAWebSchemaMessage")
            .getMessageTable()
            .startsWithAnyOf(["id"], [i], { shouldDecrypt: !1 }),
          u = s.find(function (e) {
            return l(e.id);
          });
        if (u != null) return u;
        var c = await o("WAWebSchemaMessage")
          .getMessageTable()
          .startsWithAnyOf(["protocolMessageKey"], [i], { shouldDecrypt: !1 });
        return c.find(function (e) {
          return (
            e.type === o("WAWebMsgType").MSG_TYPE.REVOKED &&
            l(e.protocolMessageKey)
          );
        });
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[bb-second-send-audience] skipped a broadcast that could not be read",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bb-second-send-anchor-candidate-failed", {
              sampling: 0,
              sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
              skipFBLoggerReporting: !0,
            }),
          null
        );
      }
    }
    function m(e) {
      var t = e.bclParticipants,
        n = e.recipients;
      return t == null || t.length === 0
        ? (o("WAWebApiHydrateWidsUtil").hydrateWids(n),
          (n != null ? n : []).flatMap(function (e) {
            return e.isLid() ? [{ chatWid: e, lid: e }] : [];
          }))
        : (o("WAWebApiHydrateWidsUtil").hydrateWids(t),
          t.flatMap(function (e) {
            var t = e.peerRecipientLid,
              n = e.peerRecipientPn,
              r = e.preMatWid,
              o = e.wid,
              a = r != null ? r : o;
            return a.isLid()
              ? [{ chatWid: o.isLid() && n != null ? n : o, lid: a }]
              : t == null
                ? []
                : [{ chatWid: a, lid: t }];
          }));
    }
    function p(e, t) {
      var n = _(t) - _(e);
      if (n !== 0) return n;
      var r =
        o("WAWebBizBroadcastCampaignTimestamp").campaignTimestampToMillis(
          t.createdTimestamp,
        ) -
        o("WAWebBizBroadcastCampaignTimestamp").campaignTimestampToMillis(
          e.createdTimestamp,
        );
      return r !== 0
        ? r
        : e.campaignId === t.campaignId
          ? 0
          : e.campaignId < t.campaignId
            ? 1
            : -1;
    }
    function _(e) {
      var t;
      return Math.max(
        o("WAWebBizBroadcastCampaignTimestamp").campaignTimestampToMillis(
          e.createdTimestamp,
        ),
        o("WAWebBizBroadcastCampaignTimestamp").campaignTimestampToMillis(
          (t = e.scheduledTimestamp) != null ? t : 0,
        ),
      );
    }
    l.findLastBroadcastAnchor = u;
  },
  98,
);
