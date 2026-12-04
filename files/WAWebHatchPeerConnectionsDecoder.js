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
      var t = k(e);
      return t == null
        ? null
        : t
            .filter(function (e) {
              return (
                o("WAWebHatchJsonReaders").readBool(e, "active") === !0 &&
                o("WAWebHatchJsonReaders").readBool(e, "space_only") !== !0
              );
            })
            .map(D)
            .filter(Boolean);
    }
    function p(t, n) {
      var r = o("WAWebHatchJsonReaders").readString(n, "sha256");
      return r != null && e.test(r)
        ? { kind: "avatar", museId: t, sha256: r }
        : null;
    }
    function _(e) {
      return F(o("WAWebHatchJsonReaders").readString(e, "next"));
    }
    function f(e) {
      var t,
        n,
        r,
        a = D(o("WAWebHatchJsonReaders").readObject(e, "connection")),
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
              : F(o("WAWebHatchJsonReaders").readString(e, "chat_session_id")),
        }),
        revision: i,
        rules: l
          .filter(o("WAWebHatchJsonReaders").isObject)
          .map(function (e) {
            return w(e, s);
          })
          .filter(Boolean),
      };
    }
    function g(e) {
      var t,
        n = o("WAWebHatchJsonReaders").readObject(e, "connection"),
        r = D(n),
        a = r == null ? void 0 : r.museAgentChatEntry;
      return r == null ||
        a == null ||
        o("WAWebHatchJsonReaders").readBool(n, "active") !== !0
        ? null
        : {
            chatSessionId:
              (t = r.chatSessionId) != null
                ? t
                : F(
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
        (n = k(e)) == null
          ? void 0
          : n.filter(function (e) {
              var t = o("WAWebHatchJsonReaders").readString(e, "kind");
              return (
                (t === "delivery" || t === "opened") &&
                F(o("WAWebHatchJsonReaders").readString(e, "id")) != null
              );
            });
      return a == null || r < a.length
        ? null
        : {
            count: r,
            items: a
              .filter(function (e) {
                return v(e, t);
              })
              .map(function (e) {
                return L(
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
      var n = k(e);
      return n == null
        ? null
        : n
            .filter(function (e) {
              return v(e, t);
            })
            .map(function (e) {
              return L(e, "delivery", "delivery_id", "received_at_ms");
            })
            .filter(Boolean);
    }
    function C(e, t) {
      t === void 0 && (t = Date.now());
      var n = k(e);
      return n == null
        ? null
        : n
            .filter(function (e) {
              return (
                F(o("WAWebHatchJsonReaders").readString(e, "invitation_url")) !=
                  null && v(e, t)
              );
            })
            .map(function (e) {
              return L(e, "opened", "opened_id", "opened_at_ms");
            })
            .filter(Boolean);
    }
    function b(e) {
      var t = k(e);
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
              return F(o("WAWebHatchJsonReaders").readString(e, "muse_id"));
            })
            .filter(Boolean);
    }
    function v(e, t) {
      var n,
        r =
          (n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms")) !=
          null
            ? n
            : 0;
      return r <= 0 || r > t;
    }
    function S(e, t) {
      return E(e, "delivery_id", t);
    }
    function R(e, t) {
      return E(e, "opened_id", t);
    }
    function L(e, t, n, r) {
      var a,
        i,
        l,
        s = F(o("WAWebHatchJsonReaders").readString(e, n));
      return s == null
        ? null
        : {
            id: s,
            kind: t,
            museId: F(o("WAWebHatchJsonReaders").readString(e, "muse_id")),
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
    function E(e, t, n) {
      var r = k(e);
      if (r == null) return { kind: "malformed" };
      var a = r.find(function (e) {
        return F(o("WAWebHatchJsonReaders").readString(e, t)) === n;
      });
      if (a == null) return { kind: "gone" };
      var i = F(o("WAWebHatchJsonReaders").readString(a, "invitation_url"));
      return i != null ? { kind: "ok", url: i } : { kind: "malformed" };
    }
    function k(e) {
      var t;
      return (t = o("WAWebHatchJsonReaders").readArray(e, "items")) == null
        ? void 0
        : t.filter(o("WAWebHatchJsonReaders").isObject);
    }
    function I(e) {
      return (
        o("WAWebHatchJsonReaders").readBool(
          o("WAWebHatchJsonReaders").readObject(e, "features"),
          "connect_intro",
        ) === !0
      );
    }
    function T(t) {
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
    function D(e) {
      var t,
        n,
        r,
        a = F(o("WAWebHatchJsonReaders").readString(e, "connection_id"));
      if (a == null) return null;
      var i = F(o("WAWebHatchJsonReaders").readString(e, "muse_id")),
        l = o("WAWebHatchJsonReaders").readObject(e, "contact"),
        c = x(e),
        d = F(o("WAWebHatchJsonReaders").readString(e, "provider"));
      return {
        agentName:
          (t = o("WAWebHatchPeerInvite").boundedHatchPeerName(
            o("WAWebHatchJsonReaders").readString(e, "agent_name"),
          )) != null
            ? t
            : o("WAWebHatchPeerInvite").boundedHatchPeerName(
                o("WAWebHatchJsonReaders").readString(l, "agent_name"),
              ),
        anchoredCircle: $(
          o("WAWebHatchJsonReaders").readObject(e, "anchored_circle"),
        ),
        capabilities: M(
          o("WAWebHatchJsonReaders").readObject(e, "capabilities"),
        ),
        chatSessionId: F(
          o("WAWebHatchJsonReaders").readString(e, "chat_session_id"),
        ),
        museAgentChatEntry: d === u ? P(e) : null,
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
        museAvatar: N(i, "avatar", l, "muse_avatar"),
        museId: i,
        personPhoto: N(i, "photo", l, "profile_photo"),
      };
    }
    function x(e) {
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
    function $(e) {
      var t = F(o("WAWebHatchJsonReaders").readString(e, "circle_id")),
        n = F(o("WAWebHatchJsonReaders").readString(e, "connection_id"));
      return t != null && n != null ? { circleId: t, connectionId: n } : null;
    }
    function P(e) {
      var t = F(o("WAWebHatchJsonReaders").readString(e, "circle_id"));
      if (t == null) return null;
      var n = o("WAWebHatchJsonReaders").readObject(e, "anchor");
      return {
        circleId: t,
        groupConnectionId:
          o("WAWebHatchJsonReaders").readString(n, "kind") === d
            ? F(o("WAWebHatchJsonReaders").readString(n, "connection_id"))
            : null,
      };
    }
    function N(t, n, r, a) {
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
    function M(e) {
      return {
        disconnectEffect: F(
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
    function w(e, t) {
      var n,
        r,
        a = F(o("WAWebHatchJsonReaders").readString(e, "rule_id")),
        i = F(o("WAWebHatchJsonReaders").readString(e, "description")),
        l =
          (n =
            (r = F(o("WAWebHatchJsonReaders").readString(e, "title"))) != null
              ? r
              : F(o("WAWebHatchJsonReaders").readString(e, "summary"))) != null
            ? n
            : i;
      return a == null || l == null
        ? null
        : { description: i, isConfirmed: !t.has(a), ruleId: a, title: l };
    }
    function A(e) {
      var t,
        n = (function (e) {
          return e === "enabled"
            ? "enabled"
            : e === "management_only"
              ? "management_only"
              : "unavailable";
        })(o("WAWebHatchJsonReaders").readString(e, "availability")),
        r =
          (t = o("WAWebHatchJsonReaders").readArray(e, "allowed_operations")) !=
          null
            ? t
            : [],
        a =
          n === "enabled" &&
          o("WAWebHatchJsonReaders").readBool(e, "supported") === !0 &&
          o("WAWebHatchJsonReaders").readBool(
            o("WAWebHatchJsonReaders").readObject(e, "features"),
            "pairing",
          ) === !0;
      return {
        availability: n,
        canAccept: a && r.includes("accept_invitation"),
        canInvite: a && r.includes("create_invitation"),
      };
    }
    function F(e) {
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
      (l.readHatchPeerInboxInvitationUrl = S),
      (l.readHatchPeerOpenedInvitationUrl = R),
      (l.decodeHatchPeerConnectIntroSupported = I),
      (l.decodeHatchPeerConnectIntroImage = T),
      (l.decodeHatchPeerStatus = A));
  },
  98,
);
