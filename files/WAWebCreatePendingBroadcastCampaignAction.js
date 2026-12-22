__d(
  "WAWebCreatePendingBroadcastCampaignAction",
  [
    "WALogger",
    "WAPromiseReduce",
    "WAWebABProps",
    "WAWebAudienceResolutionBridge",
    "WAWebBizBroadcastCampaignCollection",
    "WAWebBizBroadcastCampaignStorageUtils",
    "WAWebBizBroadcastSystemMessageManager",
    "WAWebBroadcastCampaignSync",
    "WAWebBroadcastConsts",
    "WAWebCmd",
    "WAWebCreateMarketingCampaignAction",
    "WAWebPendingBusinessBroadcastAPI",
    "WAWebPendingCampaignRecipientSnapshot",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebSchemaBusinessBroadcastCampaign",
    "WAWebUserUtils",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = "Inbox List audience needs review";
    async function f(t) {
      var n = t.adGroupId,
        a = t.broadcastJid,
        i = t.campaignName,
        l = t.freeReservedMsgs,
        s = t.isDuplicate,
        u = t.messageContent,
        c = t.sendTimestamp,
        d = t.sourceCampaignId,
        m = r("WAWebPonyfillsCryptoRandomUUID")(),
        p = o("WAWebUserUtils").getMeDevicePnOrThrow_DO_NOT_USE().getDeviceId(),
        _ = r("WAWebPonyfillsCryptoRandomUUID")(),
        f = null,
        g = null,
        h = u.selectedMediaFile;
      h != null
        ? ((f = await h.arrayBuffer()),
          (g = JSON.stringify({
            lastModified: h.lastModified,
            name: h.name,
            type: h.type,
          })))
        : u.catalogWid != null &&
          (g = JSON.stringify({
            catalogWid: u.catalogWid,
            productId: u.productId,
            productImageUrl: u.productImageUrl,
          }));
      var y = await o(
          "WAWebPendingCampaignRecipientSnapshot",
        ).persistPendingCampaignMessage({
          ctaButtonJson: u.ctaButtonJson,
          mediaData: f,
          mediaMetadata: g,
          messageBody: u.body,
          pendingBroadcastMessageId: _,
        }),
        C = Date.now(),
        b = {
          broadcastJid: a,
          createTimestamp: C,
          deviceId: p,
          name: i,
          reservedQuota: l != null ? l : void 0,
          scheduledTimestamp: c != null ? c : void 0,
          status: o("WAWebSchemaBusinessBroadcastCampaign")
            .BusinessBroadcastCampaignStatus.PROCESSING,
        },
        v = r("WAWebBroadcastCampaignSync").getCampaignMutation(m, b, C);
      return (
        await o("WAWebBizBroadcastCampaignStorageUtils").updateCampaignWithSync(
          m,
          {
            adGroupId: n,
            adId: null,
            broadcastJid: a,
            campaignId: m,
            campaignName: i,
            createdTimestamp: C,
            deviceId: p,
            isDuplicate: s != null ? s : null,
            msgId: null,
            pendingBroadcastMessageId: y,
            reservedQuota: l != null ? l : null,
            scheduledTimestamp: c != null ? c : null,
            sourceCampaignId: d != null ? d : null,
            status: o("WAWebSchemaBusinessBroadcastCampaign")
              .BusinessBroadcastCampaignStatus.PROCESSING,
          },
          [v],
        ),
        r("WAWebBizBroadcastCampaignCollection").add(
          {
            adGroupId: n,
            adId: null,
            broadcastJid: a,
            campaignName: i,
            createdTimestamp: C,
            deviceId: p,
            id: m,
            isDuplicate: s != null ? s : null,
            msgId: null,
            pendingBroadcastMessageId: y,
            reservedQuota: l != null ? l : null,
            scheduledTimestamp: c != null ? c : null,
            sourceCampaignId: d != null ? d : null,
            status: o("WAWebSchemaBusinessBroadcastCampaign")
              .BusinessBroadcastCampaignStatus.PROCESSING,
          },
          { merge: !0 },
        ),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[broadcast:pending-campaign] campaign+ syncD mut ",
              "",
            ])),
          m,
        ),
        m
      );
    }
    async function g(e) {
      if (
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[broadcast:pending-campaign] start, audiences=",
              "",
            ])),
          e.audiences.length,
        ),
        o("WAWebABProps").getABPropConfigValue(
          "smbw_bb_audience_picker_inbox_lists_enabled",
        ))
      ) {
        var t = await o("WAWebAudienceResolutionBridge")
          .areCoreInboxListAudienceSnapshotsCurrent(
            e.audiences.map(function (e) {
              var t = e.broadcastJid,
                n = e.recipientsCount,
                r = e.recipientWids;
              return {
                broadcastJid: t,
                recipientJids: r.map(function (e) {
                  return e.toString();
                }),
                recipientsCount: n,
              };
            }),
          )
          .catch(function () {
            throw (
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[broadcast:pending-campaign] inbox list snapshot check failed",
                    ])),
                )
                .sendLogs("bb-inbox-list-snapshot-check-failed"),
              r("err")("Failed to verify Inbox List audience")
            );
          });
        if (!t) throw r("err")(_);
      }
      var n = [],
        a = 0,
        i = await o("WAPromiseReduce").promiseReduce(
          e.audiences,
          async function (t, n) {
            var r,
              a = await o(
                "WAWebCreateMarketingCampaignAction",
              ).createMarketingCampaignAction(
                babelHelpers.extends({}, e.campaignInput, {
                  lifetime_budget:
                    (r = n.lifetimeBudget) != null
                      ? r
                      : e.campaignInput.lifetime_budget,
                }),
              );
            return [].concat(t, [{ audience: n, campaignResult: a }]);
          },
          [],
        );
      for (var l of i) {
        var g = l.audience,
          h = l.campaignResult,
          y = h == null ? void 0 : h.ad_group_id;
        if (y == null) {
          (a++,
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:pending-campaign] no ad_group_id, skip ",
                  "",
                ])),
              g.broadcastJid,
            ));
          continue;
        }
        n.push({
          adGroupId: y,
          broadcastJid: g.broadcastJid,
          freeReservedMsgs: g.freeReservedMsgs,
          sendTimestamp: e.sendTimestamp,
        });
      }
      if (n.length === 0)
        return (
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:pending-campaign] no valid audiences",
              ])),
          ),
          {
            createdCampaignIds: [],
            failedCampaignCount: a,
            pendingBroadcastResult: {
              message: "No valid ad_group_ids returned from campaign creation",
              type: o("WAWebPendingBusinessBroadcastAPI")
                .CreatePendingBroadcastStatus.FAILURE,
            },
          }
        );
      try {
        var C = await Promise.all(
            n.map(function (t) {
              return (
                o("WALogger").LOG(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[broadcast:pending-campaign] merged campaign jid=",
                      " ag=",
                      "",
                    ])),
                  t.broadcastJid,
                  t.adGroupId,
                ),
                f({
                  adGroupId: t.adGroupId,
                  broadcastJid: t.broadcastJid,
                  campaignName: e.campaignInput.campaign_name,
                  freeReservedMsgs: t.freeReservedMsgs,
                  isDuplicate: e.isDuplicate,
                  messageContent: e.messageContent,
                  sendTimestamp: e.sendTimestamp,
                  sourceCampaignId: e.sourceCampaignId,
                })
              );
            }),
          ),
          b = new Set(
            n.map(function (e) {
              return e.broadcastJid;
            }),
          );
        return (
          await Promise.all(
            Array.from(b, function (e) {
              return o(
                "WAWebBizBroadcastSystemMessageManager",
              ).updateBizBroadcastSystemMessage(e);
            }),
          ),
          o("WAWebCmd").Cmd.trigger(
            o("WAWebBroadcastConsts").BIZ_BROADCAST_CAMPAIGN_UPDATED_EVENT,
          ),
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:pending-campaign] Completed successfully",
              ])),
          ),
          {
            createdCampaignIds: C,
            failedCampaignCount: a,
            pendingBroadcastResult: {
              type: o("WAWebPendingBusinessBroadcastAPI")
                .CreatePendingBroadcastStatus.OK,
            },
          }
        );
      } catch (e) {
        var v = e instanceof Error ? e.message : String(e);
        return (
          (a = n.length),
          {
            createdCampaignIds: [],
            failedCampaignCount: a,
            pendingBroadcastResult: {
              message: v,
              type: o("WAWebPendingBusinessBroadcastAPI")
                .CreatePendingBroadcastStatus.FAILURE,
            },
          }
        );
      }
    }
    ((l.CORE_INBOX_LIST_AUDIENCE_NEEDS_REVIEW = _),
      (l.createPendingBroadcastCampaignAction = g));
  },
  98,
);
