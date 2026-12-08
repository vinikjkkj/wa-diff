__d(
  "WAWebHatchPayloadDecoder",
  [
    "WAWebHatchApprovalRecordDecoder",
    "WAWebHatchChannelNotificationDecoder",
    "WAWebHatchJsonReaders",
    "WAWebHatchSecureMediaDecoder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "agent.status",
      s = "browser_task.presentation",
      u = "hitl.approval_record",
      c = "identity.updated",
      d = "notification";
    function m(e) {
      return e === s || e === u || e === c || e === d;
    }
    function p(e) {
      return e.opKey === s;
    }
    function _(t, n) {
      var r = t.opKey,
        o = t.payload;
      return r === e
        ? { kind: "agent_status", status: y(o) }
        : r === s
          ? { kind: "browser_task", payload: o }
          : r === u
            ? g(o, n)
            : r === c
              ? f(o)
              : r === d
                ? h(o)
                : { kind: "unknown" };
    }
    function f(e) {
      var t = C(e);
      return (t.name != null &&
        !o("WAWebHatchJsonReaders").isBlankText(t.name)) ||
        t.secureImage != null ||
        t.secureVideoVariants != null
        ? { kind: "identity", identity: t }
        : { kind: "unknown" };
    }
    function g(e, t) {
      var n = o(
        "WAWebHatchApprovalRecordDecoder",
      ).decodeHatchApprovalRecordEvent(e, t);
      return n != null
        ? { kind: "approval_record", event: n }
        : { kind: "unknown" };
    }
    function h(e) {
      var t = o(
        "WAWebHatchChannelNotificationDecoder",
      ).decodeHatchChannelNotification(e);
      return t != null
        ? { kind: "channel_notification", notification: t }
        : { kind: "unknown" };
    }
    function y(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "activity_emoji");
      return babelHelpers.extends(
        {
          activityCode: o("WAWebHatchJsonReaders").readString(
            e,
            "activity_code",
          ),
        },
        t != null && t !== "" ? { activityEmoji: t } : null,
        {
          activityText: o("WAWebHatchJsonReaders").readString(
            e,
            "activity_text",
          ),
        },
      );
    }
    function C(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "avatar");
      return {
        name: o("WAWebHatchJsonReaders").readString(e, "name"),
        secureImage: o("WAWebHatchSecureMediaDecoder").readSecureMediaField(
          t,
          "secure_image",
        ),
        secureVideoVariants: b(
          o("WAWebHatchJsonReaders").readField(t, "secure_video_variants"),
        ),
      };
    }
    function b(e) {
      if (!Array.isArray(e)) return null;
      var t = {},
        n = !1;
      for (var r of e) {
        var a = o("WAWebHatchJsonReaders").readString(r, "variant"),
          i = o("WAWebHatchSecureMediaDecoder").readSecureMediaField(
            r,
            "media",
          );
        a != null && a !== "" && i != null && ((t[a] = i), (n = !0));
      }
      return n ? t : null;
    }
    ((l.bypassesLastWriteWins = m),
      (l.isHatchBrowserTaskPresentationEvent = p),
      (l.decodeHatchPayload = _));
  },
  98,
);
