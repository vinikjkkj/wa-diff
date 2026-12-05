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
      var t,
        n,
        r = (function (e) {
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
        a = o("WAWebHatchJsonReaders").trimToNull(
          (t = o("WAWebHatchJsonReaders").readString(e, "muse_id")) != null
            ? t
            : "",
        );
      if (r == null || a == null) return null;
      var i = r === "host_changed";
      return {
        agentName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "agent_name"),
        ),
        change: r,
        museId: a,
        ownerName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "owner_name"),
        ),
        previousAgentName: i
          ? o("WAWebHatchPeerInvite").boundedHatchPeerName(
              o("WAWebHatchJsonReaders").readString(e, "previous_agent_name"),
            )
          : null,
        previousMuseId: i
          ? o("WAWebHatchJsonReaders").trimToNull(
              (n = o("WAWebHatchJsonReaders").readString(
                e,
                "previous_muse_id",
              )) != null
                ? n
                : "",
            )
          : null,
      };
    }
    function u(e) {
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
              .map(c)
              .filter(Boolean),
          };
    }
    function c(e) {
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
    ((l.decodeMuseAgentChats = e), (l.decodeMuseAgentChatMembershipChange = s));
  },
  98,
);
