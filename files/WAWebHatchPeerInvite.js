__d(
  "WAWebHatchPeerInvite",
  ["WAWebHatchJsonReaders", "WAWebHatchPeerInviteUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 409,
      s = /^[0-9a-f]{64}$/,
      u = 410,
      c = 503,
      d = "no_session_id",
      m = new Set([
        "no_live_sas",
        "peer_status_starting",
        "peer_transport_unavailable",
      ]),
      p = new Set(["connections_unavailable", "peer_operation_unavailable"]),
      _ = "startup_not_ready",
      f = 2048,
      g = 120,
      h = 256,
      y =
        /(?:[\0-\x1F\x7F-\x9F\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/g,
      C =
        /(?!\n)(?:[\0-\x1F\x7F-\x9F\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/g;
    function b(e) {
      if (
        o("WAWebHatchJsonReaders").readNumber(e, "version") !== 1 ||
        o("WAWebHatchJsonReaders").readString(e, "action") !== "accept"
      )
        return null;
      var t = o("WAWebHatchJsonReaders").readString(e, "invitation_url"),
        n = w(o("WAWebHatchJsonReaders").readString(e, "body"), f, !0),
        r = w(o("WAWebHatchJsonReaders").readString(e, "button_label"), g);
      return t == null ||
        !o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(t) ||
        n == null ||
        r == null
        ? null
        : {
            accepted: o("WAWebHatchJsonReaders").readBool(e, "accepted") === !0,
            body: n,
            buttonLabel: r,
            deliveryId: w(
              o("WAWebHatchJsonReaders").readString(e, "delivery_id"),
              h,
            ),
            invitationUrl: t,
            museId: P(o("WAWebHatchJsonReaders").readString(e, "muse_id")),
            museName: w(
              o("WAWebHatchJsonReaders").readString(e, "muse_name"),
              h,
            ),
            peerMuseAvatarSha256: $(
              o("WAWebHatchJsonReaders").readString(e, "peer_muse_avatar"),
            ),
            personName: w(
              o("WAWebHatchJsonReaders").readString(e, "person_name"),
              h,
            ),
          };
    }
    function v(e) {
      return w(e, h);
    }
    function S(e) {
      if (e.kind === "Rejected")
        return { outcome: N(M(e)), presentedIn: null, reason: null };
      if (e.kind !== "Ok")
        return { outcome: "failed", presentedIn: null, reason: null };
      var t = (function (e) {
        return e === "posted"
          ? "posted"
          : e === "already_paired"
            ? "already_paired"
            : e === "expired"
              ? "expired"
              : e === "invalid"
                ? "invalid"
                : "failed";
      })(o("WAWebHatchJsonReaders").readString(e.value, "status"));
      return {
        outcome: t,
        presentedIn: R(e),
        reason: o("WAWebHatchJsonReaders").readString(e.value, "reason"),
      };
    }
    function R(e) {
      var t;
      return e.kind !== "Ok"
        ? null
        : (function (e) {
            return e === void 0 || e === ""
              ? null
              : e === "whatsapp"
                ? "whatsapp"
                : e === "app"
                  ? "app"
                  : "other";
          })(
            (t = o("WAWebHatchJsonReaders").readString(
              e.value,
              "presented_in",
            )) == null
              ? void 0
              : t.trim(),
          );
    }
    function L(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Ok" &&
          "value" in e
        ) {
          var t = e.value;
          if (P(o("WAWebHatchJsonReaders").readString(t, "muse_id")) == null)
            return "failed";
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Ok" &&
          "value" in e
        ) {
          var n = e.value;
          return o("WAWebHatchJsonReaders").readBool(
            n,
            "pending_remote_confirmation",
          ) === !1
            ? "connected"
            : "requested";
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected"
        ) {
          var r = e;
          return M(r);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Failure" &&
          "detail" in e
        ) {
          var a = e.detail;
          if (a === d) return "no_chat";
        }
        return "failed";
      })(e);
    }
    function E(e) {
      return I(e);
    }
    function k(e) {
      return I(e);
    }
    function I(e) {
      return e.kind === "Ok"
        ? P(o("WAWebHatchJsonReaders").readString(e.value, "muse_id"))
        : null;
    }
    function T(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "errorCode" in e
        ) {
          var t = e.errorCode;
          if (t === _ || m.has(t)) return "not_ready";
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "errorCode" in e &&
          "statusCode" in e &&
          e.statusCode === c
        ) {
          var n = e.errorCode;
          if (p.has(n)) return "unavailable";
        }
        return null;
      })(e);
    }
    function D(e, t) {
      var n = o("WAWebHatchJsonReaders")
        .readObjects(e, "items")
        .find(function (e) {
          return P(o("WAWebHatchJsonReaders").readString(e, "muse_id")) === t;
        });
      return n == null
        ? "absent"
        : o("WAWebHatchJsonReaders").readString(n, "status") === "verified"
          ? "verified"
          : "not_verified";
    }
    function x(e) {
      return P(o("WAWebHatchJsonReaders").readString(e, "next_cursor"));
    }
    function $(e) {
      return e != null && s.test(e) ? e : null;
    }
    function P(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    function N(e) {
      return e === "already_paired"
        ? "already_paired"
        : e === "expired"
          ? "expired"
          : e === "invalid"
            ? "invalid"
            : e === "requested" ||
                e === "connected" ||
                e === "conflict" ||
                e === "no_chat" ||
                e === "failed"
              ? "failed"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function M(t) {
      var n,
        r = (n = t.errorCode) != null ? n : "";
      return r === "already_paired"
        ? "already_paired"
        : r.includes("expired") || t.statusCode === u
          ? "expired"
          : r.includes("invalid") || r === "peer_invite_generation_unsupported"
            ? "invalid"
            : t.statusCode === e
              ? "conflict"
              : "failed";
    }
    function w(e, t, n) {
      n === void 0 && (n = !1);
      var r = e == null ? void 0 : e.replace(n ? C : y, "").trim();
      return r == null || r === "" ? null : Array.from(r).slice(0, t).join("");
    }
    ((l.HATCH_PEER_INVITE_NO_SESSION = d),
      (l.HATCH_PEER_NOT_READY_ERRORS = m),
      (l.HATCH_PEER_UNAVAILABLE_503_ERRORS = p),
      (l.parseHatchPairingLauncherAccept = b),
      (l.boundedHatchPeerName = v),
      (l.decodeHatchPeerInviteOpenResult = S),
      (l.readHatchPeerInvitePresentedIn = R),
      (l.decodeHatchPeerInviteAcceptResult = L),
      (l.readHatchPeerInviteAcceptedMuseId = E),
      (l.readHatchPeerInviteOpenedMuseId = k),
      (l.readHatchPeerFailureReason = T),
      (l.readHatchPeerContactStatus = D),
      (l.readHatchPeerContactsCursor = x));
  },
  98,
);
