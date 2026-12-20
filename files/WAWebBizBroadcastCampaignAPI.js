__d(
  "WAWebBizBroadcastCampaignAPI",
  [
    "WALogger",
    "WAResultOrError",
    "WAWebSchemaBusinessBroadcastCampaign",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R = "Campaign not found";
    async function L(t) {
      try {
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Creating campaign: campaignId=",
                "",
              ])),
            t.campaignId,
          ),
          await o("WAWebSchemaBusinessBroadcastCampaign")
            .getBusinessBroadcastCampaignTable()
            .create(t),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Campaign created successfully",
              ])),
          ),
          o("WAResultOrError").makeResult(void 0)
        );
      } catch (e) {
        var n = r("getErrorSafe")(e);
        return (
          o("WALogger").ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to create campaign: ",
                "",
              ])),
            n,
          ),
          o("WAResultOrError").makeError(n.message)
        );
      }
    }
    async function E(e) {
      try {
        var t,
          n = await o("WAWebSchemaBusinessBroadcastCampaign")
            .getBusinessBroadcastCampaignTable()
            .equals(["adGroupId"], e);
        return (t = n[0]) != null ? t : null;
      } catch (e) {
        return (
          o("WALogger").ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to get campaign: ",
                "",
              ])),
            r("getErrorSafe")(e),
          ),
          null
        );
      }
    }
    async function k(e) {
      try {
        return await o("WAWebSchemaBusinessBroadcastCampaign")
          .getBusinessBroadcastCampaignTable()
          .get(e);
      } catch (e) {
        return (
          o("WALogger").ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to get campaign: ",
                "",
              ])),
            r("getErrorSafe")(e),
          ),
          null
        );
      }
    }
    async function I(e) {
      try {
        var t = await o("WAWebSchemaBusinessBroadcastCampaign")
          .getBusinessBroadcastCampaignTable()
          .all();
        return t.filter(function (t) {
          return t.broadcastJid === e;
        });
      } catch (e) {
        return (
          o("WALogger").ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to get campaigns: ",
                "",
              ])),
            r("getErrorSafe")(e),
          ),
          []
        );
      }
    }
    function T(e) {
      return o("WAWebSchemaBusinessBroadcastCampaign")
        .getBusinessBroadcastCampaignTable()
        .anyOf(["broadcastJid"], e);
    }
    async function D(e, t) {
      try {
        var n = await o("WAWebSchemaBusinessBroadcastCampaign")
          .getBusinessBroadcastCampaignTable()
          .get(e);
        return n == null
          ? o("WAResultOrError").makeError(R)
          : (o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:campaign-api] Updating campaign ",
                  "",
                ])),
              e,
            ),
            await o("WAWebSchemaBusinessBroadcastCampaign")
              .getBusinessBroadcastCampaignTable()
              .createOrReplace(babelHelpers.extends({}, n, t)),
            o("WAResultOrError").makeResult(void 0));
      } catch (e) {
        var a = r("getErrorSafe")(e);
        return (
          o("WALogger").ERROR(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to update campaign: ",
                "",
              ])),
            a,
          ),
          o("WAResultOrError").makeError(a.message)
        );
      }
    }
    async function x(e, t) {
      return D(e, { msgId: t });
    }
    async function $() {
      try {
        return await o("WAWebSchemaBusinessBroadcastCampaign")
          .getBusinessBroadcastCampaignTable()
          .all({ index: ["createdTimestamp"], reverse: !0 });
      } catch (e) {
        return (
          o("WALogger").ERROR(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to get campaigns: ",
                "",
              ])),
            r("getErrorSafe")(e),
          ),
          []
        );
      }
    }
    function P(e, t) {
      return e.filter(function (e) {
        return e.status ===
          o("WAWebSchemaBusinessBroadcastCampaign")
            .BusinessBroadcastCampaignStatus.SENT ||
          e.status ===
            o("WAWebSchemaBusinessBroadcastCampaign")
              .BusinessBroadcastCampaignStatus.FAILED
          ? !0
          : e.deviceId === t;
      });
    }
    async function N() {
      var e = await $(),
        t = o("WAWebUserUtils").getMeDevicePnOrThrow_DO_NOT_USE().getDeviceId();
      return P(e, t);
    }
    async function M(e) {
      try {
        return await o("WAWebSchemaBusinessBroadcastCampaign")
          .getBusinessBroadcastCampaignTable()
          .equals(["status"], e);
      } catch (e) {
        return (
          o("WALogger").ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to get campaigns: ",
                "",
              ])),
            r("getErrorSafe")(e),
          ),
          []
        );
      }
    }
    async function w(e) {
      try {
        return await o("WAWebSchemaBusinessBroadcastCampaign")
          .getBusinessBroadcastCampaignTable()
          .anyOf(["status"], e);
      } catch (e) {
        return (
          o("WALogger").ERROR(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to get campaigns: ",
                "",
              ])),
            r("getErrorSafe")(e),
          ),
          []
        );
      }
    }
    function A(e) {
      var t;
      return (t = o("WAWebSchemaBusinessBroadcastCampaign"))
        .getBusinessBroadcastCampaignTable()
        .anyOf(
          ["status"],
          [
            t.BusinessBroadcastCampaignStatus.SCHEDULED,
            t.BusinessBroadcastCampaignStatus.PROCESSING,
            t.BusinessBroadcastCampaignStatus.FAILED,
            t.BusinessBroadcastCampaignStatus.SENT,
          ],
          { limit: e },
        );
    }
    async function F(e) {
      try {
        return (
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Deleting campaign: ",
                "",
              ])),
            e,
          ),
          await o("WAWebSchemaBusinessBroadcastCampaign")
            .getBusinessBroadcastCampaignTable()
            .remove(e),
          !0
        );
      } catch (e) {
        return (
          o("WALogger").ERROR(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to delete campaign: ",
                "",
              ])),
            r("getErrorSafe")(e),
          ),
          !1
        );
      }
    }
    async function O(e) {
      try {
        var t,
          n = await o("WAWebSchemaBusinessBroadcastCampaign")
            .getBusinessBroadcastCampaignTable()
            .equals(["msgId"], e);
        return (t = n[0]) != null ? t : null;
      } catch (e) {
        return (
          o("WALogger").ERROR(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Failed to get campaign by msgId: ",
                "",
              ])),
            r("getErrorSafe")(e),
          ),
          null
        );
      }
    }
    var B = F;
    async function W(e, t) {
      try {
        return (
          o("WALogger").LOG(
            v ||
              (v = babelHelpers.taggedTemplateLiteralLoose([
                "[broadcast:campaign-api] Renaming campaign ",
                ' to "',
                '"',
              ])),
            e,
            t != null ? t : "(default)",
          ),
          D(e, { campaignName: t })
        );
      } catch (e) {
        var n = r("getErrorSafe")(e);
        return (
          o("WALogger")
            .ERROR(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:campaign-api] Failed to rename campaign",
                ])),
            )
            .catching(n),
          o("WAResultOrError").makeError(n.message)
        );
      }
    }
    ((l.createBizBroadcastCampaign = L),
      (l.getBizBroadcastCampaignByAdGroupId = E),
      (l.getBizBroadcastCampaignByKey = k),
      (l.getBizBroadcastCampaignsByBroadcastJid = I),
      (l.getBizBroadcastCampaignsByBroadcastJids = T),
      (l.updateBizBroadcastCampaign = D),
      (l.updateBizBroadcastCampaignMsgId = x),
      (l.getAllBizBroadcastCampaigns = $),
      (l.filterCampaignsByDevice = P),
      (l.getAllRawCampaignsForCurrentDevice = N),
      (l.getBizBroadcastCampaignsByStatus = M),
      (l.getBizBroadcastCampaignsByStatuses = w),
      (l.getSubmittedBizBroadcastCampaigns = A),
      (l.deleteBizBroadcastCampaign = F),
      (l.getBizBroadcastCampaignByMsgId = O),
      (l.deleteBizBroadcastCampaignsByCampaignId = B),
      (l.renameBizBroadcastCampaign = W));
  },
  98,
);
