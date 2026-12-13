__d(
  "WAWebPowerAdminHubEventsActions",
  [
    "fbt",
    "WAWebContactCollection",
    "WAWebCopyToClipboard",
    "WAWebCreateSharableEventAction",
    "WAWebInviteSharableEventGuestsAction",
    "WAWebOpenSharableEventLinkDialogAction",
    "WAWebPowerAdminHubEventsGating",
    "WAWebSharableEventCredentials",
    "WAWebSharableEventInviteLinkAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebWamEnumEventV2LinkSharingEntryPoint",
    "err",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      return o("WAWebPowerAdminHubEventsGating").isPowerAdminHubEventsEnabled()
        ? o("WAWebCreateSharableEventAction").createSharableEventFromDraft(e)
        : Promise.resolve(null);
    }
    async function d(e, t) {
      return !o(
        "WAWebPowerAdminHubEventsGating",
      ).isPowerAdminHubEventsEnabled() || t.length === 0
        ? null
        : o("WAWebInviteSharableEventGuestsAction").inviteSharableEventGuests(
            e,
            t.map(function (e) {
              return o("WAWebContactCollection").ContactCollection.gadd(e);
            }),
          );
    }
    async function m(e) {
      if (!o("WAWebPowerAdminHubEventsGating").isPowerAdminHubEventsEnabled())
        return null;
      try {
        return await o(
          "WAWebSharableEventInviteLinkAction",
        ).getSharableEventInviteLink(e);
      } catch (e) {
        return null;
      }
    }
    function p() {
      return o(
        "WAWebSharableEventCredentials",
      ).isWaitingForSharableEventCredentials()
        ? (o("WAWebToastManager").ToastManager.open(
            u.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
          ),
          !1)
        : !0;
    }
    async function _(e) {
      if (!o("WAWebPowerAdminHubEventsGating").isPowerAdminHubEventsEnabled())
        return !1;
      var t = await f(Promise.resolve(e));
      return (
        o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebToast.react").Toast, {
            msg: t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
          }),
        ),
        t
      );
    }
    async function f(e) {
      if (!("clipboard" in navigator) || !("ClipboardItem" in window)) {
        var t = await e;
        return t != null && o("WAWebCopyToClipboard").copyTextToClipboard(t);
      }
      var n = new window.ClipboardItem({
        "text/plain": e.then(function (e) {
          if (e == null) throw r("err")("No invite link");
          return new Blob([e], { type: "text/plain" });
        }),
      });
      try {
        return (await navigator.clipboard.write([n]), !0);
      } catch (e) {
        return !1;
      }
    }
    function g(e) {
      return o("WAWebPowerAdminHubEventsGating").isPowerAdminHubEventsEnabled()
        ? (o(
            "WAWebOpenSharableEventLinkDialogAction",
          ).openSharableEventLinkDialog(
            e,
            o("WAWebWamEnumEventV2LinkSharingEntryPoint")
              .EVENT_V2_LINK_SHARING_ENTRY_POINT.EVENT_DETAIL,
          ),
          !0)
        : !1;
    }
    ((l.createPowerAdminHubEvent = c),
      (l.invitePowerAdminHubEventGuests = d),
      (l.loadPowerAdminHubEventInviteLink = m),
      (l.canCreatePowerAdminHubEventNow = p),
      (l.copyPowerAdminHubEventInviteLink = _),
      (l.openPowerAdminHubEventInviteLink = g));
  },
  226,
);
