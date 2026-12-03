__d(
  "WAWebHandleHatchMetadataSync",
  [
    "WALogger",
    "WAWebAIHatchIdentityStore",
    "WAWebCurrentUser",
    "WAWebHandleHatchAgentStatus",
    "WAWebHandleHatchApproval",
    "WAWebHandleHatchChannelNotification",
    "WAWebHatchBodyEncoding",
    "WAWebHatchChannelNotificationDecoder",
    "WAWebHatchMetadataExchangeManager",
    "WAWebHatchPayloadDecoder",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = new Map();
    function m(t, n, a) {
      try {
        e: {
          var i = t;
          if (
            ((typeof i == "object" && i !== null) || typeof i == "function") &&
            i.type === "res" &&
            "requestId" in i &&
            "response" in i
          ) {
            var l = i.requestId,
              s = i.response;
            l != null && p(l, s);
            break e;
          }
          if (
            ((typeof i == "object" && i !== null) || typeof i == "function") &&
            i.type === "event" &&
            "event" in i
          ) {
            var u = i.event;
            _(u, n, a);
            break e;
          }
          break e;
        }
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-metadata: handler failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("hatch-metadata-handler-error");
      }
    }
    function p(e, t) {
      if (t.status !== "ok" || t.bodyEncoding == null) {
        r("WAWebHatchMetadataExchangeManager").resolveRequest(e, t);
        return;
      }
      var n = t.body;
      if (typeof n != "string") {
        r("WAWebHatchMetadataExchangeManager").failRequest(e, "decode_failed");
        return;
      }
      if (r("WAWebHatchMetadataExchangeManager").isPending(e)) {
        var a = t.method;
        o("WAWebHatchBodyEncoding")
          .inflateHatchResponseBody(n)
          .then(
            function (t) {
              var n = t.body,
                i = t.compressedBytes,
                l = t.inflatedBytes;
              (o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-metadata: inflated res method=",
                    " wire_bucket=",
                    " decoded_bucket=",
                    "",
                  ])),
                a,
                o("WAWebHatchBodyEncoding").hatchSizeBucket(i),
                o("WAWebHatchBodyEncoding").hatchSizeBucket(l),
              ),
                r("WAWebHatchMetadataExchangeManager").resolveRequest(e, {
                  status: "ok",
                  method: a,
                  body: n,
                }));
            },
            function (t) {
              (o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-metadata: gzip inflate failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("hatch-metadata-gzip-inflate-error"),
                r("WAWebHatchMetadataExchangeManager").failRequest(
                  e,
                  "decode_failed",
                ));
            },
          );
      }
    }
    function _(e, t, n) {
      var r = o("WAWebHatchPayloadDecoder").decodeHatchPayload(e);
      if (
        !(
          !o("WAWebHatchPayloadDecoder").bypassesLastWriteWins(e.opKey) && !f(e)
        )
      ) {
        if ((g(t, e, r), e.operation === "REMOVE")) {
          r.kind === "approval_record" &&
            o("WAWebHandleHatchApproval").handleRemovedHatchApprovalRecord(
              r.event,
            );
          return;
        }
        r.kind === "agent_status"
          ? o("WAWebHandleHatchAgentStatus").handleHatchAgentStatus(r.status)
          : r.kind === "identity"
            ? o("WAWebAIHatchIdentityStore").applyHatchIdentity(r.identity)
            : r.kind === "approval_record"
              ? o("WAWebHandleHatchApproval").handleHatchApprovalRecord(
                  r.event,
                  n,
                )
              : r.kind === "channel_notification" &&
                o(
                  "WAWebHandleHatchChannelNotification",
                ).handleHatchChannelNotification(r.notification);
      }
    }
    function f(e) {
      var t = e.index,
        n = e.seq,
        r = e.timestamp;
      if (r == null) return !0;
      var o = d.get(t),
        a =
          o == null ||
          r > o.timestamp ||
          (r === o.timestamp && n != null && o.seq != null && n > o.seq);
      return (a && d.set(t, { timestamp: r, seq: n }), a);
    }
    function g(e, t, n) {
      var r;
      if (o("WAWebCurrentUser").isEmployee()) {
        var a =
          n.kind === "agent_status"
            ? (r = n.status.activityCode) != null
              ? r
              : "none"
            : "n/a";
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-metadata: decoded msgId=",
              " op=",
              " action=",
              " kind=",
              " code=",
              "",
            ])),
          e != null ? e : "unknown",
          t.opKey,
          t.operation,
          n.kind,
          a,
        );
      }
    }
    function h(e) {
      return e.kind === "channel_notification"
        ? {
            kind: e.kind,
            notification: o(
              "WAWebHatchChannelNotificationDecoder",
            ).summarizeHatchChannelNotification(e.notification),
          }
        : e;
    }
    l.handleHatchMetadataSync = m;
  },
  98,
);
