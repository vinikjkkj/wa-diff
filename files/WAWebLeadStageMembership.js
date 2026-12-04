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
    async function e(e) {
      var t = await s(),
        n = new Map(),
        r = new Map();
      for (var a of e) {
        var i,
          l,
          d = c(a),
          m =
            (i = (l = n.get(a)) != null ? l : d != null ? n.get(d) : null) !=
            null
              ? i
              : a;
        (n.set(a, m), d != null && n.set(d, m));
        var p = u(t, a),
          _ = r.get(m);
        (_ == null || (_.stage == null && p != null)) &&
          r.set(m, { jid: a, stage: p });
      }
      var f = new Map(
        o("WAWebLeadStage").ALL_LEAD_STAGES.map(function (e) {
          return [e, []];
        }),
      );
      for (var g of r.values()) {
        var h,
          y = g.jid,
          C = g.stage;
        (h = f.get(o("WAWebLeadStage").getLeadStageForGrouping(C))) == null ||
          h.push(y);
      }
      return f;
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
