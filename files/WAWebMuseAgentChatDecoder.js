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
      return t == null ? null : t.map(d).filter(Boolean);
    }
    function s(e) {
      var t,
        n = (function (e) {
          return e === "joined" ? "joined" : e === "left" ? "left" : null;
        })(o("WAWebHatchJsonReaders").readString(e, "change")),
        r = o("WAWebHatchJsonReaders").trimToNull(
          (t = o("WAWebHatchJsonReaders").readString(e, "muse_id")) != null
            ? t
            : "",
        );
      return n == null || r == null
        ? null
        : {
            agentName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
              o("WAWebHatchJsonReaders").readString(e, "agent_name"),
            ),
            change: n,
            museId: r,
            ownerName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
              o("WAWebHatchJsonReaders").readString(e, "owner_name"),
            ),
          };
    }
    function u(e) {
      var t;
      return (
        c.has(o("WAWebHatchJsonReaders").readString(e, "change")) &&
        o("WAWebHatchJsonReaders").trimToNull(
          (t = o("WAWebHatchJsonReaders").readString(e, "muse_id")) != null
            ? t
            : "",
        ) != null
      );
    }
    var c = new Set(["hosting", "host_changed"]);
    function d(e) {
      var t,
        n,
        r = o("WAWebHatchJsonReaders").trimToNull(
          (t = o("WAWebHatchJsonReaders").readString(e, "circle_id")) != null
            ? t
            : "",
        );
      return r == null
        ? null
        : {
            circleId: r,
            members: ((n = o("WAWebHatchJsonReaders").readArray(
              e,
              "members",
            )) != null
              ? n
              : []
            )
              .map(m)
              .filter(Boolean),
          };
    }
    function m(e) {
      var t,
        n,
        r,
        a =
          (t = o("WAWebHatchJsonReaders").trimToNull(
            (n = o("WAWebHatchJsonReaders").readString(e, "muse_id")) != null
              ? n
              : "",
          )) != null
            ? t
            : o("WAWebHatchJsonReaders").trimToNull(
                (r = o("WAWebHatchJsonReaders").readString(e, "muse")) != null
                  ? r
                  : "",
              );
      if (a == null) return null;
      var i = o("WAWebHatchJsonReaders").readNumber(e, "joined_at_ms");
      return {
        agentName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "agent_name"),
        ),
        avatar: o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerMuseAvatar(
          a,
          o("WAWebHatchJsonReaders").readObject(e, "avatar"),
        ),
        joinedAtMs: i != null && Number.isFinite(i) ? Math.round(i) : 0,
        legacyDisplayName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "display"),
        ),
        museId: a,
        ownerName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "owner_name"),
        ),
      };
    }
    ((l.decodeMuseAgentChats = e),
      (l.decodeMuseAgentChatMembershipChange = s),
      (l.isMuseAgentChatHostChange = u));
  },
  98,
);
