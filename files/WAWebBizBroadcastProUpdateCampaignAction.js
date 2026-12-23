__d(
  "WAWebBizBroadcastProUpdateCampaignAction",
  [
    "WALogger",
    "WAWebBizBroadcastProUpdateCampaignActionMutation.graphql",
    "WAWebBizBroadcastProUpdateCampaignActionStopMutation.graphql",
    "WAWebFetchAdAccountToken",
    "WAWebRelayClient",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 432e3,
      d =
        e !== void 0
          ? e
          : (e = n("WAWebBizBroadcastProUpdateCampaignActionMutation.graphql")),
      m =
        s !== void 0
          ? s
          : (s = n(
              "WAWebBizBroadcastProUpdateCampaignActionStopMutation.graphql",
            ));
    function p(e) {
      var t = _(e);
      return t != null
        ? t
        : (e == null ? void 0 : e.bb_pro_can_stop) !== !1
          ? "stop_not_applied"
          : null;
    }
    function _(e) {
      var t = e == null ? void 0 : e.id;
      return t == null || t === "" ? "empty_campaign_id" : null;
    }
    async function f(e) {
      var t,
        n = await o("WAWebFetchAdAccountToken").fetchToken();
      if (n.type !== "success")
        throw r("err")("BB Pro update: failed to fetch ad account token");
      var a = await o("WAWebRelayClient").commitMutation(d, e, {
          accessToken: n.token,
          environmentType: "facebook",
        }),
        i =
          a == null ||
          (t = a.xfb_update_whats_app_business_mm_lite_campaign) == null ||
          (t = t.whats_app_business_mm_lite_campaign) == null
            ? void 0
            : t.id;
      if (i == null) throw r("err")("BB Pro update returned no campaign id");
      return i;
    }
    function g(e, t) {
      var n = t + c;
      return (
        o("WALogger")
          .LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[bb-pro:update] reschedule campaign ",
                " to start ",
                " (stop ",
                ")",
              ])),
            e,
            t,
            n,
          )
          .sendLogs("bb-pro-update-reschedule"),
        f({
          input: {
            start_time: t,
            stop_time: n,
            whats_app_business_mm_lite_campaign_id: e,
          },
        })
      );
    }
    ((l.stopBizBroadcastProCampaignMutation = m),
      (l.getStopFailureReason = p),
      (l.getResumeFailureReason = _),
      (l.rescheduleBizBroadcastProCampaign = g));
  },
  98,
);
