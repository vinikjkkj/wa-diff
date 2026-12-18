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
      var t = P(e);
      return t == null
        ? null
        : t
            .filter(function (e) {
              return (
                o("WAWebHatchJsonReaders").readBool(e, "active") === !0 &&
                o("WAWebHatchJsonReaders").readBool(e, "space_only") !== !0
              );
            })
            .map(w)
            .filter(Boolean);
    }
    function p(t, n) {
      var r = o("WAWebHatchJsonReaders").readString(n, "sha256");
      return r != null && e.test(r)
        ? { kind: "avatar", museId: t, sha256: r }
        : null;
    }
    function _(e) {
      return j(o("WAWebHatchJsonReaders").readString(e, "next"));
    }
    function f(e) {
      var t,
        n,
        r,
        a = w(o("WAWebHatchJsonReaders").readObject(e, "connection")),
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
              : j(o("WAWebHatchJsonReaders").readString(e, "chat_session_id")),
        }),
        revision: i,
        rules: l
          .filter(o("WAWebHatchJsonReaders").isObject)
          .map(function (e) {
            return G(e, s);
          })
          .filter(Boolean),
      };
    }
    function g(e) {
      var t,
        n = o("WAWebHatchJsonReaders").readObject(e, "connection"),
        r = w(n),
        a = r == null ? void 0 : r.museAgentChatEntry;
      return r == null ||
        a == null ||
        o("WAWebHatchJsonReaders").readBool(n, "active") !== !0
        ? null
        : {
            chatSessionId:
              (t = r.chatSessionId) != null
                ? t
                : j(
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
        (n = P(e)) == null
          ? void 0
          : n.filter(function (e) {
              var t = o("WAWebHatchJsonReaders").readString(e, "kind");
              return (
                (t === "delivery" || t === "opened") &&
                j(o("WAWebHatchJsonReaders").readString(e, "id")) != null
              );
            });
      return a == null || r < a.length
        ? null
        : {
            count: r,
            items: a
              .filter(function (e) {
                return I(e, t);
              })
              .map(function (e) {
                return x(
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
      var n = P(e);
      return n == null
        ? null
        : n
            .filter(function (e) {
              return I(e, t);
            })
            .map(function (e) {
              return x(e, "delivery", "delivery_id", "received_at_ms");
            })
            .filter(Boolean);
    }
    function C(e, t) {
      t === void 0 && (t = Date.now());
      var n = P(e);
      return n == null
        ? null
        : n
            .filter(function (e) {
              return (
                j(o("WAWebHatchJsonReaders").readString(e, "invitation_url")) !=
                  null && I(e, t)
              );
            })
            .map(function (e) {
              return x(e, "opened", "opened_id", "opened_at_ms");
            })
            .filter(Boolean);
    }
    function b(e) {
      var t = o("WAWebHatchJsonReaders").readArray(e, "items");
      return t != null
        ? o("WAWebHatchJsonReaders").decodeOrNull(function () {
            return (B(e, "next"), t.map(O));
          })
        : null;
    }
    function v(e, t, n) {
      n === void 0 && (n = Date.now());
      var r = P(e);
      return r == null
        ? null
        : new Set(
            r
              .filter(function (e) {
                return (
                  F(o("WAWebHatchJsonReaders").readObject(e, "owner")) === t &&
                  j(
                    o("WAWebHatchJsonReaders").readString(e, "invitation_url"),
                  ) != null &&
                  I(e, n)
                );
              })
              .map(function (e) {
                return j(o("WAWebHatchJsonReaders").readString(e, "opened_id"));
              })
              .filter(Boolean),
          );
    }
    function S(e) {
      var t = P(e);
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
              return j(o("WAWebHatchJsonReaders").readString(e, "muse_id"));
            })
            .filter(Boolean);
    }
    function R(e) {
      var t = P(e);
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
            .map(k)
            .filter(Boolean);
    }
    function L(e) {
      var t = P(e);
      return t == null
        ? null
        : t
            .map(function (e) {
              var t = j(o("WAWebHatchJsonReaders").readString(e, "muse_id"));
              return t == null
                ? null
                : {
                    generationId: j(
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
    function E(e) {
      return j(o("WAWebHatchJsonReaders").readString(e, "ceremony_id"));
    }
    function k(e) {
      var t,
        n,
        r = j((n = o("WAWebHatchJsonReaders")).readString(e, "muse_id")),
        a = j(n.readString(e, "relationship_generation_id")),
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
            personPhoto: V(r, "photo", e, "profile_photo"),
            relationship: {
              generationId: a,
              requestExpiresAtMs: s,
              revision: i,
              startedAtMs: l,
            },
          };
    }
    function I(e, t) {
      var n,
        r =
          (n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms")) !=
          null
            ? n
            : 0;
      return r <= 0 || r > t;
    }
    function T(e, t) {
      return $(e, "delivery_id", t);
    }
    function D(e, t) {
      return $(e, "opened_id", t);
    }
    function x(e, t, n, r) {
      var a,
        i,
        l,
        s = j(o("WAWebHatchJsonReaders").readString(e, n));
      return s == null
        ? null
        : {
            id: s,
            kind: t,
            museId: j(o("WAWebHatchJsonReaders").readString(e, "muse_id")),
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
    function $(e, t, n) {
      var r = P(e);
      if (r == null) return { kind: "malformed" };
      var a = r.find(function (e) {
        return j(o("WAWebHatchJsonReaders").readString(e, t)) === n;
      });
      if (a == null) return { kind: "gone" };
      var i = j(o("WAWebHatchJsonReaders").readString(a, "invitation_url"));
      return i != null ? { kind: "ok", url: i } : { kind: "malformed" };
    }
    function P(e) {
      var t;
      return (t = o("WAWebHatchJsonReaders").readArray(e, "items")) == null
        ? void 0
        : t.filter(o("WAWebHatchJsonReaders").isObject);
    }
    function N(e) {
      return (
        o("WAWebHatchJsonReaders").readBool(
          o("WAWebHatchJsonReaders").readObject(e, "features"),
          "connect_intro",
        ) === !0
      );
    }
    function M(t) {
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
    function w(e) {
      var t,
        n,
        r,
        a = j(o("WAWebHatchJsonReaders").readString(e, "connection_id"));
      if (a == null) return null;
      var i = j(o("WAWebHatchJsonReaders").readString(e, "muse_id")),
        l = o("WAWebHatchJsonReaders").readObject(e, "contact"),
        c = A(e),
        d = j(o("WAWebHatchJsonReaders").readString(e, "provider"));
      return {
        agentName:
          (t = o("WAWebHatchPeerInvite").boundedHatchPeerName(
            o("WAWebHatchJsonReaders").readString(e, "agent_name"),
          )) != null
            ? t
            : o("WAWebHatchPeerInvite").boundedHatchPeerName(
                o("WAWebHatchJsonReaders").readString(l, "agent_name"),
              ),
        anchoredCircle: q(
          o("WAWebHatchJsonReaders").readObject(e, "anchored_circle"),
        ),
        capabilities: H(
          o("WAWebHatchJsonReaders").readObject(e, "capabilities"),
        ),
        chatSessionId: j(
          o("WAWebHatchJsonReaders").readString(e, "chat_session_id"),
        ),
        museAgentChatEntry: d === u ? U(e) : null,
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
        museAvatar: V(i, "avatar", l, "muse_avatar"),
        museId: i,
        personPhoto: V(i, "photo", l, "profile_photo"),
      };
    }
    function A(e) {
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
    function F(e) {
      var t, n;
      return o("WAWebHatchJsonReaders").readString(e, "kind") === d &&
        o("WAWebHatchJsonReaders").readString(e, "provider") === c &&
        (t =
          (n = j(o("WAWebHatchJsonReaders").readString(e, "id"))) == null
            ? void 0
            : n.toLowerCase()) != null
        ? t
        : null;
    }
    function O(e) {
      if (!o("WAWebHatchJsonReaders").isObject(e))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return (
        o("WAWebHatchJsonReaders").requireText(e, "connection_id"),
        o("WAWebHatchJsonReaders").optString(e, "display_name"),
        o("WAWebHatchJsonReaders").optString(e, "agent_name"),
        {
          chatSessionId: B(e, "chat_session_id"),
          isActive: o("WAWebHatchJsonReaders").optBool(e, "active") === !0,
          museId: B(e, "muse_id"),
          ownerGroupId: W(o("WAWebHatchJsonReaders").optObject(e, "owner")),
          status: B(e, "status"),
        }
      );
    }
    function B(e, t) {
      var n = o("WAWebHatchJsonReaders").optString(e, t);
      if (n != null && o("WAWebHatchJsonReaders").isBlankText(n))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return j(n);
    }
    function W(e) {
      var t = j(o("WAWebHatchJsonReaders").optString(e, "kind")),
        n = j(o("WAWebHatchJsonReaders").optString(e, "provider"));
      if (t !== d || n !== c) return null;
      var r = j(o("WAWebHatchJsonReaders").optString(e, "id"));
      if (r == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return r.toLowerCase();
    }
    function q(e) {
      var t = j(o("WAWebHatchJsonReaders").readString(e, "circle_id")),
        n = j(o("WAWebHatchJsonReaders").readString(e, "connection_id"));
      return t != null && n != null ? { circleId: t, connectionId: n } : null;
    }
    function U(e) {
      var t = j(o("WAWebHatchJsonReaders").readString(e, "circle_id"));
      if (t == null) return null;
      var n = o("WAWebHatchJsonReaders").readObject(e, "anchor");
      return {
        circleId: t,
        groupConnectionId:
          o("WAWebHatchJsonReaders").readString(n, "kind") === d
            ? j(o("WAWebHatchJsonReaders").readString(n, "connection_id"))
            : null,
      };
    }
    function V(t, n, r, a) {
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
    function H(e) {
      return {
        disconnectEffect: j(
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
    function G(e, t) {
      var n,
        r,
        a = j(o("WAWebHatchJsonReaders").readString(e, "rule_id")),
        i = j(o("WAWebHatchJsonReaders").readString(e, "description")),
        l =
          (n =
            (r = j(o("WAWebHatchJsonReaders").readString(e, "title"))) != null
              ? r
              : j(o("WAWebHatchJsonReaders").readString(e, "summary"))) != null
            ? n
            : i;
      return a == null || l == null
        ? null
        : { description: i, isConfirmed: !t.has(a), ruleId: a, title: l };
    }
    function z(e) {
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
          (n = j(
            o("WAWebHatchJsonReaders").readString(
              o("WAWebHatchJsonReaders").readObject(e, "identity"),
              "muse_id",
            ),
          )) != null
            ? n
            : void 0,
      };
    }
    function j(e) {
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
      (l.decodeGroupMuseDirectory = b),
      (l.decodeGroupMuseOpenedInviteIds = v),
      (l.decodeHatchPeerKnownMuseIds = S),
      (l.decodeHatchPeerConfirmations = R),
      (l.decodeHatchPeerContactStates = L),
      (l.decodeHatchPeerCeremonyId = E),
      (l.readHatchPeerInboxInvitationUrl = T),
      (l.readHatchPeerOpenedInvitationUrl = D),
      (l.decodeHatchPeerConnectIntroSupported = N),
      (l.decodeHatchPeerConnectIntroImage = M),
      (l.decodeHatchPeerStatus = z));
  },
  98,
);
