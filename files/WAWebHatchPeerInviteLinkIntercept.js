__d(
  "WAWebHatchPeerInviteLinkIntercept",
  [
    "fbt",
    "JSResourceForInteraction",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebChatCollection",
    "WAWebExternalLink.react",
    "WAWebHatchConnectionsAiSession",
    "WAWebHatchFrontendGating",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchPeerInviteUrl",
    "WAWebUserPrefsMeUser",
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
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v = '[data-testid="conversation-panel-messages"]',
      S = 1e4,
      R = 1,
      L = new Set(),
      E = new Map(),
      k = r("JSResourceForInteraction")("WAWebHatchPeerInviteActions").__setRef(
        "WAWebHatchPeerInviteLinkIntercept",
      );
    function I(e, t) {
      if (e.type === "auxclick" && e.button !== R) return !1;
      var n = e.target,
        r = n instanceof Element ? n.closest("a") : null;
      if (!(r instanceof HTMLElement)) return !1;
      var o = r.getAttribute("href");
      return o == null || o === "" || !t(r) || !T(o, r)
        ? !1
        : (e.preventDefault(), !0);
    }
    function T(t, n) {
      var a;
      try {
        a = B(t);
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
      return a === "not_invite_host"
        ? !1
        : a === "claim_once_linked"
          ? (D(t, n), !0)
          : a !== "claim"
            ? (o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[hatch-peer-invite] link not claimed: ",
                    "",
                  ])),
                a,
              ),
              !1)
            : (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[hatch-peer-invite] link claimed",
                  ])),
              ),
              A(t, P(n)),
              !0);
    }
    function D(e, t) {
      if (L.has(e)) {
        (o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[hatch-peer-invite] link tapped again while its status read runs",
            ])),
        ),
          r("WAWebHatchLinkedStatusManager")
            .fetchConfirmedLinkedStatusStateIfUnknown()
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[hatch-peer-invite] status read for a repeated tap threw",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }));
        return;
      }
      o("WALogger").LOG(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose([
            "[hatch-peer-invite] link claimed before the linked status is known",
          ])),
      );
      var n = P(t);
      (L.add(e),
        x(e, n)
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[hatch-peer-invite] open after linked status threw",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-peer-invite-open-once-linked-threw");
          })
          .finally(function () {
            return L.delete(e);
          }));
    }
    async function x(e, t) {
      var n = await $();
      if (N(t)) {
        if (n != null) {
          (o("WALogger").LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-peer-invite] link not opened: ",
                "",
              ])),
            n,
          ),
            F(e));
          return;
        }
        A(e, t);
      }
    }
    async function $() {
      try {
        return (function (e) {
          if (e === "linked")
            return o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled()
              ? null
              : "gate_off";
          if (e === "unlinked") return "not_linked";
          if (e == null) return "linked_status_unknown";
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(
          await o("WAPromiseTimeout").promiseTimeout(
            r(
              "WAWebHatchLinkedStatusManager",
            ).fetchConfirmedLinkedStatusStateIfUnknown({ followRetries: !0 }),
            S,
            "hatch peer invite linked status read timed out",
          ),
        );
      } catch (e) {
        return e instanceof o("WACustomError").TimeoutError
          ? "linked_status_timed_out"
          : (o("WALogger")
              .ERROR(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[hatch-peer-invite] linked status or gate read threw",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-peer-invite-open-check-threw"),
            "open_check_threw");
      }
    }
    function P(e) {
      return {
        aiSessionId: M(e),
        chatId: w(),
        linkedAccountEpoch: o(
          "WAWebHatchLinkedAccountEpoch",
        ).getHatchLinkedAccountEpoch(),
        owner: o("WAWebUserPrefsMeUser").getMaybeMeLidUser(),
      };
    }
    function N(e) {
      var t, n;
      return e.linkedAccountEpoch ===
        o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch() &&
        ((t =
          (n = e.owner) == null
            ? void 0
            : n.equals(o("WAWebUserPrefsMeUser").getMaybeMeLidUser())) != null
          ? t
          : o("WAWebUserPrefsMeUser").getMaybeMeLidUser() == null)
        ? !0
        : (o("WALogger").LOG(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-peer-invite] link not opened: account changed since the tap",
              ])),
          ),
          !1);
    }
    function M(e) {
      return q(e)
        ? o(
            "WAWebHatchConnectionsAiSession",
          ).readHatchConnectionsTapAiSessionId()
        : null;
    }
    function w() {
      var e, t;
      return (e =
        (t = o("WAWebChatCollection").ChatCollection.getActive()) == null
          ? void 0
          : t.id) != null
        ? e
        : null;
    }
    function A(e, t) {
      k.load()
        .then(
          function (n) {
            N(t) &&
              n
                .openHatchPeerInviteInMuse(e, t.aiSessionId, t.chatId)
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      y ||
                        (y = babelHelpers.taggedTemplateLiteralLoose([
                          "hatch-peer-invite: open threw",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("hatch-peer-invite-open-threw");
                });
          },
          function (n) {
            (o("WALogger")
              .ERROR(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-invite: actions failed to load",
                  ])),
              )
              .catching(r("getErrorSafe")(n))
              .sendLogs("hatch-peer-invite-load-failed"),
              N(t) && F(e));
          },
        )
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: hand-off to the Muse threw",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-peer-invite-hand-off-threw");
        });
    }
    function F(e) {
      o("WDSToastImperativeHost").showWDSToast({
        dedupId: O(e),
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
    function O(e) {
      var t = E.get(e);
      return (
        t == null && ((t = E.size), E.set(e, t)),
        "hatch-peer-invite-open-link:" + t
      );
    }
    function B(e) {
      var t = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteUrlMismatch(e);
      if (t === "not_url" || t === "other_host") return "not_invite_host";
      if (t != null) return t;
      var n = W();
      return n === "not_linked" ||
        n === "linked_status_unknown" ||
        o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled()
        ? n
        : "gate_off";
    }
    function W() {
      return (function (e) {
        if (e === "linked") return "claim";
        if (e === "unlinked") return "not_linked";
        if (e == null)
          return r(
            "WAWebHatchLinkedStatusManager",
          ).canAwaitConfirmedLinkedStatusState()
            ? "claim_once_linked"
            : "linked_status_unknown";
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(
        r("WAWebHatchLinkedStatusManager").getKnownConfirmedLinkedStatusState(),
      );
    }
    function q(e) {
      return (
        e.closest(v) != null &&
        o("WAWebChatCollection").ChatCollection.getActive() != null
      );
    }
    ((l.maybeOpenHatchPeerInviteFromClick = I),
      (l.maybeOpenHatchPeerInviteInMuse = T));
  },
  226,
);
