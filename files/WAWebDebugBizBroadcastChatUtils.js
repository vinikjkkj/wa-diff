__d(
  "WAWebDebugBizBroadcastChatUtils",
  [
    "WATimeUtils",
    "WAWebAudienceExpressionTypes",
    "WAWebBizBroadcastProLocalCampaignCardAction",
    "WAWebBroadcastListIdUtils",
    "WAWebBroadcastListStorageUtils",
    "WAWebChatCollection",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "err",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e4;
    function s(t) {
      var n = o("WAWebWidFactory").createWid(t);
      return o("WAWebChatCollection").ChatCollection.get(n) != null
        ? Promise.resolve()
        : new Promise(function (a, i) {
            r("vulture")("JqxbMlWj_srp6IcVuPtAC-Dsm6U=");
            var l = function () {
              (r("vulture")("PVHPzAME7NouhtN72x8FavJEv-A="),
                o("WAWebChatCollection").ChatCollection.get(n) != null &&
                  (o("WAWebChatCollection").ChatCollection.off("add", l), a()));
            };
            (window.setTimeout(function () {
              (r("vulture")("wZ3pguQsSguRlrRXCyupc1NnB9A="),
                o("WAWebChatCollection").ChatCollection.off("add", l),
                i(
                  r("err")(
                    "Broadcast chat " +
                      t +
                      " never reached ChatCollection within " +
                      e +
                      "ms",
                  ),
                ));
            }, e),
              o("WAWebChatCollection").ChatCollection.on("add", l));
          });
    }
    async function u(e) {
      var t = e.audienceId,
        n = e.audienceName,
        a = e.campaignId,
        i = e.message,
        l = o("WAWebBroadcastListIdUtils").createBroadcastListJid(function (e) {
          return (
            o("WAWebChatCollection").ChatCollection.get(
              o("WAWebWidFactory").createWid(e),
            ) != null
          );
        });
      (await o("WAWebBroadcastListStorageUtils").updateBroadcastListStorage({
        audienceExpression: o(
          "WAWebAudienceExpressionTypes",
        ).createExplicitExpression([]),
        customAudienceFbid: t,
        id: l,
        isBizBroadcastPro: !0,
        isWebCreatedList: !0,
        listName: n,
        shouldInsertInitialSystemMessages: !1,
        timestamp: o("WATimeUtils").unixTime(),
      }),
        await s(l),
        await r("WAWebBizBroadcastProLocalCampaignCardAction")({
          broadcastJid: l,
          campaignId: a,
          campaignMessageData: {
            attachmentData: null,
            buttonData: null,
            message: i,
          },
          campaignTimestamp: o("WATimeUtils").unixTime(),
          messageId: "BBPROCARD" + a,
        }));
    }
    function c() {
      var e = o("WAWebChatCollection").ChatCollection.getActive();
      if (e == null) throw r("err")("No active chat");
      return o("WAWebWidToJid").widToBroadcastJid(e.id);
    }
    ((l.whenBroadcastChatVisible = s),
      (l.createLocalBizBroadcastProCampaignCard = u),
      (l.getActiveBroadcastJid = c));
  },
  98,
);
