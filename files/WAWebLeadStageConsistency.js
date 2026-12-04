__d(
  "WAWebLeadStageConsistency",
  [
    "Promise",
    "WALogger",
    "WAWebCustomerManagerSMBUserJourneyLogger",
    "WAWebCustomerManagerVisit",
    "WAWebLeadStage",
    "WAWebLeadStageMembership",
    "WAWebSyncLeadStageToProfile",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      var t,
        n = e.filedStage,
        r = e.isOnLeadList,
        o = e.isRecentWrite,
        a = e.server,
        i = (t = a == null ? void 0 : a.leadStage) != null ? t : null,
        l = (a == null ? void 0 : a.hasUnparsableLeadStage) === !0;
      return !r && i == null && !l
        ? null
        : o
          ? "skipped_recent_write"
          : l
            ? "server_unparsable"
            : r
              ? c(n, a != null, i)
              : "server_only";
    }
    function c(e, t, n) {
      return e == null
        ? n == null
          ? "default_unwritten"
          : n === o("WAWebLeadStage").LeadStage.NEW_LEAD
            ? "match"
            : "stage_mismatch"
        : t
          ? n == null
            ? "local_only_no_stage"
            : n === e
              ? "match"
              : "stage_mismatch"
          : "local_only_no_profile";
    }
    function d(e, t) {
      var n = new Map(),
        r = new Map(),
        a = 0;
      for (var i of e) {
        var l = i.customerLid,
          s = i.isOnLeadList,
          c = i.server,
          d = o("WAWebLeadStageMembership").findFiledLeadStage(t, l),
          p = u({
            filedStage: d,
            isOnLeadList: s,
            isRecentWrite: o(
              "WAWebSyncLeadStageToProfile",
            ).isLeadStageMirrorRecent(l),
            server: c,
          });
        if (p != null) {
          ((a += 1), n.set(p, m(n, p) + 1));
          var _ = c == null ? void 0 : c.leadStage;
          if (p === "stage_mismatch" && _ != null) {
            var f,
              g =
                (d != null ? d : o("WAWebLeadStage").LeadStage.NEW_LEAD) +
                ">" +
                _;
            r.set(g, ((f = r.get(g)) != null ? f : 0) + 1);
          }
        }
      }
      return { comparedCount: a, counts: n, pairs: r };
    }
    function m(e, t) {
      var n;
      return (n = e.get(t)) != null ? n : 0;
    }
    var p = -1,
      _ = new Set();
    function f(t, a, i) {
      var l = o("WAWebCustomerManagerVisit").getCustomerManagerVisitCount();
      l !== p && ((p = l), (_ = new Set()));
      var u = a.filter(function (e) {
        var t = e.customerLid;
        return !_.has(t);
      });
      if (u.length !== 0) {
        for (var c of u) {
          var f = c.customerLid;
          _.add(f);
        }
        (s || (s = n("Promise")))
          .resolve()
          .then(function () {
            return o("WAWebLeadStageMembership").getFiledLeadStages();
          })
          .then(function (e) {
            var n = d(u, e),
              r = n.comparedCount,
              a = n.counts,
              l = n.pairs;
            r !== 0 &&
              o(
                "WAWebCustomerManagerSMBUserJourneyLogger",
              ).CustomerManagerUserJourneyLogger.leadStageConsistency(t, {
                compared_count: r,
                default_unwritten_count: m(a, "default_unwritten"),
                lead_list_total: i,
                local_only_no_profile_count: m(a, "local_only_no_profile"),
                local_only_no_stage_count: m(a, "local_only_no_stage"),
                match_count: m(a, "match"),
                mismatch_pairs: Array.from(l, function (e) {
                  var t = e[0],
                    n = e[1];
                  return t + ":" + n;
                })
                  .sort()
                  .join(","),
                server_only_count: m(a, "server_only"),
                server_unparsable_count: m(a, "server_unparsable"),
                skipped_recent_write_count: m(a, "skipped_recent_write"),
                stage_mismatch_count: m(a, "stage_mismatch"),
              });
          })
          .catch(function (t) {
            if (p === l)
              for (var n of u) {
                var a = n.customerLid;
                _.delete(a);
              }
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[customer_manager] lead stage consistency read failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("customer-manager-lead-stage-consistency-read-failed");
          });
      }
    }
    ((l.classifyLeadStage = u), (l.reportLeadStageConsistency = f));
  },
  98,
);
