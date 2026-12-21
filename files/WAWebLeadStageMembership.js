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
    async function e(e, t, n) {
      var r = t != null ? t : await s(n),
        a = new Map(),
        i = new Map();
      for (var l of e) {
        var d,
          m,
          p = c(l),
          _ =
            (d = (m = a.get(l)) != null ? m : p != null ? a.get(p) : null) !=
            null
              ? d
              : l;
        (a.set(l, _), p != null && a.set(p, _));
        var f = u(r, l),
          g = i.get(_);
        (g == null || (g.stage == null && f != null)) &&
          i.set(_, { jid: l, stage: f });
      }
      var h = new Map(
        o("WAWebLeadStage").ALL_LEAD_STAGES.map(function (e) {
          return [e, []];
        }),
      );
      for (var y of i.values()) {
        var C,
          b = y.jid,
          v = y.stage;
        (C = h.get(o("WAWebLeadStage").getLeadStageForGrouping(v))) == null ||
          C.push(b);
      }
      return h;
    }
    async function s(e) {
      var t = new Map();
      for (var n of await o(
        "WAWebDBLabelSublistDatabaseApi",
      ).getAllLabelSublist(e))
        if (
          n.predefinedId === o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID
        ) {
          var r = o("WAWebLeadStage").getLeadStageFromNumber(n.subListId);
          r != null && t.set(n.chatJid, r);
        }
      return t;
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
