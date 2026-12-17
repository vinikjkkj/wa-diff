__d(
  "WAWebHatchPeerInviteContactAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebComposeBoxActions",
    "WAWebFindChatAction",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchPeerConnectionsActions",
    "WAWebHatchPeerContactRequestActions",
    "WAWebHatchVmConnection",
    "WAWebNetworkStatus",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = new Set(),
      p = new Map(),
      _ = new Map(),
      f = new Map(),
      g = 0,
      h = new Set(),
      y = new Map(),
      C = null;
    async function b(e) {
      var t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        n = await o("WAWebHatchPeerConnectionsActions").mintHatchPeerInviteLink(
          e.key,
        );
      if (n.kind !== "ok")
        return {
          failureClass: o(
            "WAWebHatchConnectionsLogging",
          ).hatchConnectionResultFailureClass(n),
          kind: "failed",
        };
      if (t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { failureClass: "cancelled", kind: "failed" };
      var r = await P(e.wid, n.value);
      return r
        ? (m.add(B(t, e.key)),
          (C = { atMs: Date.now(), generation: t }),
          { kind: "invited" })
        : { kind: "failed" };
    }
    function v() {
      return F(m);
    }
    async function S(e, t) {
      var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        a = t != null ? await x(e, t, n) : { kind: "failed" };
      return (
        a.kind !== "sent" &&
          a.kind !== "stale" &&
          r("WAWebNetworkStatus").online &&
          n === o("WAWebHatchVmConnection").getHatchVmAccountGeneration() &&
          h.add(B(n, e.key)),
        a
      );
    }
    async function R(e, t) {
      var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        r = await Promise.all(
          t.map(function (e) {
            return o(
              "WAWebHatchPeerConnectionsActions",
            ).cancelHatchPeerContactRequest(e);
          }),
        );
      return r.some(function (e) {
        return e.kind !== "ok";
      })
        ? "failed"
        : (p.delete(B(n, e.key)), t.forEach(A), "cancelled");
    }
    function L() {
      return O(p);
    }
    async function E() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      (Array.from(_).forEach(function (t) {
        var n = t[0],
          r = t[1];
        r.generation !== e && _.delete(n);
      }),
        await Promise.all(
          Array.from(_).map(function (t) {
            var n = t[0],
              r = t[1].deliveryId;
            return M(n, r, e);
          }),
        ));
    }
    async function k() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      await Promise.all(
        Array.from(y).map(function (t) {
          var n = t[0],
            r = t[1];
          return r === e ? w(n, e) : y.delete(n);
        }),
      );
    }
    function I() {
      return g;
    }
    function T(e, t) {
      var n = B(o("WAWebHatchVmConnection").getHatchVmAccountGeneration(), "");
      Array.from(p).forEach(function (r) {
        var o = r[0],
          a = r[1],
          i = a.every(function (n) {
            var r = f.get(n);
            return r != null && r <= t && !e.has(n);
          });
        o.startsWith(n) && i && (p.delete(o), a.forEach(A));
      });
    }
    function D() {
      return F(h);
    }
    async function x(t, n, a) {
      if (!t.wid.isLid()) return { kind: "failed" };
      var i = o("WAWebWidFactory").asUserLidOrThrow(t.wid),
        l = await o(
          "WAWebHatchPeerConnectionsActions",
        ).mintHatchPeerContactRequest(t.name, i, n);
      if (l.kind !== "ok")
        return {
          failureClass: o(
            "WAWebHatchConnectionsLogging",
          ).hatchConnectionResultFailureClass(l),
          kind: "failed",
        };
      if (a !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { kind: "stale" };
      var s = l.value,
        u = await o("WAWebHatchPeerContactRequestActions")
          .sendHatchPeerContactRequest(i, s, n)
          .catch(function (t) {
            return (
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-peer-invite: contact request send threw",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("hatch-peer-invite-contact-send-threw"),
              { kind: "failed" }
            );
          });
      if (a !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { kind: "stale" };
      var c =
        u.kind === "ok" && u.value.kind === "sent" ? u.value.deliveryId : null;
      return c == null
        ? (w(s.inviteId, a),
          u.kind === "ok" && u.value.kind === "not_reachable"
            ? { kind: "not_sent" }
            : {
                failureClass: o(
                  "WAWebHatchConnectionsLogging",
                ).hatchConnectionResultFailureClass(u),
                kind: "failed",
              })
        : (p.set(B(a, t.key), [s.inviteId]),
          (g += 1),
          f.set(s.inviteId, g),
          (C = { atMs: Date.now(), generation: a }),
          _.set(s.inviteId, { deliveryId: c, generation: a }),
          M(s.inviteId, c, a),
          { kind: "sent" });
    }
    function $() {
      var e = C;
      return e != null &&
        e.generation ===
          o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
        ? e.atMs
        : null;
    }
    async function P(e, t) {
      try {
        var n = await o("WAWebFindChatAction").findOrCreateLatestChat(
            e,
            "hatchConnectionsInvite",
          ),
          a = n.chat,
          i = a.active;
        i ||
          a.setComposeContents({
            text: N(a, t),
            timestamp: o("WATimeUtils").unixTime(),
          });
        var l = await o("WAWebCmd").Cmd.openChatFromUnread({
          chat: a,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.InfoDrawer,
        });
        return (
          l && i && o("WAWebComposeBoxActions").ComposeBoxActions.paste(a, t),
          l && o("WAWebComposeBoxActions").ComposeBoxActions.focus(a),
          l
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: opening the chat failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-peer-invite-open-chat-failed"),
          !1
        );
      }
    }
    function N(e, t) {
      var n, r;
      o("WAWebComposeBoxActions").ComposeBoxActions.trigger(
        "flush_compose_contents_" + e.id.toString(),
      );
      var a = (
        (n = (r = e.getComposeContents()) == null ? void 0 : r.text) != null
          ? n
          : ""
      ).trimEnd();
      return a !== ""
        ? a +
            `
` +
            t
        : t;
    }
    async function M(e, t, n) {
      var a,
        i = await o("WAWebHatchPeerContactRequestActions")
          .registerHatchPeerInviteDelivery(e, t)
          .catch(function (e) {
            return (
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-peer-invite: contact request delivery record threw",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("hatch-peer-invite-contact-delivery-threw"),
              null
            );
          });
      (i == null ? void 0 : i.kind) === "ok" &&
        ((a = _.get(e)) == null ? void 0 : a.generation) === n &&
        _.delete(e);
    }
    async function w(e, t) {
      var n = await o("WAWebHatchPeerConnectionsActions")
        .cancelHatchPeerContactRequest(e)
        .catch(function (e) {
          return (
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-invite: revoking an unsent contact request threw",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-peer-invite-revoke-unsent-threw"),
            null
          );
        });
      if ((n == null ? void 0 : n.kind) === "ok") {
        y.delete(e);
        return;
      }
      (n != null &&
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-peer-invite: revoking an unsent contact request failed",
              ])),
          )
          .sendLogs("hatch-peer-invite-revoke-unsent-failed"),
        y.set(e, t));
    }
    function A(e) {
      (_.delete(e), f.delete(e));
    }
    function F(e) {
      var t = B(o("WAWebHatchVmConnection").getHatchVmAccountGeneration(), "");
      return new Set(
        Array.from(e)
          .filter(function (e) {
            return e.startsWith(t);
          })
          .map(function (e) {
            return e.slice(t.length);
          }),
      );
    }
    function O(e) {
      var t = B(o("WAWebHatchVmConnection").getHatchVmAccountGeneration(), "");
      return new Map(
        Array.from(e)
          .filter(function (e) {
            var n = e[0];
            return n.startsWith(t);
          })
          .map(function (e) {
            var n = e[0],
              r = e[1];
            return [n.slice(t.length), r];
          }),
      );
    }
    function B(e, t) {
      return e + "|" + t;
    }
    ((l.inviteHatchPeerContact = b),
      (l.getHatchPeerInvitedContactKeys = v),
      (l.requestHatchPeerContact = S),
      (l.cancelHatchPeerContactRequestFor = R),
      (l.getHatchPeerSentContactRequests = L),
      (l.registerHatchPeerContactDeliveries = E),
      (l.revokeHatchPeerUnsentContactRequests = k),
      (l.getHatchPeerContactRequestMark = I),
      (l.dropHatchPeerSentContactRequestsNotListed = T),
      (l.getHatchPeerContactRequestFailedKeys = D),
      (l.getHatchPeerLatestContactInviteAtMs = $));
  },
  98,
);
