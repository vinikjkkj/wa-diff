__d(
  "WAWebPowerAdminHubInvites",
  [],
  function (t, n, r, o, a, i) {
    var e = { status: "disabled" },
      l = { status: "unconfirmed" };
    function s(t, n) {
      var r, o, a, i, s, c;
      if (t.status === "disabled" && n.status === "disabled") return e;
      var d = t.status === "confirmed" ? t : null,
        m = n.status === "confirmed" ? n : null;
      if (d == null && m == null) return l;
      var p = [].concat(
        (r = d == null ? void 0 : d.invites) != null ? r : [],
        (o = m == null ? void 0 : m.invites) != null ? o : [],
      );
      return {
        complete:
          ((a = d == null ? void 0 : d.complete) != null ? a : !0) &&
          ((i = m == null ? void 0 : m.complete) != null ? i : !0),
        invites: p.sort(u),
        nowMs: Math.max(
          (s = d == null ? void 0 : d.nowMs) != null ? s : 0,
          (c = m == null ? void 0 : m.nowMs) != null ? c : 0,
        ),
        pending:
          t.status === "unconfirmed" ||
          n.status === "unconfirmed" ||
          (d == null ? void 0 : d.pending) === !0,
        status: "confirmed",
      };
    }
    function u(e, t) {
      return e.expireTs === t.expireTs
        ? e.key.localeCompare(t.key)
        : e.expireTs - t.expireTs;
    }
    i.mergeHubInvites = s;
  },
  66,
);
