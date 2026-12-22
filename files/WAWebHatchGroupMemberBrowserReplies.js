__d(
  "WAWebHatchGroupMemberBrowserReplies",
  ["WAWebHatchBrowserTaskReplies", "WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([401, 403, 404, 409, 503]),
      s = Object.freeze({ kind: "forbidden" }),
      u = Object.freeze({ kind: "memberApiMissing" }),
      c = Object.freeze({ kind: "memberLeft" }),
      d = Object.freeze({ kind: "memberSessionRequired" }),
      m = Object.freeze({ kind: "taskNotInGroup" }),
      p = Object.freeze({ kind: "unauthorized" }),
      _ = Object.freeze({ kind: "unavailable" }),
      f = Object.freeze({ kind: "watchDisabled" });
    function g(t) {
      if (!e.has(t.statusCode)) return null;
      var n = k(x(t.body)),
        r = T(n);
      return t.statusCode === 401
        ? p
        : t.statusCode === 403
          ? E(r)
          : t.statusCode === 404
            ? r === "browser_task_not_in_group"
              ? m
              : u
            : t.statusCode === 409
              ? r === "browser_control_conflict"
                ? { controllerName: D(n), kind: "controlConflict" }
                : null
              : t.statusCode === 503
                ? _
                : null;
    }
    function h(e) {
      return e != null && e.statusCode >= 200 && e.statusCode < 300;
    }
    function y(e, t) {
      var n;
      return t.statusCode === 401 || t.statusCode === 403
        ? "gone"
        : ((n = g(t)) == null ? void 0 : n.kind) === "controlConflict"
          ? "heldByOther"
          : o("WAWebHatchBrowserTaskReplies").readPresentReply(e, t);
    }
    function C(e, t, n, r) {
      var a = g(t);
      if (a != null) return b(a);
      var i = o("WAWebHatchBrowserTaskReplies").readControlReply(e, t, n, r);
      return i.kind === "granted" && L(t) ? { kind: "heldByOther" } : i;
    }
    function b(e) {
      return e.kind === "controlConflict"
        ? { kind: "heldByOther" }
        : e.kind === "unavailable"
          ? { kind: "retry" }
          : { kind: "notControllable" };
    }
    function v(e) {
      return (
        e.statusCode === 503 &&
        T(o("WAWebHatchJsonReaders").readField(x(e.body), "error")) ===
          "browser_takeover_control_unavailable"
      );
    }
    function S(e) {
      var t = o("WAWebHatchJsonReaders").readField(x(e.body), "error");
      return (
        e.statusCode === 409 &&
        T(t) === "invalid_state" &&
        o("WAWebHatchJsonReaders").readBool(t, "retryable") === !1
      );
    }
    function R(e) {
      var t,
        n = o("WAWebHatchJsonReaders").readField(
          o("WAWebHatchJsonReaders").readField(x(e.body), "result"),
          "lease",
        ),
        r =
          (t = o("WAWebHatchJsonReaders").readString(n, "takeover_id")) == null
            ? void 0
            : t.trim();
      return r != null && r !== "" ? r : null;
    }
    function L(e) {
      var t = o("WAWebHatchJsonReaders").readField(x(e.body), "result");
      return (
        o("WAWebHatchJsonReaders").readBool(t, "controlled_by_me") === !1 ||
        o("WAWebHatchJsonReaders").readBool(
          o("WAWebHatchJsonReaders").readField(t, "lease"),
          "controlled_by_me",
        ) === !1
      );
    }
    function E(e) {
      return e === "group_member_left"
        ? c
        : e === "group_member_required"
          ? d
          : e === "group_member_browser_watch_disabled"
            ? f
            : s;
    }
    function k(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "error");
      return I(o("WAWebHatchJsonReaders").readField(t, "code")) &&
        I(o("WAWebHatchJsonReaders").readField(t, "controller_name"))
        ? t
        : null;
    }
    function I(e) {
      return e == null || typeof e == "string";
    }
    function T(e) {
      var t;
      return (t = o("WAWebHatchJsonReaders").readString(e, "code")) == null
        ? void 0
        : t.trim().toLowerCase();
    }
    function D(e) {
      var t,
        n =
          (t = o("WAWebHatchJsonReaders").readString(e, "controller_name")) ==
          null
            ? void 0
            : t.trim();
      return n != null && n !== "" ? n : null;
    }
    function x(e) {
      if (e == null) return null;
      try {
        return JSON.parse(new TextDecoder().decode(e));
      } catch (e) {
        return null;
      }
    }
    ((l.readGroupMemberBrowserRefusal = g),
      (l.isGroupMemberReleaseAccepted = h),
      (l.readGroupMemberPresentReply = y),
      (l.readGroupMemberControlReply = C),
      (l.groupMemberRefusalControlResult = b),
      (l.isTakeoverControlUnavailable = v),
      (l.isTaskPageGone = S),
      (l.readGroupMemberTakeoverID = R),
      (l.grantNamesAnotherMember = L));
  },
  98,
);
