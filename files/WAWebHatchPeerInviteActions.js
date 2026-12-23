__d(
  "WAWebHatchPeerInviteActions",
  [
    "fbt",
    "WALogger",
    "WAWebBoolFunc",
    "WAWebChatCollection",
    "WAWebHatchConnectionsHandOffQpl",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchFrontendGating",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchM2MConsentStatus",
    "WAWebHatchPeerInvite",
    "WAWebHatchPeerInviteUrl",
    "WAWebHatchVmConnection",
    "WAWebNoop",
    "WAWebOpenHatchConnectionsForInvite.react",
    "WAWebRequestHatchConnectors",
    "WDSToastImperativeHost",
    "err",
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
      b = 15e3,
      v = 3e4,
      S = 15e3,
      R = 100,
      L = 10,
      E = "hatch-peer-invite-open",
      k = { detail: "account_changed", kind: "Failure" },
      I = { outcome: "failed", presentedIn: null, reason: "m2m_consent" },
      T = { outcome: "failed", presentedIn: null, reason: "gate_off" };
    async function D(e, t, n) {
      var a;
      if (!(await $())) return I;
      if (t == null) return N(e, n, r("WAWebNoop"));
      o("WAWebHatchConnectionsLogging").logHatchConnections(
        {
          action: "connection_invite_link_tap",
          invite_format: "link",
          link_route: "connections",
        },
        t,
      );
      var i = o(
          "WAWebHatchConnectionsHandOffQpl",
        ).startHatchConnectionsHandOffQpl(),
        l =
          (a = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteFragment(e)) !=
          null
            ? a
            : e,
        s = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        u = s + ":" + l;
      return N(
        e,
        n,
        function (e) {
          s === o("WAWebHatchVmConnection").getHatchVmAccountGeneration() &&
            o(
              "WAWebHatchConnectionsLogging",
            ).logHatchConnectionInviteLinkResult(u, e, t);
        },
        null,
        i,
      );
    }
    async function x(e, t) {
      var n = B(),
        a = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        i = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        l = {
          isStillCurrent: function () {
            return (
              o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled() &&
              a === o("WAWebHatchVmConnection").getHatchVmAccountGeneration() &&
              i ===
                o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
            );
          },
          museId: t,
        };
      return (await $())
        ? l.isStillCurrent()
          ? N(e, n, r("WAWebNoop"), l)
          : T
        : I;
    }
    async function $() {
      if (!o("WAWebHatchM2MConsentStatus").isHatchM2MFeatureConsentEnabled())
        return !0;
      if (o("WAWebHatchM2MConsentStatus").isHatchM2MConsentReadRunning())
        return !1;
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        t = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        n = await o("WAWebHatchM2MConsentStatus").readHatchM2MConsent();
      return e !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration() ||
        t !== o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
        ? !1
        : n !== "allowed"
          ? (o("WAWebHatchM2MConsentStatus").showHatchM2MConsentToast(n), !1)
          : !0;
    }
    function P(e, t, n, r, a) {
      var i = B();
      if (!(a != null && !a.isStillCurrent())) {
        if (
          !o("WAWebHatchM2MConsentStatus").isHatchM2MFeatureConsentEnabled()
        ) {
          N(e, i, t, a);
          return;
        }
        n !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration() ||
          r !==
            o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch() ||
          $().then(function (n) {
            n && N(e, i, t, a);
          });
      }
    }
    async function N(t, n, r, a, i) {
      var l;
      (a === void 0 && (a = null), i === void 0 && (i = null));
      var s = q(
          "open",
          function (e, n) {
            return e.peerInviteOpen(t, n, { timeoutMs: b });
          },
          (l = a) == null ? void 0 : l.isStillCurrent,
        ),
        m = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        p = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        _ = s.then(o("WAWebHatchPeerInvite").decodeHatchPeerInviteOpenResult);
      H(t, _, r, a);
      var f = "drop";
      try {
        var g = await s;
        r(g);
        var h = await _;
        if (
          (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-peer-invite: open outcome=",
                "",
              ])),
            h.outcome,
          ),
          m !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration() ||
            p !==
              o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch())
        )
          ((f = "cancel"),
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: Muse Network not opened, the Muse account changed",
                ])),
            ));
        else if (W(h))
          if (a != null && !a.isStillCurrent())
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: Muse Network not opened, the card's pairing gate turned off",
                ])),
            );
          else if (B() === n) {
            var y, C, v;
            (o(
              "WAWebOpenHatchConnectionsForInvite.react",
            ).openHatchConnectionsForInvite(
              (y =
                (C = o("WAWebHatchPeerInvite").readHatchPeerInviteOpenedMuseId(
                  g,
                )) != null
                  ? C
                  : (v = a) == null
                    ? void 0
                    : v.museId) != null
                ? y
                : null,
            ),
              (f = "success"));
          } else
            o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: Muse Network not opened, another chat was opened",
                ])),
            );
        else return h;
        return h;
      } finally {
        M(i, f);
      }
    }
    function M(e, t) {
      e: {
        if (t === "success") {
          e == null || e.end(!1);
          break e;
        }
        if (t === "cancel") {
          e == null || e.end(!0);
          break e;
        }
        if (t === "drop") {
          e == null || e.drop();
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    async function w(e, t) {
      var n = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteFragment(e);
      if (n == null)
        return { failureReason: null, museId: null, outcome: "invalid" };
      var r = await q(
          "accept",
          function (e, t) {
            return e.peerInviteAccept(n, t, { timeoutMs: v });
          },
          t,
        ),
        a = o("WAWebHatchPeerInvite").decodeHatchPeerInviteAcceptResult(r),
        i = o("WAWebHatchPeerInvite").readHatchPeerInviteAcceptedMuseId(r);
      return (
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-peer-invite: accept outcome=",
              "",
            ])),
          a,
        ),
        r.kind === "Ok" && i == null
          ? (o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-invite: accept answered without muse_id",
                  ])),
              )
              .sendLogs("hatch-peer-invite-accept-unacknowledged"),
            {
              failureClass: "malformed",
              failureReason: null,
              museId: null,
              outcome: a,
            })
          : (j(o("WAWebHatchPeerInvite").readHatchPeerInvitePresentedIn(r)) &&
              K(),
            a !== "failed"
              ? { failureReason: null, museId: i, outcome: a }
              : {
                  failureClass: A(r),
                  failureReason: o(
                    "WAWebHatchPeerInvite",
                  ).readHatchPeerFailureReason(r),
                  museId: i,
                  outcome: a,
                })
      );
    }
    function A(e) {
      return e === k
        ? "cancelled"
        : o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(e);
    }
    async function F(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      try {
        if (!t()) return null;
        var n = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          new AbortController().signal,
        );
        return n.kind === "ready" ? await O(n.api, e, null, 1, t) : null;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: contacts read threw",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-peer-invite-contacts-threw"),
          null
        );
      }
    }
    async function O(e, t, n, r, a) {
      if (!a()) return null;
      var i = await e.peerContacts(R, n, { timeoutMs: S });
      if (i.kind !== "Ok")
        return (
          o("WALogger").WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-peer-invite: contacts read refused kind=",
                "",
              ])),
            i.kind,
          ),
          null
        );
      var l = o("WAWebHatchPeerInvite").readHatchPeerContactStatus(i.value, t);
      if (l !== "absent") return l === "verified";
      var s = o("WAWebHatchPeerInvite").readHatchPeerContactsCursor(i.value);
      return s != null && r < L ? O(e, t, s, r + 1, a) : !1;
    }
    function B() {
      var e, t;
      return (e =
        (t = o("WAWebChatCollection").ChatCollection.getActive()) == null
          ? void 0
          : t.id) != null
        ? e
        : null;
    }
    function W(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.outcome === "posted" &&
        (e.presentedIn === "app" || e.presentedIn === "other")
        ? !1
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            (e.outcome === "posted" ||
              e.outcome === "already_paired" ||
              e.outcome === "expired" ||
              e.outcome === "invalid")
          ? !0
          : ((typeof e == "object" && e !== null) || typeof e == "function") &&
              e.outcome === "failed"
            ? !1
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    async function q(e, t, n) {
      n === void 0 && (n = o("WAWebBoolFunc").returnTrue);
      try {
        if (!n()) return k;
        var a = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          new AbortController().signal,
        );
        if (!n()) return k;
        if (a.kind !== "ready") return V(e, "no_vm_" + a.failure, "NO_CHANNEL");
        var i = await o(
          "WAWebRequestHatchConnectors",
        ).readHatchWhatsAppSessionId(a.api);
        if (!n()) return k;
        var l = await t(a.api, i);
        return (
          l.kind !== "Ok"
            ? U(e, l)
            : o("WALogger").LOG(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-invite: ",
                    " answered session_id=",
                    "",
                  ])),
                e,
                i != null ? "sent" : "omitted",
              ),
          l
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: ",
                  " threw",
                ])),
              e,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-peer-invite-" + e + "-threw"),
          { detail: "threw", kind: "Failure" }
        );
      }
    }
    function U(e, t) {
      var n = t.kind === "Rejected" ? t : { errorCode: null, statusCode: null },
        r = n.errorCode,
        a = n.statusCode;
      o("WALogger")
        .ERROR(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-peer-invite: ",
              " refused kind=",
              " status=",
              " code=",
              "",
            ])),
          e,
          t.kind,
          String(a != null ? a : "none"),
          r != null ? r : "none",
        )
        .sendLogs("hatch-peer-invite-" + e + "-refused");
    }
    function V(e, t, n) {
      return (
        o("WALogger")
          .ERROR(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-peer-invite: ",
                " not sent reason=",
                "",
              ])),
            e,
            t,
          )
          .sendLogs("hatch-peer-invite-" + e + "-not-sent"),
        { detail: t, kind: "Failure", reason: n }
      );
    }
    function H(e, t, n, a) {
      var i = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        l = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        u = null,
        c = t.then(
          function (e) {
            if (((u = e), !G(e)))
              throw r("err")("hatch-peer-invite: open " + e.outcome);
          },
          function (e) {
            throw (
              (u = { outcome: "failed", presentedIn: null, reason: null }),
              e
            );
          },
        );
      (c.catch(r("WAWebNoop")),
        o("WDSToastImperativeHost").showWDSToast({
          action: function () {
            var t, r;
            return ((t = u) == null ? void 0 : t.outcome) === "failed" &&
              ((r = a == null ? void 0 : a.isStillCurrent()) == null || r)
              ? {
                  label: s._(/*BTDS*/ ""),
                  onPress: function () {
                    return P(e, n, i, l, a);
                  },
                }
              : null;
          },
          dedupId: E,
          message: function () {
            return u == null ? s._(/*BTDS*/ "") : z(u);
          },
          process: c,
          type: "loading",
        }));
    }
    function G(e) {
      return e.outcome === "posted" || e.outcome === "already_paired";
    }
    function z(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.outcome === "posted" &&
        (e.presentedIn === "app" || e.presentedIn === "other")
        ? Q()
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.outcome === "posted"
          ? s._(/*BTDS*/ "")
          : ((typeof e == "object" && e !== null) || typeof e == "function") &&
              e.outcome === "already_paired"
            ? s._(/*BTDS*/ "")
            : ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                e.outcome === "expired"
              ? s._(/*BTDS*/ "")
              : ((typeof e == "object" && e !== null) ||
                    typeof e == "function") &&
                  e.outcome === "invalid" &&
                  e.reason === "pending_request"
                ? s._(/*BTDS*/ "")
                : ((typeof e == "object" && e !== null) ||
                      typeof e == "function") &&
                    e.outcome === "invalid"
                  ? s._(/*BTDS*/ "")
                  : ((typeof e == "object" && e !== null) ||
                        typeof e == "function") &&
                      e.outcome === "failed"
                    ? s._(/*BTDS*/ "")
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e,
                        );
                      })();
    }
    function j(e) {
      return e === "app" || e === "other";
    }
    function K() {
      o("WDSToastImperativeHost").showWDSToast({ message: Q() });
    }
    function Q() {
      return s._(/*BTDS*/ "");
    }
    ((l.openHatchPeerInviteInMuse = D),
      (l.openHatchPeerInviteFromCard = x),
      (l.acceptHatchPeerInviteWithMuseId = w),
      (l.readHatchPeerContactVerified = F));
  },
  226,
);
