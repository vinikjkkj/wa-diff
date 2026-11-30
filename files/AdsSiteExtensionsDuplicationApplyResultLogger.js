__d(
  "AdsSiteExtensionsDuplicationApplyResultLogger",
  ["AdsInterfacesLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        e != null &&
        e.siteLinkIDs.length > 0 &&
        e.dataConsentOptedIn &&
        e.formatOptedIn &&
        (t == null ||
          (t.length > 0 &&
            t.every(function (t) {
              return e.siteLinkIDs.includes(t);
            })))
      );
    }
    function s(t) {
      var n,
        o,
        a,
        i,
        l,
        s,
        u,
        c = t.before,
        d = t.context,
        m = t.copiedID,
        p = t.duplicateCount,
        _ = t.expected,
        f = t.failureReason,
        g = t.readFailed,
        h = t.snapshot,
        y = t.sourceID,
        C = (n = h == null ? void 0 : h.siteLinkIDs) != null ? n : [],
        b =
          _ == null
            ? null
            : _.filter(function (e) {
                return C.includes(e);
              }).length,
        v,
        S = null;
      f != null || g
        ? ((v = "error"), (S = f != null ? f : "draft_read_failed"))
        : y == null
          ? ((v = "skipped"), (S = "no_target_ads"))
          : m == null
            ? ((v = "unresolved"), (S = "copy_not_returned"))
            : h == null
              ? ((v = "unresolved"), (S = "draft_unavailable"))
              : _ != null && _.length === 0
                ? ((v = "skipped"), (S = "no_valid_site_links"))
                : e(h, _)
                  ? (v = e(c, _)
                      ? "already_applied"
                      : "applied_to_copied_draft")
                  : ((v = C.length > 0 ? "partial" : "skipped"),
                    C.length === 0
                      ? (S = "no_site_links_in_copied_draft")
                      : h.dataConsentOptedIn
                        ? h.formatOptedIn
                          ? (S = "expected_links_not_applied")
                          : (S = "format_not_opted_in")
                        : (S = "data_consent_not_opted_in"));
      var R = g ? "draft_reader" : "observed_postcondition",
        L =
          ((u = {}),
          (u.adgroup_id = m != null ? m : y),
          (u.subsequent_data = JSON.stringify({
            application_path: "selected_du",
            copied_adgroup_id: m,
            cfs_format_opted_in:
              (o = h == null ? void 0 : h.cfsFormatOptedIn) != null ? o : !1,
            data_consent_opted_in:
              (a = h == null ? void 0 : h.dataConsentOptedIn) != null ? a : !1,
            expected_site_link_count:
              (i = _ == null ? void 0 : _.length) != null ? i : null,
            experiment_variant: d.experimentVariant,
            format_opted_in:
              (l = h == null ? void 0 : h.formatOptedIn) != null ? l : !1,
            format_transformation_opted_in:
              (s = h == null ? void 0 : h.formatTransformationOptedIn) != null
                ? s
                : null,
            guidance_instance_id: d.interactionID,
            guidance_surface: "duplication_upgrade",
            interaction_id: d.interactionID,
            matched_site_link_count: b,
            reason: S,
            reason_source: f != null ? "copy_pipeline" : R,
            requested_copy_count: p,
            resulting_site_link_count: C.length,
            source_adgroup_id: y,
            source_state_available: c != null,
            status: v,
          })),
          u);
      r("AdsInterfacesLogger").log({
        eventName: "site_extensions_du_apply_result",
        data: L,
      });
    }
    l.logSiteExtensionsDuplicationApplyResult = s;
  },
  98,
);
