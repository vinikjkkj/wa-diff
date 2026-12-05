__d(
  "NFXContextFactory",
  ["FBLogger", "uuidv4"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t, n, o, a, i, l;
      return JSON.stringify({
        reportable_ent_token: (t = e.reportable_ent_token) != null ? t : void 0,
        story_location: e.story_location,
        entry_point: e.entry_point,
        type: e.type,
        session_id: r("uuidv4")(),
        initial_action_name: (n = e.initial_action_name) != null ? n : void 0,
        reportable_id: (o = e.reportable_id) != null ? o : void 0,
        page_id: (a = e.page_id) != null ? a : void 0,
        responsible_id: (i = e.responsible_id) != null ? i : void 0,
        ad_library_discovery_lineage:
          (l = e.ad_library_discovery_lineage) != null ? l : void 0,
      });
    }
    function s(t) {
      var n = t.reportable_ent_token,
        r = t.story_location,
        o = t.entry_point,
        a = o === void 0 ? "unknown" : o,
        i = t.responsible_id;
      return e({
        type: 1,
        story_location: r,
        entry_point: a,
        reportable_ent_token: n,
        responsible_id: i,
      });
    }
    function u(t) {
      var n = t.page_id,
        r = t.reportable_id,
        o = t.storyLocation;
      return e({
        type: 6,
        story_location: o,
        entry_point: "unknown",
        initial_action_name: "POLITICAL_ARCHIVE_REPORT_AD",
        reportable_id: r,
        page_id: n,
      });
    }
    function c(t) {
      var n = t.reportable_ent_token,
        r = t.story_location,
        o = t.entry_point,
        a = o === void 0 ? "unknown" : o,
        i = t.initial_action_name,
        l = t.page_id;
      return e({
        type: 11,
        story_location: r,
        entry_point: a,
        reportable_ent_token: n,
        initial_action_name: i,
        page_id: l,
      });
    }
    function d(t) {
      var n,
        o,
        a = t.reportable_ent_token,
        i = t.story_location,
        l = t.entry_point,
        s = l === void 0 ? "unknown" : l,
        u = t.initial_action_name,
        c = t.ad_library_discovery_lineage;
      return (
        a === null &&
          r("FBLogger")("frx").warn(
            "null or undefined reportable_ent_token in forEntReportable, location=%s entry_point=%s",
            i,
            s,
          ),
        e({
          type: 2,
          story_location: i,
          entry_point: s,
          reportable_ent_token: a,
          initial_action_name: u,
          ad_library_discovery_lineage:
            i === "ad_library_v2_political_ads" &&
            s === "report_ad_button" &&
            c != null &&
            a != null &&
            /^[1-9][0-9]*$/.test(a) &&
            ((n = c.hops[c.hops.length - 1]) == null ? void 0 : n.kind) ===
              "report_click" &&
            ((o = c.hops[c.hops.length - 1]) == null
              ? void 0
              : o.ad_archive_id) === a
              ? c
              : void 0,
        })
      );
    }
    ((l.withEntMessageThread = s),
      (l.withPoliticalArchiveAds = u),
      (l.withEntReportableOnPage = c),
      (l.withEntReportable = d));
  },
  98,
);
