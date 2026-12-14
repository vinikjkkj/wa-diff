__d(
  "WAWebVoipStartEmptyCall",
  [
    "fbt",
    "WALogger",
    "WAWebApiParse",
    "WAWebEnsureVoipInited",
    "WAWebFrontendContactGetters",
    "WAWebVoipAcquireMediaStream",
    "WAWebVoipAutoPopoutLoader",
    "WAWebVoipCallBlockedModals",
    "WAWebVoipCreateCallLink",
    "WAWebVoipStackInterface",
    "WDSToastImperativeHost",
    "err",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u;
    function c(e) {
      var t;
      (t = o("WAWebVoipAutoPopoutLoader").getAutoPopout()) == null ||
        t.closePreOpenedAutoPopout(e);
    }
    async function d(t) {
      var n,
        a = "not_sent",
        i =
          (n = o("WAWebVoipAutoPopoutLoader").getAutoPopout()) == null
            ? void 0
            : n.maybePreOpenAutoPopoutForVideoCall({
                cancelStart: function () {
                  return a === "sent" ? !1 : ((a = "cancelled"), !0);
                },
                isGroupCall: !0,
                isVideo: !0,
                needsCamera: !0,
                needsMicrophone: !0,
              });
      try {
        if (o("WAWebVoipStackInterface").getVoipStackInterface == null)
          throw r("err")("not in windows env");
        if (o("WAWebVoipCallBlockedModals").showNoConnectionModalIfOffline())
          return (c(i), !1);
        var l = await o(
          "WAWebVoipAcquireMediaStream",
        ).checkVoipDevicePermissions(!0);
        if (!l) return (c(i), !1);
        var d = await Promise.all([
            o("WAWebVoipStackInterface").getVoipStackInterface(),
            o("WAWebVoipCreateCallLink").createCallLink({ callType: "video" }),
            o("WAWebEnsureVoipInited").ensureVoipInitialized(),
          ]),
          m = d[0],
          p = d[1],
          _ = o("WAWebApiParse").parseCallLink(p);
        if (_ == null)
          throw (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[voip] start call failed: malformed link ",
                    "",
                  ])),
                p,
              )
              .sendLogs("voip-landing-page-start-call-link-malformed"),
            r("err")("malformed call link")
          );
        if (m == null) throw r("err")("voip stack interface unavailable");
        if (a === "cancelled") return !1;
        a = "sent";
        var f = o("WAWebFrontendContactGetters").getMyUsername(),
          g = await m.previewAndJoinCallLink(_.data.token, !0, t, f);
        if (g != null && g !== 0)
          throw r("err")("previewAndJoinCallLink refused with status " + g);
        return !0;
      } catch (e) {
        return (
          c(i),
          e instanceof o("WAWebEnsureVoipInited").VoipInitUnavailableError ||
            (o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: landing page: start call failed to create call link: ",
                    "",
                  ])),
                e,
              )
              .sendLogs(
                "voip-landing-page-start-call-call-link-creation-failed",
              ),
            o("WDSToastImperativeHost").showWDSToast({
              testid: "toast-body",
              align: "start",
              type: "error",
              message: s._(/*BTDS*/ ""),
            })),
          !1
        );
      }
    }
    l.startEmptyCall = d;
  },
  226,
);
