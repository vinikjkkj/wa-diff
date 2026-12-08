__d(
  "MAIBAPreDraftMediaPickerUtils",
  ["MAIBACompassMediaSelectionUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^[A-Za-z][A-Za-z0-9_-]{0,79}$/,
      s = /^[A-Za-z0-9_-]{1,256}$/,
      u = /^[1-9][0-9]{0,18}$/,
      c = /^[a-f0-9]{64}$/,
      d = /^[a-f0-9]{32}$/i;
    function m(e, t) {
      return typeof e == "string" && t.test(e);
    }
    function p(e) {
      return typeof e == "number" && Number.isSafeInteger(e) && e > 0;
    }
    function _(e) {
      return "pre_draft_binding" in e || "planned_ad_key" in e;
    }
    function f(t) {
      if (t == null || typeof t != "object" || Array.isArray(t)) return null;
      var n = t,
        r = n.media_revision,
        o = n.planned_ad_keys,
        a = n.proposed_step_id,
        i = n.strategy_digest,
        l = n.strategy_id,
        d = n.strategy_revision,
        _ = n.trusted_ad_account_id,
        f = n.version;
      if (
        Object.keys(n).length !== 8 ||
        f !== 1 ||
        !p(r) ||
        !p(d) ||
        !m(a, s) ||
        !m(l, s) ||
        !m(i, c) ||
        !m(_, u) ||
        !Array.isArray(o) ||
        o.length === 0 ||
        o.length > 100
      )
        return null;
      var g = new Set();
      for (var h of o) {
        if (!m(h, e) || g.has(h)) return null;
        g.add(h);
      }
      return {
        media_revision: r,
        planned_ad_keys: Array.from(g),
        proposed_step_id: a,
        strategy_digest: i,
        strategy_id: l,
        strategy_revision: d,
        trusted_ad_account_id: _,
      };
    }
    function g(e) {
      if (e.reuse_status === "preview_only") return null;
      if (e.reuse_status === "needs_import" || e.kind === "pending_import") {
        var t = e.candidate_id;
        return m(t, s) ? { id: t, kind: "pending_import" } : null;
      }
      if (e.kind === "generated_image") {
        var n = e.image_hash;
        return m(n, d) ? { id: n, kind: "generated_image" } : null;
      }
      if (e.kind == null || e.kind === "video") {
        var r = e.video_id;
        if (m(r, u) && e.image_hash == null) return { id: r, kind: "video" };
      }
      if (e.kind == null || e.kind === "image") {
        var o = e.image_hash;
        if (m(o, d) && e.video_id == null) return { id: o, kind: "image" };
      }
      return null;
    }
    function h(e) {
      if (e.compassCreativeID != null) return null;
      var t = e.imageHash,
        n = e.videoID;
      return m(n, u) && t == null
        ? { id: n, kind: "video" }
        : n == null && m(t, d)
          ? { id: t, kind: "image" }
          : null;
    }
    function y(e) {
      return e.kind === "image" ? e.id : e.kind + ":" + e.id;
    }
    function C(e, t) {
      var n,
        r = f((n = e[0]) == null ? void 0 : n.pre_draft_binding);
      if (r == null || e.length > 1e3) return null;
      var o = JSON.stringify(r),
        a = new Set(r.planned_ad_keys),
        i = new Map(),
        l = null;
      for (var u of e) {
        var c,
          d = u.planned_ad_key;
        if (
          d == null ||
          !a.has(d) ||
          !m(u.id, s) ||
          u.target_ad_id != null ||
          u.target_adset_id != null ||
          JSON.stringify(f(u.pre_draft_binding)) !== o
        )
          return null;
        var p = (c = i.get(d)) != null ? c : [];
        if (t != null && p.length !== 0) return null;
        if (
          (p.push(u), i.set(d, p), t === "website" && u.website_url != null)
        ) {
          if (l != null && l !== u.website_url) return null;
          l = u.website_url;
        }
      }
      var _ = [],
        h = new Map(),
        C = null,
        b = e.some(function (e) {
          return e.kind === "generated_image";
        });
      for (var v of r.planned_ad_keys) {
        var S,
          R,
          L,
          E = (S = i.get(v)) != null ? S : [];
        if (!(E.length === 0 && (t != null || b))) {
          var k = "planned:" + v,
            I = new Map(),
            T = new Set(),
            D = [];
          for (var x of E)
            if (t == null) {
              var $ = g(x);
              if ($ == null || x.image_url == null || x.image_url === "")
                return null;
              var P = $.kind === "generated_image";
              if (C != null && C !== P) return null;
              C = P;
              var N = y($);
              if (I.has(x.id) || T.has(N)) return null;
              (T.add(N),
                I.set(x.id, $),
                D.push({
                  coverImageURL: x.image_url,
                  coverVideoURL: null,
                  description: x.description,
                  isAIGenerated: P,
                  isVideo: $.kind === "video",
                  mediaSource:
                    x.media_source == null
                      ? null
                      : { key: x.media_source, label: x.media_source_label },
                  previewReuseStatus:
                    $.kind === "pending_import" ? "needs_import" : null,
                  previewVideoURL: $.kind === "video" ? x.video_url : null,
                  reuseKey: N,
                  tileID: x.id,
                  title: x.label,
                  videoID: $.kind === "video" ? $.id : null,
                }));
            }
          (_.push({
            adID: k,
            adName:
              (R = (L = E[0]) == null ? void 0 : L.planned_ad_name) != null
                ? R
                : v,
            imageGenerationEligible:
              E.some(function (e) {
                return e.planned_ad_image_generation_eligible === !0;
              }) &&
              E.every(function (e) {
                return e.planned_ad_image_generation_eligible !== !1;
              }),
            tiles: D,
          }),
            h.set(k, { mediaByTile: I, plannedAdKey: v }));
        }
      }
      return {
        adGroups: _,
        adsByPickerID: h,
        binding: r,
        mode: t != null ? t : C === !0 ? "variants" : "tiles",
        websiteURL: l,
      };
    }
    function b(e, t, n, r) {
      var a = e.binding,
        i = e.mode;
      if (i === "website")
        return r == null || t.length !== 0 || n.size !== 0
          ? null
          : "pre_draft_media=" +
              JSON.stringify({
                action: "website_confirm",
                binding: a,
                version: 1,
                website_url: r,
              });
      var l = [],
        s = new Set(),
        u = new Set(),
        c = !1;
      for (var d of t) {
        var m = e.adsByPickerID.get(d.adID);
        if (m == null || s.has(d.adID)) return null;
        s.add(d.adID);
        var p = new Map();
        for (var _ of d.addedMedia) {
          var f = h(_);
          if (f == null || i === "variants") return null;
          p.set(
            o("MAIBACompassMediaSelectionUtils").LIBRARY_TILE_ID_PREFIX + y(f),
            f,
          );
        }
        var g = [],
          C = new Set();
        for (var b of d.selectedTileIDs) {
          var v,
            S = (v = m.mediaByTile.get(b)) != null ? v : p.get(b);
          if (
            S == null ||
            C.has(y(S)) ||
            g.length === o("MAIBACompassMediaSelectionUtils").MAX_MEDIA_PER_AD
          )
            return null;
          (C.add(y(S)),
            (c = c || S.kind === "pending_import"),
            S.kind === "image" && u.add(d.adID),
            g.push(S));
        }
        g.length > 0 && l.push({ media: g, planned_ad_key: m.plannedAdKey });
      }
      var R =
          i === "variants" || c
            ? []
            : e.adGroups.flatMap(function (t) {
                var r = e.adsByPickerID.get(t.adID);
                return r != null &&
                  t.imageGenerationEligible === !0 &&
                  u.has(t.adID) &&
                  n.has(t.adID)
                  ? [r.plannedAdKey]
                  : [];
              }),
        L =
          i === "variants"
            ? "confirm_variants"
            : l.length === 0
              ? "skip"
              : "confirm_media";
      return (
        "pre_draft_media=" +
        JSON.stringify({
          action: L,
          binding: a,
          generate_for_ad_keys: R,
          selections: l,
          version: 1,
        })
      );
    }
    ((l.isPlannedMediaOption = _),
      (l.buildPlannedMediaPicker = C),
      (l.buildPlannedMediaPostback = b));
  },
  98,
);
