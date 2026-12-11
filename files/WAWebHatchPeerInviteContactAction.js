__d(
  "WAWebHatchPeerInviteContactAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebComposeBoxActions",
    "WAWebDebugHatchDirectSend",
    "WAWebFindChatAction",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchPeerConnectionsActions",
    "WAWebHatchVmConnection",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set(),
      u = new Map(),
      c = null;
    async function d(e) {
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
      var r = await g(e.wid, n.value);
      return r
        ? (s.add(y(t, e.key)),
          (c = { atMs: Date.now(), generation: t }),
          { kind: "invited" })
        : { kind: "failed" };
    }
    function m() {
      var e = y(o("WAWebHatchVmConnection").getHatchVmAccountGeneration(), "");
      return new Set(
        Array.from(s)
          .filter(function (t) {
            return t.startsWith(e);
          })
          .map(function (t) {
            return t.slice(e.length);
          }),
      );
    }
    async function p(e) {
      if (
        !o("WAWebDebugHatchDirectSend").isHatchDirectSendEnabled() ||
        !e.wid.isLid()
      )
        return "failed";
      var t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        n = await o(
          "WAWebHatchPeerConnectionsActions",
        ).mintHatchPeerMailboxInvite(e.name, e.key);
      if (
        n.kind !== "ok" ||
        t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
      )
        return "failed";
      var r = await o(
        "WAWebHatchPeerConnectionsActions",
      ).sendHatchPeerMailboxInvite(
        { kind: "whatsapp", lid: o("WAWebWidFactory").asUserLidOrThrow(e.wid) },
        n.value,
      );
      if (
        r.kind !== "ok" ||
        t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
      )
        return "failed";
      var a = r.value === "sent" ? "sent" : "not_on_muse";
      return (
        u.set(y(t, e.key), a),
        a === "sent" && (c = { atMs: Date.now(), generation: t }),
        a
      );
    }
    function _() {
      var e = y(o("WAWebHatchVmConnection").getHatchVmAccountGeneration(), "");
      return new Map(
        Array.from(u)
          .filter(function (t) {
            var n = t[0];
            return n.startsWith(e);
          })
          .map(function (t) {
            var n = t[0],
              r = t[1];
            return [n.slice(e.length), r];
          }),
      );
    }
    function f() {
      var e = c;
      return e != null &&
        e.generation ===
          o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
        ? e.atMs
        : null;
    }
    async function g(t, n) {
      try {
        var a = await o("WAWebFindChatAction").findOrCreateLatestChat(
            t,
            "hatchConnectionsInvite",
          ),
          i = a.chat,
          l = i.active;
        l ||
          i.setComposeContents({
            text: h(i, n),
            timestamp: o("WATimeUtils").unixTime(),
          });
        var s = await o("WAWebCmd").Cmd.openChatFromUnread({
          chat: i,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.InfoDrawer,
        });
        return (
          s && l && o("WAWebComposeBoxActions").ComposeBoxActions.paste(i, n),
          s && o("WAWebComposeBoxActions").ComposeBoxActions.focus(i),
          s
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-invite: opening the chat failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-peer-invite-open-chat-failed"),
          !1
        );
      }
    }
    function h(e, t) {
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
    function y(e, t) {
      return e + "|" + t;
    }
    ((l.inviteHatchPeerContact = d),
      (l.getHatchPeerInvitedContactKeys = m),
      (l.directSendHatchPeerContact = p),
      (l.getHatchPeerContactMuseRequests = _),
      (l.getHatchPeerLatestContactInviteAtMs = f));
  },
  98,
);
