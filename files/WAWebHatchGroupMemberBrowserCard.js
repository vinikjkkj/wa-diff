__d(
  "WAWebHatchGroupMemberBrowserCard",
  [
    "WALogger",
    "WAWebHatchBrowserTaskReplies",
    "WAWebHatchBrowserTaskState",
    "WAWebHatchBrowserTaskTerminalState",
    "WAWebHatchGroupMemberBrowserReplies",
    "WAWebHatchJsonReaders",
    "WAWebHatchLenientBase64",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Set([
        "controlOwner",
        "controlledByMe",
        "controllerName",
        "status",
      ]),
      c = "user",
      d = [
        "control_owner",
        "controller_name",
        "screenshot_base64",
        "status",
        "task_id",
      ],
      m = ["controlled_by_me", "unchanged"],
      p = Object.freeze({ kind: "noAnswer" }),
      _ = Object.freeze({ kind: "failed" });
    function f(t, n) {
      if (
        n == null ||
        n.statusCode ===
          o("WAWebHatchBrowserTaskReplies").BROWSER_TASK_TRANSPORT_FAILURE
            .statusCode
      )
        return p;
      if (n.statusCode !== 200) {
        var r = o(
          "WAWebHatchGroupMemberBrowserReplies",
        ).readGroupMemberBrowserRefusal(n);
        return r != null
          ? { kind: "refused", refusal: r }
          : (o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-browser-member/card-unreadable status=",
                  "",
                ])),
              n.statusCode,
            ),
            _);
      }
      var a = g(t, n.body);
      return a == null
        ? (o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-browser-member/card-unreadable status=",
                "",
              ])),
            n.statusCode,
          ),
          _)
        : { card: a, kind: "card" };
    }
    function g(e, t) {
      var n,
        r,
        a,
        i = C(e, k(t)),
        l = b(i),
        s = o("WAWebHatchJsonReaders").readString(i, "screenshot_base64"),
        d =
          s == null
            ? null
            : o("WAWebHatchLenientBase64").decodeLenientBase64(s);
      if (i == null || l == null || (s != null && d == null)) return null;
      var m =
        (n = o("WAWebHatchJsonReaders").readBool(i, "unchanged")) != null
          ? n
          : !1;
      return {
        controllerName: E(
          o("WAWebHatchJsonReaders").readString(i, "controller_name"),
        ),
        isControlledByMe:
          (r = o("WAWebHatchJsonReaders").readBool(i, "controlled_by_me")) !=
          null
            ? r
            : !1,
        isUnchanged: m,
        isUserControlled:
          ((a = o("WAWebHatchJsonReaders").readString(i, "control_owner")) ==
          null
            ? void 0
            : a.trim().toLowerCase()) === c,
        revision: l,
        screenshot: R(i, d),
        sentFields: m ? L(i) : u,
        status: o("WAWebHatchJsonReaders").readString(i, "status"),
      };
    }
    function h(e) {
      return e.isUserControlled && !e.isControlledByMe;
    }
    function y(e) {
      return (function (e) {
        return e === "stopped" || e === "superseded";
      })(o("WAWebHatchBrowserTaskTerminalState").normalizedTaskState(e.status));
    }
    function C(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(t, "result"),
        r = o("WAWebHatchJsonReaders").readField(t, "ok");
      return (r == null || r === !0) &&
        o("WAWebHatchJsonReaders").isObject(n) &&
        !v(n) &&
        S(o("WAWebHatchJsonReaders").readString(n, "task_id"), e)
        ? n
        : null;
    }
    function b(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "revision");
      if (t != null) return t === "" ? null : t;
      var n = o("WAWebHatchJsonReaders").readNumber(e, "revision");
      return n != null && Number.isSafeInteger(n) ? String(n) : null;
    }
    function v(e) {
      return (
        d.some(function (t) {
          return (
            o("WAWebHatchJsonReaders").readField(e, t) != null &&
            o("WAWebHatchJsonReaders").readString(e, t) == null
          );
        }) ||
        m.some(function (t) {
          return (
            o("WAWebHatchJsonReaders").readField(e, t) != null &&
            o("WAWebHatchJsonReaders").readBool(e, t) == null
          );
        })
      );
    }
    function S(e, t) {
      return (
        e == null ||
        o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e) ===
          o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(t)
      );
    }
    function R(e, t) {
      return t == null || t.length === 0
        ? null
        : {
            bytes: t,
            contentType: o("WAWebHatchJsonReaders").readString(
              e,
              "screenshot_content_type",
            ),
            updatedAtMs: o("WAWebHatchJsonReaders").readNumber(
              e,
              "screenshot_updated_at_ms",
            ),
          };
    }
    function L(e) {
      var t = new Set();
      return (
        o("WAWebHatchJsonReaders").readString(e, "status") != null &&
          t.add("status"),
        o("WAWebHatchJsonReaders").readField(e, "control_owner") !== void 0 &&
          t.add("controlOwner"),
        o("WAWebHatchJsonReaders").readField(e, "controller_name") !== void 0 &&
          t.add("controllerName"),
        o("WAWebHatchJsonReaders").readBool(e, "controlled_by_me") != null &&
          t.add("controlledByMe"),
        t
      );
    }
    function E(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    function k(e) {
      if (e == null) return null;
      try {
        return JSON.parse(new TextDecoder().decode(e));
      } catch (e) {
        return null;
      }
    }
    ((l.readGroupMemberBrowserCard = f),
      (l.decodeGroupMemberBrowserCard = g),
      (l.isControlledByAnotherMember = h),
      (l.isEndedGroupMemberBrowserCard = y));
  },
  98,
);
