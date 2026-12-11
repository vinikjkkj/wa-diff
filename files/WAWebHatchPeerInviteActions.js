__d(
  "WAWebHatchPeerInviteActions",
  [
    "fbt",
    "WALogger",
    "WAWebBoolFunc",
    "WAWebHatchConnectionsLogging",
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
      C = 15e3,
      b = 3e4,
      v = 15e3,
      S = 100,
      R = 10,
      L = "hatch-peer-invite-open",
      E = { detail: "account_changed", kind: "Failure" };
    function k(e, t) {
      var n;
      if (t == null) return I(e, r("WAWebNoop"));
      o("WAWebHatchConnectionsLogging").logHatchConnections(
        {
          action: "connection_invite_link_tap",
          invite_format: "link",
          link_route: "muse_chat",
        },
        t,
      );
      var a =
          (n = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteFragment(e)) !=
          null
            ? n
            : e,
        i = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        l = i + ":" + a;
      return I(e, function (e) {
        i === o("WAWebHatchVmConnection").getHatchVmAccountGeneration() &&
          o("WAWebHatchConnectionsLogging").logHatchConnectionInviteLinkResult(
            l,
            e,
            t,
          );
      });
    }
    async function I(t, n) {
      var r = M("open", function (e, n) {
          return e.peerInviteOpen(t, n, { timeoutMs: C });
        }),
        a = r.then(o("WAWebHatchPeerInvite").decodeHatchPeerInviteOpenResult);
      (F(t, a, n), n(await r));
      var i = await a;
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-peer-invite: open outcome=",
              "",
            ])),
          i.outcome,
        ),
        P(i) && N(),
        i
      );
    }
    async function T(e, t) {
      var n = o("WAWebHatchPeerInviteUrl").getHatchPeerInviteFragment(e);
      if (n == null)
        return { failureReason: null, museId: null, outcome: "invalid" };
      var r = await M(
          "accept",
          function (e, t) {
            return e.peerInviteAccept(n, t, { timeoutMs: b });
          },
          t,
        ),
        a = o("WAWebHatchPeerInvite").decodeHatchPeerInviteAcceptResult(r),
        i = o("WAWebHatchPeerInvite").readHatchPeerInviteAcceptedMuseId(r);
      return (
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-peer-invite: accept outcome=",
              "",
            ])),
          a,
        ),
        r.kind === "Ok" && i == null
          ? (o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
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
          : (W(o("WAWebHatchPeerInvite").readHatchPeerInvitePresentedIn(r)) &&
              q(),
            a !== "failed"
              ? { failureReason: null, museId: i, outcome: a }
              : {
                  failureClass: D(r),
                  failureReason: o(
                    "WAWebHatchPeerInvite",
                  ).readHatchPeerFailureReason(r),
                  museId: i,
                  outcome: a,
                })
      );
    }
    function D(e) {
      return e === E
        ? "cancelled"
        : o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(e);
    }
    async function x(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      try {
        if (!t()) return null;
        var n = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          new AbortController().signal,
        );
        return n.kind === "ready" ? await $(n.api, e, null, 1, t) : null;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: contacts read threw",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-peer-invite-contacts-threw"),
          null
        );
      }
    }
    async function $(e, t, n, r, a) {
      if (!a()) return null;
      var i = await e.peerContacts(S, n, { timeoutMs: v });
      if (i.kind !== "Ok")
        return (
          o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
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
      return s != null && r < R ? $(e, t, s, r + 1, a) : !1;
    }
    function P(e) {
      return (
        e.outcome === "posted" &&
        (e.presentedIn === "whatsapp" || e.presentedIn == null)
      );
    }
    function N() {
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
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-peer-invite: the Muse chat did not open",
                    ])),
                )
                .sendLogs("hatch-peer-invite-open-chat-failed");
          },
          function (e) {
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-invite: opening the Muse chat failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-peer-invite-open-chat-failed");
          },
        );
    }
    async function M(e, t, n) {
      n === void 0 && (n = o("WAWebBoolFunc").returnTrue);
      try {
        if (!n()) return E;
        var a = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          new AbortController().signal,
        );
        if (!n()) return E;
        if (a.kind !== "ready") return A(e, "no_vm_" + a.failure, "NO_CHANNEL");
        var i = await o(
          "WAWebRequestHatchConnectors",
        ).readHatchWhatsAppSessionId(a.api);
        if (!n()) return E;
        if (i == null)
          return A(e, o("WAWebHatchPeerInvite").HATCH_PEER_INVITE_NO_SESSION);
        var l = await t(a.api, i);
        return (
          l.kind !== "Ok"
            ? w(e, l)
            : o("WALogger").LOG(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-invite: ",
                    " answered session_id=sent",
                  ])),
                e,
              ),
          l
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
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
    function w(e, t) {
      var n = t.kind === "Rejected" ? t : { errorCode: null, statusCode: null },
        r = n.errorCode,
        a = n.statusCode;
      o("WALogger")
        .ERROR(
          h ||
            (h = babelHelpers.taggedTemplateLiteralLoose([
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
    function A(e, t, n) {
      return (
        o("WALogger")
          .ERROR(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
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
    function F(e, t, n) {
      var a = null,
        i = t.then(
          function (e) {
            if (((a = e), !O(e)))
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
                    return void I(e, n);
                  },
                }
              : null;
          },
          dedupId: L,
          message: function () {
            return a == null ? s._(/*BTDS*/ "") : B(a);
          },
          process: i,
          type: "loading",
        }));
    }
    function O(e) {
      return e.outcome === "posted" || e.outcome === "already_paired";
    }
    function B(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.outcome === "posted" &&
        (e.presentedIn === "app" || e.presentedIn === "other")
        ? U()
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
    function W(e) {
      return e === "app" || e === "other";
    }
    function q() {
      o("WDSToastImperativeHost").showWDSToast({ message: U() });
    }
    function U() {
      return s._(/*BTDS*/ "");
    }
    ((l.openHatchPeerInviteInMuse = k),
      (l.acceptHatchPeerInviteWithMuseId = T),
      (l.readHatchPeerContactVerified = x));
  },
  226,
);
