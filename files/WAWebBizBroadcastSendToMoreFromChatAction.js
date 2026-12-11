__d(
  "WAWebBizBroadcastSendToMoreFromChatAction",
  [
    "WAWebBizBroadcastCampaignDataLayer",
    "WAWebBizBroadcastCoreNewBroadcastFlowLoadable",
    "WAWebDrawerManager",
    "WAWebKeyboardTabUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    async function u(e, t, n) {
      var r = await o(
        "WAWebBizBroadcastCampaignDataLayer",
      ).prepareCoreCampaignSendToMore(e, t);
      if (t.aborted) {
        var a,
          i =
            r == null || (a = r.attachmentData) == null ? void 0 : a.previewUrl;
        return (
          i != null && i.startsWith("blob:") && URL.revokeObjectURL(i),
          null
        );
      }
      return r == null
        ? !1
        : (o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(
            s.jsx(
              o("WAWebBizBroadcastCoreNewBroadcastFlowLoadable")
                .WAWebBizBroadcastCoreNewBroadcastFlowLoadable,
              {
                entryPoint: n,
                onBack: function () {
                  return o(
                    "WAWebDrawerManager",
                  ).DrawerManager.closeDrawerFullscreen();
                },
                sourceBroadcastMessageData: r,
              },
            ),
            { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
          ),
          !0);
    }
    l.openBizBroadcastSendToMoreFromChat = u;
  },
  98,
);
