__d(
  "MAIBAPreDraftMediaPickerUtils",
  ["MAIBACompassMediaRecommendations", "MAIBACompassMediaSelectionUtils"],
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
    function C(e, t, n) {
      var r;
      n === void 0 && (n = !1);
      var a = f((r = e[0]) == null ? void 0 : r.pre_draft_binding);
      if (a == null || e.length > 1e3) return null;
      var i = JSON.stringify(a),
        l = new Set(a.planned_ad_keys),
        u = new Map(),
        c = null;
      for (var d of e) {
        var p,
          _ = d.planned_ad_key;
        if (
          _ == null ||
          !l.has(_) ||
          !m(d.id, s) ||
          d.target_ad_id != null ||
          d.target_adset_id != null ||
          JSON.stringify(f(d.pre_draft_binding)) !== i
        )
          return null;
        var h = (p = u.get(_)) != null ? p : [];
        if (t != null && h.length !== 0) return null;
        if (
          (h.push(d), u.set(_, h), t === "website" && d.website_url != null)
        ) {
          if (c != null && c !== d.website_url) return null;
          c = d.website_url;
        }
      }
      var C = [],
        b = new Map(),
        v = null,
        S = e.some(function (e) {
          return e.kind === "generated_image";
        });
      for (var R of a.planned_ad_keys) {
        var L,
          E,
          k,
          I = (L = u.get(R)) != null ? L : [];
        if (!(I.length === 0 && (t != null || S))) {
          var T = "planned:" + R,
            D = new Map(),
            x = new Set(),
            $ = [];
          for (var P of I)
            if (t == null) {
              var N = g(P);
              if (N == null || P.image_url == null || P.image_url === "")
                return null;
              var M = N.kind === "generated_image";
              if (v != null && v !== M) return null;
              v = M;
              var w = y(N);
              if (D.has(P.id) || x.has(w)) return null;
              (x.add(w),
                D.set(P.id, N),
                $.push(
                  babelHelpers.extends(
                    {},
                    o(
                      "MAIBACompassMediaRecommendations",
                    ).getMediaRecommendationTileMetadata(P, n),
                    {
                      coverImageURL: P.image_url,
                      coverVideoURL: null,
                      description: P.description,
                      isAIGenerated: M,
                      isVideo: N.kind === "video",
                      previewReuseStatus:
                        N.kind === "pending_import" ? "needs_import" : null,
                      previewVideoURL: N.kind === "video" ? P.video_url : null,
                      reuseKey: w,
                      tileID: P.id,
                      title: P.label,
                      videoID: N.kind === "video" ? N.id : null,
                    },
                  ),
                ));
            }
          (C.push({
            adID: T,
            adName:
              (E = (k = I[0]) == null ? void 0 : k.planned_ad_name) != null
                ? E
                : R,
            imageGenerationEligible:
              I.some(function (e) {
                return e.planned_ad_image_generation_eligible === !0;
              }) &&
              I.every(function (e) {
                return e.planned_ad_image_generation_eligible !== !1;
              }),
            tiles: $,
          }),
            b.set(T, { mediaByTile: D, plannedAdKey: R }));
        }
      }
      return {
        adGroups: C,
        adsByPickerID: b,
        binding: a,
        mode: t != null ? t : v === !0 ? "variants" : "tiles",
        websiteURL: c,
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
