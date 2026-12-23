__d(
  "WAWebHatchPeerInviteLinkIntercept",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WAWebChatCollection",
    "WAWebExternalLink.react",
    "WAWebHatchConnectionsAiSession",
    "WAWebHatchFrontendGating",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchPeerInviteUrl",
    "WDSToastImperativeHost",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p = '[data-testid="conversation-panel-messages"]',
      _ = 1,
      f = r("JSResourceForInteraction")("WAWebHatchPeerInviteActions").__setRef(
        "WAWebHatchPeerInviteLinkIntercept",
      );
    function g(e, t) {
      if (e.type === "auxclick" && e.button !== _) return !1;
      var n = e.target,
        r = n instanceof Element ? n.closest("a") : null;
      if (!(r instanceof HTMLElement)) return !1;
      var o = r.getAttribute("href");
      return o == null || o === "" || !t(r) || !h(o, r)
        ? !1
        : (e.preventDefault(), !0);
    }
    function h(t, n) {
      var a, i, l;
      try {
        l = C(t);
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[hatch-peer-invite] link check threw",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-peer-invite-check-threw"),
          !1
        );
      }
      if (l === "not_invite_host") return !1;
      if (l !== "claim")
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-peer-invite] link not claimed: ",
                "",
              ])),
            l,
          ),
          !1
        );
      o("WALogger").LOG(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose([
            "[hatch-peer-invite] link claimed",
          ])),
      );
      var s = b(n)
          ? o(
              "WAWebHatchConnectionsAiSession",
            ).readHatchConnectionsTapAiSessionId()
          : null,
        p =
          (a =
            (i = o("WAWebChatCollection").ChatCollection.getActive()) == null
              ? void 0
              : i.id) != null
            ? a
            : null;
      return (
        f.load().then(
          function (e) {
            e.openHatchPeerInviteInMuse(t, s, p).catch(function (e) {
              o("WALogger")
                .ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-peer-invite: open threw",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("hatch-peer-invite-open-threw");
            });
          },
          function (e) {
            (o("WALogger")
              .ERROR(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-invite: actions failed to load",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-peer-invite-load-failed"),
              y(t));
          },
        ),
        !0
      );
    }
    function y(e) {
      o("WDSToastImperativeHost").showWDSToast({
        action: {
          label: s._(/*BTDS*/ ""),
          onPress: function () {
            return o("WAWebExternalLink.react").openExternalLink(e, {
              noApiCmdHandling: !0,
            });
          },
        },
        message: s._(/*BTDS*/ ""),
        type: "error",
      });
    }
    function C(e) {
      var t = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteUrlMismatch(e);
      if (t === "not_url" || t === "other_host") return "not_invite_host";
      if (t != null) return t;
      var n = (function (e) {
        if (e === "linked") return null;
        if (e === "unlinked") return "not_linked";
        if (e == null) return "linked_status_unknown";
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(
        r("WAWebHatchLinkedStatusManager").getKnownConfirmedLinkedStatusState(),
      );
      return n != null
        ? n
        : o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled()
          ? "claim"
          : "gate_off";
    }
    function b(e) {
      return (
        e.closest(p) != null &&
        o("WAWebChatCollection").ChatCollection.getActive() != null
      );
    }
    ((l.maybeOpenHatchPeerInviteFromClick = g),
      (l.maybeOpenHatchPeerInviteInMuse = h));
  },
  226,
);
