__d(
  "WAWebCatchUpSharableEventInviteBubbleAction",
  [
    "WALogger",
    "WAWebApplySharableEventUpdate",
    "WAWebMsgCollection",
    "WAWebSharableEventInviteMessageRefreshJob",
    "WAWebSharableEventInviteMsg",
    "WAWebSharableEventInviteeCollection",
    "WAWebSharableEventStoredDataJob",
    "WAWebUserUtils",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set();
    function u(e, t, n) {
      (n === void 0 && (n = !1),
        !(t === "" || s.has(e)) &&
          (s.add(e),
          o(
            "WAWebSharableEventInviteMessageRefreshJob",
          ).catchUpSharableEventInviteMessage(e, t),
          n || c(t)));
    }
    async function c(t) {
      var n = o("WAWebUserUtils").getMaybeMeLidUser();
      if (!(n == null || d(t, n)))
        try {
          var a = await o(
            "WAWebSharableEventStoredDataJob",
          ).loadStoredSharableEventViewerInvitation(
            t,
            o("WAWebWidToJid").userLidtoLidUserJid(n),
          );
          a.length > 0 &&
            !d(t, n) &&
            o("WAWebApplySharableEventUpdate").applySharableEventUpdate({
              invitees: a,
            });
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][invite_message] hydrating viewer invitation failed",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
    }
    function d(e, t) {
      return o("WAWebSharableEventInviteeCollection")
        .SharableEventInviteeCollection.byInviteeLid(t)
        .toArray()
        .some(function (t) {
          return t.eventId === e;
        });
    }
    var m = new Set();
    async function p(e, t, n) {
      var r,
        a = e + ":" + n;
      if (!(t === "" || m.has(a))) {
        m.add(a);
        var i = await o(
          "WAWebSharableEventInviteMessageRefreshJob",
        ).getSharableEventInviteCoverToThumbnail(e, t);
        if (i.kind === "event-not-stored") {
          m.delete(a);
          return;
        }
        if (i.kind === "cover") {
          var l = await o(
            "WAWebSharableEventInviteMsg",
          ).makeSharableEventCoverThumbnail(i.url);
          l != null &&
            (await o(
              "WAWebSharableEventInviteMessageRefreshJob",
            ).saveSharableEventInviteThumbnail(e, l),
            (r = o("WAWebMsgCollection").MsgCollection.get(e)) == null ||
              r.set({ sharableEventInviteJpegThumbnail: l }));
        }
      }
    }
    ((l.catchUpSharableEventInviteBubble = u),
      (l.fillSharableEventInviteThumbnail = p));
  },
  98,
);
