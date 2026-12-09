__d(
  "MWCMDirectInvitesLogger",
  ["C4GFalcoLoggerDeferred", "I64"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var n = t.fbGroupId,
        r = t.threadId,
        a = t.source,
        i = a === void 0 ? "send_invite_button" : a,
        l = t.event,
        s = l === void 0 ? "send_direct_invite" : l,
        u = t.clientExtras,
        c = t.surface,
        d = c === void 0 ? "direct_invite_sheet" : c,
        m = t.action,
        p = m === void 0 ? "tap" : m,
        _ = t.communityId,
        f = t.parentSurface,
        g = f === void 0 ? "thread_settings" : f,
        h = t.entryPoint;
      o("C4GFalcoLoggerDeferred").logC4GEngagementFalcoEvent({
        action: p,
        client_extras: u,
        community_id: _ != null ? (e || (e = o("I64"))).to_string(_) : null,
        entry_point: h,
        event: s,
        group_id: (e || (e = o("I64"))).to_string(n),
        parent_surface: g,
        source: i,
        surface: d,
        thread_id: r != null ? (e || (e = o("I64"))).to_string(r) : null,
      });
    }
    l.logDirectInviteEvent = s;
  },
  98,
);
