__d(
  "WAWebMuseAgentChatDecoder",
  [
    "WAWebHatchJsonReaders",
    "WAWebHatchPeerConnectionsDecoder",
    "WAWebHatchPeerInvite",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = Array.isArray(e)
        ? e
        : o("WAWebHatchJsonReaders").readArray(e, "circles");
      return t == null ? null : t.map(u).filter(Boolean);
    }
    function s(e) {
      var t = (function (e) {
          return e === "joined"
            ? "joined"
            : e === "left"
              ? "left"
              : e === "hosting"
                ? "hosting"
                : e === "host_changed"
                  ? "host_changed"
                  : null;
        })(o("WAWebHatchJsonReaders").readString(e, "change")),
        n = d(o("WAWebHatchJsonReaders").readString(e, "muse_id"));
      if (t == null || n == null) return null;
      var r = t === "host_changed";
      return {
        agentName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "agent_name"),
        ),
        change: t,
        museId: n,
        ownerName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "owner_name"),
        ),
        previousAgentName: r
          ? o("WAWebHatchPeerInvite").boundedHatchPeerName(
              o("WAWebHatchJsonReaders").readString(e, "previous_agent_name"),
            )
          : null,
        previousMuseId: r
          ? d(o("WAWebHatchJsonReaders").readString(e, "previous_muse_id"))
          : null,
      };
    }
    function u(e) {
      var t,
        n = d(o("WAWebHatchJsonReaders").readString(e, "circle_id"));
      return n == null
        ? null
        : {
            circleId: n,
            members: ((t = o("WAWebHatchJsonReaders").readArray(
              e,
              "members",
            )) != null
              ? t
              : []
            )
              .map(c)
              .filter(Boolean),
          };
    }
    function c(e) {
      var t,
        n =
          (t = d(o("WAWebHatchJsonReaders").readString(e, "muse_id"))) != null
            ? t
            : d(o("WAWebHatchJsonReaders").readString(e, "muse"));
      if (n == null) return null;
      var r = o("WAWebHatchJsonReaders").readNumber(e, "joined_at_ms");
      return {
        agentName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "agent_name"),
        ),
        avatar: o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerMuseAvatar(
          n,
          o("WAWebHatchJsonReaders").readObject(e, "avatar"),
        ),
        joinedAtMs: r != null && Number.isFinite(r) ? Math.round(r) : 0,
        legacyDisplayName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "display"),
        ),
        museId: n,
        ownerName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "owner_name"),
        ),
      };
    }
    function d(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    ((l.decodeMuseAgentChats = e), (l.decodeMuseAgentChatMembershipChange = s));
  },
  98,
);
