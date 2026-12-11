__d(
  "WAWebLeadStageMembership",
  [
    "WAWebApiContact",
    "WAWebDBLabelSublistDatabaseApi",
    "WAWebLeadListConstants",
    "WAWebLeadStage",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = t != null ? t : await s(),
        r = new Map(),
        a = new Map();
      for (var i of e) {
        var l,
          d,
          m = c(i),
          p =
            (l = (d = r.get(i)) != null ? d : m != null ? r.get(m) : null) !=
            null
              ? l
              : i;
        (r.set(i, p), m != null && r.set(m, p));
        var _ = u(n, i),
          f = a.get(p);
        (f == null || (f.stage == null && _ != null)) &&
          a.set(p, { jid: i, stage: _ });
      }
      var g = new Map(
        o("WAWebLeadStage").ALL_LEAD_STAGES.map(function (e) {
          return [e, []];
        }),
      );
      for (var h of a.values()) {
        var y,
          C = h.jid,
          b = h.stage;
        (y = g.get(o("WAWebLeadStage").getLeadStageForGrouping(b))) == null ||
          y.push(C);
      }
      return g;
    }
    async function s() {
      var e = new Map();
      for (var t of await o(
        "WAWebDBLabelSublistDatabaseApi",
      ).getAllLabelSublist())
        if (
          t.predefinedId === o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID
        ) {
          var n = o("WAWebLeadStage").getLeadStageFromNumber(t.subListId);
          n != null && e.set(t.chatJid, n);
        }
      return e;
    }
    function u(e, t) {
      var n,
        r,
        o = c(t);
      return (n = (r = e.get(t)) != null ? r : o != null ? e.get(o) : null) !=
        null
        ? n
        : null;
    }
    function c(e) {
      var t;
      if (!r("WAWebWid").isWid(e)) return null;
      var n = o("WAWebWidFactory").createWid(e);
      return n.isUser()
        ? (t = o("WAWebApiContact").getAlternateUserWid(
            o("WAWebWidFactory").asUserWidOrThrow(n),
          )) == null
          ? void 0
          : t.toString()
        : null;
    }
    ((l.getLeadStageMembership = e),
      (l.getFiledLeadStages = s),
      (l.findFiledLeadStage = u),
      (l.alternateSpelling = c));
  },
  98,
);
