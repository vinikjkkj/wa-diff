__d(
  "WAWebHatchPeerConnectionsDecoder",
  [
    "WAWebHatchJsonReaders",
    "WAWebHatchPeerInvite",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^[0-9a-f]{64}$/,
      s = "group",
      u = "peer",
      c = "whatsapp",
      d = "chat_group";
    function m(e) {
      var t = x(e);
      return t == null
        ? null
        : t
            .filter(function (e) {
              return (
                o("WAWebHatchJsonReaders").readBool(e, "active") === !0 &&
                o("WAWebHatchJsonReaders").readBool(e, "space_only") !== !0
              );
            })
            .map(N)
            .filter(Boolean);
    }
    function p(t, n) {
      var r = o("WAWebHatchJsonReaders").readString(n, "sha256");
      return r != null && e.test(r)
        ? { kind: "avatar", museId: t, sha256: r }
        : null;
    }
    function _(e) {
      return q(o("WAWebHatchJsonReaders").readString(e, "next"));
    }
    function f(e) {
      var t,
        n,
        r,
        a = N(o("WAWebHatchJsonReaders").readObject(e, "connection")),
        i = o("WAWebHatchJsonReaders").readInteger(e, "revision"),
        l =
          (t = o("WAWebHatchJsonReaders").readArray(e, "rules")) != null
            ? t
            : [];
      if (a == null || i == null || i < 0 || !Number.isSafeInteger(i))
        return null;
      var s = new Set(
        ((n = o("WAWebHatchJsonReaders").readArray(
          e,
          "unconfirmed_rule_ids",
        )) != null
          ? n
          : []
        ).filter(function (e) {
          return typeof e == "string";
        }),
      );
      return {
        connection: babelHelpers.extends({}, a, {
          chatSessionId:
            (r = a.chatSessionId) != null
              ? r
              : q(o("WAWebHatchJsonReaders").readString(e, "chat_session_id")),
        }),
        revision: i,
        rules: l
          .filter(o("WAWebHatchJsonReaders").isObject)
          .map(function (e) {
            return B(e, s);
          })
          .filter(Boolean),
      };
    }
    function g(e) {
      var t,
        n = o("WAWebHatchJsonReaders").readObject(e, "connection"),
        r = N(n),
        a = r == null ? void 0 : r.museAgentChatEntry;
      return r == null ||
        a == null ||
        o("WAWebHatchJsonReaders").readBool(n, "active") !== !0
        ? null
        : {
            chatSessionId:
              (t = r.chatSessionId) != null
                ? t
                : q(
                    o("WAWebHatchJsonReaders").readString(e, "chat_session_id"),
                  ),
            museAgentChatEntry: a,
          };
    }
    function h(e, t) {
      var n;
      t === void 0 && (t = Date.now());
      var r = o("WAWebHatchJsonReaders").readInteger(e, "count");
      if (r == null || r < 0) return null;
      var a =
        (n = x(e)) == null
          ? void 0
          : n.filter(function (e) {
              var t = o("WAWebHatchJsonReaders").readString(e, "kind");
              return (
                (t === "delivery" || t === "opened") &&
                q(o("WAWebHatchJsonReaders").readString(e, "id")) != null
              );
            });
      return a == null || r < a.length
        ? null
        : {
            count: r,
            items: a
              .filter(function (e) {
                return E(e, t);
              })
              .map(function (e) {
                return T(
                  e,
                  o("WAWebHatchJsonReaders").readString(e, "kind") === "opened"
                    ? "opened"
                    : "delivery",
                  "id",
                  "received_at_ms",
                );
              })
              .filter(Boolean),
          };
    }
    function y(e, t) {
      t === void 0 && (t = Date.now());
      var n = x(e);
      return n == null
        ? null
        : n
            .filter(function (e) {
              return E(e, t);
            })
            .map(function (e) {
              return T(e, "delivery", "delivery_id", "received_at_ms");
            })
            .filter(Boolean);
    }
    function C(e, t) {
      t === void 0 && (t = Date.now());
      var n = x(e);
      return n == null
        ? null
        : n
            .filter(function (e) {
              return (
                q(o("WAWebHatchJsonReaders").readString(e, "invitation_url")) !=
                  null && E(e, t)
              );
            })
            .map(function (e) {
              return T(e, "opened", "opened_id", "opened_at_ms");
            })
            .filter(Boolean);
    }
    function b(e) {
      var t = x(e);
      return t == null
        ? null
        : t
            .filter(function (e) {
              return (
                o("WAWebHatchJsonReaders").readString(e, "status") !==
                "unpaired"
              );
            })
            .map(function (e) {
              return q(o("WAWebHatchJsonReaders").readString(e, "muse_id"));
            })
            .filter(Boolean);
    }
    function v(e) {
      var t = x(e);
      return t == null
        ? null
        : t
            .filter(function (e) {
              return (
                o("WAWebHatchJsonReaders").readString(e, "status") ===
                  "awaiting_sas" &&
                o("WAWebHatchJsonReaders").readBool(
                  e,
                  "sas_confirmed_local",
                ) !== !0 &&
                o("WAWebHatchJsonReaders").readString(e, "trust_preset") !==
                  "space_only"
              );
            })
            .map(L)
            .filter(Boolean);
    }
    function S(e) {
      var t = x(e);
      return t == null
        ? null
        : t
            .map(function (e) {
              var t = q(o("WAWebHatchJsonReaders").readString(e, "muse_id"));
              return t == null
                ? null
                : {
                    generationId: q(
                      o("WAWebHatchJsonReaders").readString(
                        e,
                        "relationship_generation_id",
                      ),
                    ),
                    isConfirmedLocally:
                      o("WAWebHatchJsonReaders").readBool(
                        e,
                        "sas_confirmed_local",
                      ) === !0 ||
                      o("WAWebHatchJsonReaders").readString(e, "status") ===
                        "confirmed_local",
                    isVerified:
                      o("WAWebHatchJsonReaders").readString(e, "status") ===
                      "verified",
                    museId: t,
                  };
            })
            .filter(Boolean);
    }
    function R(e) {
      return q(o("WAWebHatchJsonReaders").readString(e, "ceremony_id"));
    }
    function L(e) {
      var t,
        n,
        r = q((n = o("WAWebHatchJsonReaders")).readString(e, "muse_id")),
        a = q(n.readString(e, "relationship_generation_id")),
        i = n.readInteger(e, "relationship_revision"),
        l = n.readInteger(e, "relationship_started_at_ms"),
        s = n.readInteger(e, "request_expires_at_ms");
      return r == null || a == null || i == null || l == null || s == null
        ? null
        : {
            createdAtMs: o("WAWebHatchJsonReaders").readInteger(
              e,
              "created_at_ms",
            ),
            displayName:
              (t = o("WAWebHatchPeerInvite").boundedHatchPeerName(
                o("WAWebHatchJsonReaders").readString(e, "display_name"),
              )) != null
                ? t
                : "",
            museId: r,
            personPhoto: F(r, "photo", e, "profile_photo"),
            relationship: {
              generationId: a,
              requestExpiresAtMs: s,
              revision: i,
              startedAtMs: l,
            },
          };
    }
    function E(e, t) {
      var n,
        r =
          (n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms")) !=
          null
            ? n
            : 0;
      return r <= 0 || r > t;
    }
    function k(e, t) {
      return D(e, "delivery_id", t);
    }
    function I(e, t) {
      return D(e, "opened_id", t);
    }
    function T(e, t, n, r) {
      var a,
        i,
        l,
        s = q(o("WAWebHatchJsonReaders").readString(e, n));
      return s == null
        ? null
        : {
            id: s,
            kind: t,
            museId: q(o("WAWebHatchJsonReaders").readString(e, "muse_id")),
            museName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
              o("WAWebHatchJsonReaders").readString(e, "muse_name"),
            ),
            personName:
              (a =
                (i = o("WAWebHatchPeerInvite").boundedHatchPeerName(
                  o("WAWebHatchJsonReaders").readString(e, "person_name"),
                )) != null
                  ? i
                  : o("WAWebHatchPeerInvite").boundedHatchPeerName(
                      o("WAWebHatchJsonReaders").readString(
                        o("WAWebHatchJsonReaders").readObject(e, "person"),
                        "display_name",
                      ),
                    )) != null
                ? a
                : "",
            receivedAtMs:
              (l = o("WAWebHatchJsonReaders").readInteger(e, r)) != null
                ? l
                : 0,
          };
    }
    function D(e, t, n) {
      var r = x(e);
      if (r == null) return { kind: "malformed" };
      var a = r.find(function (e) {
        return q(o("WAWebHatchJsonReaders").readString(e, t)) === n;
      });
      if (a == null) return { kind: "gone" };
      var i = q(o("WAWebHatchJsonReaders").readString(a, "invitation_url"));
      return i != null ? { kind: "ok", url: i } : { kind: "malformed" };
    }
    function x(e) {
      var t;
      return (t = o("WAWebHatchJsonReaders").readArray(e, "items")) == null
        ? void 0
        : t.filter(o("WAWebHatchJsonReaders").isObject);
    }
    function $(e) {
      return (
        o("WAWebHatchJsonReaders").readBool(
          o("WAWebHatchJsonReaders").readObject(e, "features"),
          "connect_intro",
        ) === !0
      );
    }
    function P(t) {
      if (o("WAWebHatchJsonReaders").readString(t, "state") !== "ready")
        return null;
      var n = o("WAWebHatchJsonReaders").readObject(t, "image"),
        r = o("WAWebHatchJsonReaders").readString(n, "sha256"),
        a = o("WAWebHatchJsonReaders").readInteger(n, "byte_length");
      return r != null &&
        e.test(r) &&
        o("WAWebHatchJsonReaders").readString(n, "mime_type") ===
          "image/jpeg" &&
        a != null &&
        a > 0
        ? { byteLength: a, sha256: r }
        : null;
    }
    function N(e) {
      var t,
        n,
        r,
        a = q(o("WAWebHatchJsonReaders").readString(e, "connection_id"));
      if (a == null) return null;
      var i = q(o("WAWebHatchJsonReaders").readString(e, "muse_id")),
        l = o("WAWebHatchJsonReaders").readObject(e, "contact"),
        c = M(e),
        d = q(o("WAWebHatchJsonReaders").readString(e, "provider"));
      return {
        agentName:
          (t = o("WAWebHatchPeerInvite").boundedHatchPeerName(
            o("WAWebHatchJsonReaders").readString(e, "agent_name"),
          )) != null
            ? t
            : o("WAWebHatchPeerInvite").boundedHatchPeerName(
                o("WAWebHatchJsonReaders").readString(l, "agent_name"),
              ),
        anchoredCircle: w(
          o("WAWebHatchJsonReaders").readObject(e, "anchored_circle"),
        ),
        capabilities: O(
          o("WAWebHatchJsonReaders").readObject(e, "capabilities"),
        ),
        chatSessionId: q(
          o("WAWebHatchJsonReaders").readString(e, "chat_session_id"),
        ),
        museAgentChatEntry: d === u ? A(e) : null,
        connectionId: a,
        displayName:
          (n =
            (r = o("WAWebHatchPeerInvite").boundedHatchPeerName(
              o("WAWebHatchJsonReaders").readString(e, "display_name"),
            )) != null
              ? r
              : o("WAWebHatchPeerInvite").boundedHatchPeerName(
                  o("WAWebHatchJsonReaders").readString(l, "display_name"),
                )) != null
            ? n
            : "",
        groupWid: c,
        isGroup:
          c != null ||
          o("WAWebHatchJsonReaders").readString(e, "audience") === s,
        museAvatar: F(i, "avatar", l, "muse_avatar"),
        museId: i,
        personPhoto: F(i, "photo", l, "profile_photo"),
      };
    }
    function M(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "group_id");
      return o("WAWebHatchJsonReaders").readString(e, "provider") === c &&
        t != null &&
        r("WAWebWid").isGroup(t) &&
        r("WAWebWid").isWid(t)
        ? o("WAWebWidFactory").asGroupWidOrThrow(
            o("WAWebWidFactory").createWid(t),
          )
        : void 0;
    }
    function w(e) {
      var t = q(o("WAWebHatchJsonReaders").readString(e, "circle_id")),
        n = q(o("WAWebHatchJsonReaders").readString(e, "connection_id"));
      return t != null && n != null ? { circleId: t, connectionId: n } : null;
    }
    function A(e) {
      var t = q(o("WAWebHatchJsonReaders").readString(e, "circle_id"));
      if (t == null) return null;
      var n = o("WAWebHatchJsonReaders").readObject(e, "anchor");
      return {
        circleId: t,
        groupConnectionId:
          o("WAWebHatchJsonReaders").readString(n, "kind") === d
            ? q(o("WAWebHatchJsonReaders").readString(n, "connection_id"))
            : null,
      };
    }
    function F(t, n, r, a) {
      var i,
        l =
          (i = o("WAWebHatchJsonReaders").readString(
            o("WAWebHatchJsonReaders").readObject(r, a + "_ref"),
            "sha256",
          )) != null
            ? i
            : o("WAWebHatchJsonReaders").readString(
                o("WAWebHatchJsonReaders").readObject(r, a),
                "sha256",
              );
      return t != null && l != null && e.test(l)
        ? { kind: n, museId: t, sha256: l }
        : null;
    }
    function O(e) {
      return {
        disconnectEffect: q(
          o("WAWebHatchJsonReaders").readString(e, "disconnect_effect"),
        ),
        ordinaryProviderMessaging:
          o("WAWebHatchJsonReaders").readBool(
            e,
            "ordinary_provider_messaging",
          ) === !0,
        rulesEnforced:
          o("WAWebHatchJsonReaders").readBool(e, "rules_enforced") === !0,
      };
    }
    function B(e, t) {
      var n,
        r,
        a = q(o("WAWebHatchJsonReaders").readString(e, "rule_id")),
        i = q(o("WAWebHatchJsonReaders").readString(e, "description")),
        l =
          (n =
            (r = q(o("WAWebHatchJsonReaders").readString(e, "title"))) != null
              ? r
              : q(o("WAWebHatchJsonReaders").readString(e, "summary"))) != null
            ? n
            : i;
      return a == null || l == null
        ? null
        : { description: i, isConfirmed: !t.has(a), ruleId: a, title: l };
    }
    function W(e) {
      var t,
        n,
        r = (function (e) {
          return e === "enabled"
            ? "enabled"
            : e === "management_only"
              ? "management_only"
              : "unavailable";
        })(o("WAWebHatchJsonReaders").readString(e, "availability")),
        a =
          (t = o("WAWebHatchJsonReaders").readArray(e, "allowed_operations")) !=
          null
            ? t
            : [],
        i =
          r === "enabled" &&
          o("WAWebHatchJsonReaders").readBool(e, "supported") === !0 &&
          o("WAWebHatchJsonReaders").readBool(
            o("WAWebHatchJsonReaders").readObject(e, "features"),
            "pairing",
          ) === !0;
      return {
        availability: r,
        canAccept: i && a.includes("accept_invitation"),
        canConfirm:
          i &&
          a.includes("read_safety_code") &&
          a.includes("confirm_safety_code"),
        canInvite: i && a.includes("create_invitation"),
        ownMuseId:
          (n = q(
            o("WAWebHatchJsonReaders").readString(
              o("WAWebHatchJsonReaders").readObject(e, "identity"),
              "muse_id",
            ),
          )) != null
            ? n
            : void 0,
      };
    }
    function q(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    ((l.decodeHatchPeerConnections = m),
      (l.decodeHatchPeerMuseAvatar = p),
      (l.decodeHatchPeerConnectionsCursor = _),
      (l.decodeHatchPeerConnectionDetail = f),
      (l.decodeMuseAgentChatDetail = g),
      (l.decodeHatchPeerRequestBanner = h),
      (l.decodeHatchPeerInbox = y),
      (l.decodeHatchPeerOpenedInvites = C),
      (l.decodeHatchPeerKnownMuseIds = b),
      (l.decodeHatchPeerConfirmations = v),
      (l.decodeHatchPeerContactStates = S),
      (l.decodeHatchPeerCeremonyId = R),
      (l.readHatchPeerInboxInvitationUrl = k),
      (l.readHatchPeerOpenedInvitationUrl = I),
      (l.decodeHatchPeerConnectIntroSupported = $),
      (l.decodeHatchPeerConnectIntroImage = P),
      (l.decodeHatchPeerStatus = W));
  },
  98,
);
