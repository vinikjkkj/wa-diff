__d(
  "WAWebHatchPeerInviteActions",
  [
    "fbt",
    "WALogger",
    "WAWebBoolFunc",
    "WAWebChatCollection",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchM2MConsentStatus",
    "WAWebHatchPeerInvite",
    "WAWebHatchPeerInviteUrl",
    "WAWebHatchVmConnection",
    "WAWebNoop",
    "WAWebOpenHatchChatAction",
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
      I = { outcome: "failed", presentedIn: null, reason: "m2m_consent" };
    async function T(e, t, n) {
      var a;
      if (o("WAWebHatchM2MConsentStatus").isHatchM2MFeatureConsentEnabled()) {
        if (o("WAWebHatchM2MConsentStatus").isHatchM2MConsentReadRunning())
          return I;
        var i = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
          l = await o("WAWebHatchM2MConsentStatus").readHatchM2MConsent();
        if (i !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
          return I;
        if (l !== "allowed")
          return (
            o("WAWebHatchM2MConsentStatus").showHatchM2MConsentToast(l),
            I
          );
      }
      if (t == null) return D(e, n, r("WAWebNoop"));
      o("WAWebHatchConnectionsLogging").logHatchConnections(
        {
          action: "connection_invite_link_tap",
          invite_format: "link",
          link_route: "muse_chat",
        },
        t,
      );
      var s =
          (a = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteFragment(e)) !=
          null
            ? a
            : e,
        u = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        c = u + ":" + s;
      return D(e, n, function (e) {
        u === o("WAWebHatchVmConnection").getHatchVmAccountGeneration() &&
          o("WAWebHatchConnectionsLogging").logHatchConnectionInviteLinkResult(
            c,
            e,
            t,
          );
      });
    }
    async function D(t, n, r) {
      var a = F("open", function (e, n) {
          return e.peerInviteOpen(t, n, { timeoutMs: b });
        }),
        i = a.then(o("WAWebHatchPeerInvite").decodeHatchPeerInviteOpenResult);
      (W(t, i, r), r(await a));
      var l = await i;
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-peer-invite: open outcome=",
              "",
            ])),
          l.outcome,
        ),
        w(l) &&
          (M() === n
            ? A()
            : o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-invite: Muse chat not opened, another chat was opened",
                  ])),
              )),
        l
      );
    }
    async function x(e, t) {
      var n = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteFragment(e);
      if (n == null)
        return { failureReason: null, museId: null, outcome: "invalid" };
      var r = await F(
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
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-peer-invite: accept outcome=",
              "",
            ])),
          a,
        ),
        r.kind === "Ok" && i == null
          ? (o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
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
          : (V(o("WAWebHatchPeerInvite").readHatchPeerInvitePresentedIn(r)) &&
              H(),
            a !== "failed"
              ? { failureReason: null, museId: i, outcome: a }
              : {
                  failureClass: $(r),
                  failureReason: o(
                    "WAWebHatchPeerInvite",
                  ).readHatchPeerFailureReason(r),
                  museId: i,
                  outcome: a,
                })
      );
    }
    function $(e) {
      return e === k
        ? "cancelled"
        : o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(e);
    }
    async function P(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      try {
        if (!t()) return null;
        var n = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          new AbortController().signal,
        );
        return n.kind === "ready" ? await N(n.api, e, null, 1, t) : null;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: contacts read threw",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-peer-invite-contacts-threw"),
          null
        );
      }
    }
    async function N(e, t, n, r, a) {
      if (!a()) return null;
      var i = await e.peerContacts(R, n, { timeoutMs: S });
      if (i.kind !== "Ok")
        return (
          o("WALogger").WARN(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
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
      return s != null && r < L ? N(e, t, s, r + 1, a) : !1;
    }
    function M() {
      var e, t;
      return (e =
        (t = o("WAWebChatCollection").ChatCollection.getActive()) == null
          ? void 0
          : t.id) != null
        ? e
        : null;
    }
    function w(e) {
      return (
        e.outcome === "posted" &&
        (e.presentedIn === "whatsapp" || e.presentedIn == null)
      );
    }
    function A() {
      var e = !1;
      o("WAWebOpenHatchChatAction")
        .openHatchChat(function () {
          e = !0;
        })
        .then(
          function () {
            e ||
              o("WALogger")
                .ERROR(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-peer-invite: the Muse chat did not open",
                    ])),
                )
                .sendLogs("hatch-peer-invite-open-chat-failed");
          },
          function (e) {
            o("WALogger")
              .ERROR(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-invite: opening the Muse chat failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-peer-invite-open-chat-failed");
          },
        );
    }
    async function F(e, t, n) {
      n === void 0 && (n = o("WAWebBoolFunc").returnTrue);
      try {
        if (!n()) return k;
        var a = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          new AbortController().signal,
        );
        if (!n()) return k;
        if (a.kind !== "ready") return B(e, "no_vm_" + a.failure, "NO_CHANNEL");
        var i = await o(
          "WAWebRequestHatchConnectors",
        ).readHatchWhatsAppSessionId(a.api);
        if (!n()) return k;
        var l = await t(a.api, i);
        return (
          l.kind !== "Ok"
            ? O(e, l)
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
    function O(e, t) {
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
    function B(e, t, n) {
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
    function W(e, t, n) {
      var a = null,
        i = t.then(
          function (e) {
            if (((a = e), !q(e)))
              throw r("err")("hatch-peer-invite: open " + e.outcome);
          },
          function (e) {
            throw (
              (a = { outcome: "failed", presentedIn: null, reason: null }),
              e
            );
          },
        );
      (i.catch(r("WAWebNoop")),
        o("WDSToastImperativeHost").showWDSToast({
          action: function () {
            var t;
            return ((t = a) == null ? void 0 : t.outcome) === "failed"
              ? {
                  label: s._(/*BTDS*/ ""),
                  onPress: function () {
                    return void D(e, M(), n);
                  },
                }
              : null;
          },
          dedupId: E,
          message: function () {
            return a == null ? s._(/*BTDS*/ "") : U(a);
          },
          process: i,
          type: "loading",
        }));
    }
    function q(e) {
      return e.outcome === "posted" || e.outcome === "already_paired";
    }
    function U(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.outcome === "posted" &&
        (e.presentedIn === "app" || e.presentedIn === "other")
        ? G()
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
    function V(e) {
      return e === "app" || e === "other";
    }
    function H() {
      o("WDSToastImperativeHost").showWDSToast({ message: G() });
    }
    function G() {
      return s._(/*BTDS*/ "");
    }
    ((l.openHatchPeerInviteInMuse = T),
      (l.acceptHatchPeerInviteWithMuseId = x),
      (l.readHatchPeerContactVerified = P));
  },
  226,
);
