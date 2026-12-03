__d(
  "WAWebVoipScreenShareHelpers",
  [
    "fbt",
    "WALogger",
    "WAWebCallCollection",
    "WAWebCallUserJourneyInCallAction",
    "WAWebCallUserJourneyLogger",
    "WAWebVoipActivityTracker",
    "WAWebVoipScreenShareConfirmPopup.react",
    "WAWebVoipScreenShareSurfaceState",
    "WAWebVoipStackInterface",
    "WAWebVoipVideoDesktopCapture",
    "WDSIconIcScreenShare.react",
    "WDSIconIcStopScreenShare.react",
    "getErrorSafe",
    "useWAWebEventTargetValue",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c;
    function d(e, t) {
      return (function (e) {
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.isAnyPeerScreenSharing === !0) ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.isAnyPeerScreenSharing === !1 &&
            e.isSelfScreenSharing === !1)
        )
          return r("WDSIconIcScreenShare.react");
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.isAnyPeerScreenSharing === !1 &&
          e.isSelfScreenSharing === !0
        )
          return r("WDSIconIcStopScreenShare.react");
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })({ isSelfScreenSharing: e, isAnyPeerScreenSharing: t });
    }
    function m(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p() {
      var e,
        t =
          (e = r("useWAWebEventTargetValue")(
            o("WAWebVoipScreenShareSurfaceState")
              .WAWebVoipScreenShareSurfaceEventEmitter,
            "change",
            o("WAWebVoipScreenShareSurfaceState").getSelfScreenShareSurface,
          )) != null
            ? e
            : "monitor";
      return s._(/*BTDS*/ "", [
        s._enum(t, {
          browser: "a tab",
          monitor: "your screen",
          window: "a window",
        }),
      ]);
    }
    p.displayName = p.name + " [from " + i.id + "]";
    async function _(t) {
      var n,
        a,
        i,
        l = t.dialogBridge,
        s = t.isCallLink,
        u = s === void 0 ? !1 : s,
        c = t.isSelfScreenSharing,
        d = t.isVideoCall,
        m = t.isVideoMuted,
        p = t.onVideoMuteToggle,
        _ = t.returnFocusTo,
        h = t.subSurface,
        y = t.targetWindow;
      if (
        (o("WAWebCallUserJourneyInCallAction").logInCallAction(
          o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
            .TAP_SCREEN_SHARE,
          h,
        ),
        !d)
      ) {
        if (u) {
          o(
            "WAWebVoipScreenShareConfirmPopup.react",
          ).openScreenShareConfirmDialog(l, { type: "audio-call-link" }, _);
          return;
        }
        o(
          "WAWebVoipScreenShareConfirmPopup.react",
        ).openScreenShareConfirmDialog(l, { type: "video-upgrade" }, _);
        return;
      }
      if (c) {
        await g();
        return;
      }
      (o("WAWebCallUserJourneyInCallAction").logInCallAction(
        o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
          .START_SCREEN_SHARE,
      ),
        (n = r("WAWebCallCollection").activeCall) == null ||
          n.setSelfScreenShareRejected(!1));
      var C = !(
        (a =
          (i = r("WAWebCallCollection").activeCall) == null
            ? void 0
            : i.isDualStreamScreenShareEnabled()) != null && a
      );
      if (m && C) {
        o(
          "WAWebVoipScreenShareConfirmPopup.react",
        ).openScreenShareConfirmDialog(
          l,
          {
            type: "camera",
            onEnableCamera: async function () {
              try {
                (await Promise.resolve(p()), await f(y));
              } catch (t) {
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[voip] screen share: start failed after video enable",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t));
              }
            },
          },
          _,
        );
        return;
      }
      await f(y);
    }
    async function f(e) {
      o("WAWebVoipActivityTracker").trackUiActivity(
        o("WAWebVoipActivityTracker").VoipUiActivity.USER_START_SCREEN_SHARE,
      );
      var t = await o(
        "WAWebVoipVideoDesktopCapture",
      ).WAWebVoipVideoDesktopCapture.preflightAcquireDesktopStream(e);
      if (t != null)
        try {
          var n = await o("WAWebVoipStackInterface").getVoipStackInterface();
          if ((n == null ? void 0 : n.type) === "web")
            await n.startScreenShare();
          else {
            var a;
            o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] screen share: op not available for ",
                  "",
                ])),
              (a = n == null ? void 0 : n.type) != null ? a : "null",
            );
          }
        } catch (e) {
          (o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: UI: screen share: screen share operation failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
            await o(
              "WAWebVoipVideoDesktopCapture",
            ).WAWebVoipVideoDesktopCapture.stopCapture(!0));
        }
    }
    async function g() {
      o("WAWebVoipActivityTracker").trackUiActivity(
        o("WAWebVoipActivityTracker").VoipUiActivity.USER_STOP_SCREEN_SHARE,
      );
      var e = await o("WAWebVoipStackInterface").getVoipStackInterface();
      (e == null ? void 0 : e.type) === "web" && (await e.stopScreenShare());
    }
    ((l.getScreenShareIcon = d),
      (l.getScreenShareLabel = m),
      (l.useSelfScreenShareSurfaceLabel = p),
      (l.handlePressScreenShare = _));
  },
  226,
);
