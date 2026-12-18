__d(
  "MAIBAPreDraftMediaPickerUtils",
  [
    "fbt",
    "MAIBACompassMediaRecommendations",
    "MAIBACompassMediaSelectionUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = /^[A-Za-z][A-Za-z0-9_-]{0,79}$/,
      u = /^[A-Za-z0-9_-]{1,256}$/,
      c = /^[1-9][0-9]{0,18}$/,
      d = /^[a-f0-9]{64}$/,
      m = /^[a-f0-9]{32}$/i;
    function p(e, t) {
      return typeof e == "string" && t.test(e);
    }
    function _(e) {
      return typeof e == "number" && Number.isSafeInteger(e) && e > 0;
    }
    function f(e) {
      return "pre_draft_binding" in e || "planned_ad_key" in e;
    }
    function g(t) {
      if (t == null || typeof t != "object" || Array.isArray(t)) return null;
      var n = t,
        r = n.media_revision,
        o = n.planned_ad_keys,
        a = n.proposed_step_id,
        i = n.strategy_digest,
        l = n.strategy_id,
        s = n.strategy_revision,
        m = n.trusted_ad_account_id,
        f = n.version;
      if (
        Object.keys(n).length !== 8 ||
        f !== 1 ||
        !_(r) ||
        !_(s) ||
        !p(a, u) ||
        !p(l, u) ||
        !p(i, d) ||
        !p(m, c) ||
        !Array.isArray(o) ||
        o.length === 0 ||
        o.length > 100
      )
        return null;
      var g = new Set();
      for (var h of o) {
        if (!p(h, e) || g.has(h)) return null;
        g.add(h);
      }
      return {
        media_revision: r,
        planned_ad_keys: Array.from(g),
        proposed_step_id: a,
        strategy_digest: i,
        strategy_id: l,
        strategy_revision: s,
        trusted_ad_account_id: m,
      };
    }
    function h(e) {
      if (e.reuse_status === "preview_only") return null;
      if (e.kind === "pending_video_import") {
        var t = e.candidate_id;
        return e.reuse_status === "needs_import" && p(t, u) && p(e.video_id, c)
          ? { id: t, kind: "pending_video_import" }
          : null;
      }
      if (e.reuse_status === "needs_import" || e.kind === "pending_import") {
        var n = e.candidate_id;
        return p(n, u) ? { id: n, kind: "pending_import" } : null;
      }
      if (e.kind === "generated_image") {
        var r = e.image_hash;
        return p(r, m) ? { id: r, kind: "generated_image" } : null;
      }
      if (e.kind == null || e.kind === "video") {
        var o = e.video_id;
        if (p(o, c) && e.image_hash == null) return { id: o, kind: "video" };
      }
      if (e.kind == null || e.kind === "image") {
        var a = e.image_hash;
        if (p(a, m) && e.video_id == null) return { id: a, kind: "image" };
      }
      return null;
    }
    function y(e) {
      if (e.compassCreativeID != null) return null;
      var t = e.imageHash,
        n = e.videoID;
      return p(n, c) && t == null
        ? { id: n, kind: "video" }
        : n == null && p(t, m)
          ? { id: t, kind: "image" }
          : null;
    }
    function C(e) {
      return e.kind === "image" ? e.id : e.kind + ":" + e.id;
    }
    function b(e) {
      switch (e) {
        case "single_image":
          return String(s._(/*BTDS*/ ""));
        case "single_image_or_video":
          return String(s._(/*BTDS*/ ""));
        case "video":
          return String(s._(/*BTDS*/ ""));
        case "carousel":
          return String(s._(/*BTDS*/ ""));
        default:
          return null;
      }
    }
    function v(e) {
      var t = new Map();
      if (e != null) for (var n of Object.keys(e)) t.set(n, e[n]);
      return t;
    }
    function S(e, t, n) {
      var r, a, i;
      n === void 0 && (n = !1);
      var l = g((r = e[0]) == null ? void 0 : r.pre_draft_binding);
      if (l == null || e.length > 1e3) return null;
      var s = JSON.stringify(l),
        c = new Set(l.planned_ad_keys),
        d = new Map(),
        m = null;
      for (var _ of e) {
        var f,
          y = _.planned_ad_key;
        if (
          y == null ||
          !c.has(y) ||
          !p(_.id, u) ||
          _.target_ad_id != null ||
          _.target_adset_id != null ||
          JSON.stringify(g(_.pre_draft_binding)) !== s
        )
          return null;
        var S = (f = d.get(y)) != null ? f : [];
        if (t != null && S.length !== 0) return null;
        if (
          (S.push(_), d.set(y, S), t === "website" && _.website_url != null)
        ) {
          if (m != null && m !== _.website_url) return null;
          m = _.website_url;
        }
      }
      var R = [],
        L = new Map(),
        E = v(
          (a = e.find(function (e) {
            return e.planned_ad_formats != null;
          })) == null
            ? void 0
            : a.planned_ad_formats,
        ),
        k = v(
          (i = e.find(function (e) {
            return e.planned_ad_names != null;
          })) == null
            ? void 0
            : i.planned_ad_names,
        ),
        I = null,
        T = e.some(function (e) {
          return e.kind === "generated_image";
        });
      for (var D of l.planned_ad_keys) {
        var x,
          $,
          P,
          N,
          M,
          w,
          A = (x = d.get(D)) != null ? x : [];
        if (!(A.length === 0 && (t != null || T))) {
          var F = "planned:" + D,
            O = new Map(),
            B = new Set(),
            W = [];
          for (var q of A)
            if (t == null) {
              var U = h(q);
              if (U == null || q.image_url == null || q.image_url === "")
                return null;
              var V = U.kind === "generated_image";
              if (I != null && I !== V) return null;
              I = V;
              var H = C(U);
              if (O.has(q.id) || B.has(H)) return null;
              (B.add(H), O.set(q.id, U));
              var G = U.kind === "video" || U.kind === "pending_video_import",
                z =
                  U.kind === "pending_import" ||
                  U.kind === "pending_video_import";
              W.push(
                babelHelpers.extends(
                  {},
                  o(
                    "MAIBACompassMediaRecommendations",
                  ).getMediaRecommendationTileMetadata(q, n),
                  {
                    coverImageURL: q.image_url,
                    coverVideoURL: null,
                    description: q.description,
                    isAIGenerated: V,
                    isPreselected: q.planned_ad_media_preselected === !0,
                    isVideo: G,
                    previewReuseStatus: z ? "needs_import" : null,
                    previewVideoURL: G ? q.video_url : null,
                    reuseKey: H,
                    tileID: q.id,
                    title: q.label,
                    videoID: G ? q.video_id : null,
                  },
                ),
              );
            }
          var j =
            ($ = E.get(D)) != null
              ? $
              : (P = A[0]) == null
                ? void 0
                : P.planned_ad_format;
          (R.push({
            adFormat: b(j),
            adID: F,
            adName:
              (N =
                (M = k.get(D)) != null
                  ? M
                  : (w = A[0]) == null
                    ? void 0
                    : w.planned_ad_name) != null
                ? N
                : D,
            imageGenerationEligible:
              A.some(function (e) {
                return e.planned_ad_image_generation_eligible === !0;
              }) &&
              A.every(function (e) {
                return e.planned_ad_image_generation_eligible !== !1;
              }),
            isVideoOnly: j === "video",
            plannedAdFormat: j,
            plannedVideoLibraryEnabled: e.some(function (e) {
              return e.planned_video_library_enabled === !0;
            }),
            tiles: W,
          }),
            L.set(F, { mediaByTile: O, plannedAdKey: D }));
        }
      }
      return {
        adGroups: R,
        adsByPickerID: L,
        binding: l,
        mode: t != null ? t : I === !0 ? "variants" : "tiles",
        websiteURL: m,
      };
    }
    function R(e, t, n, r) {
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
          var f = y(_);
          if (f == null || i === "variants") return null;
          p.set(
            o("MAIBACompassMediaSelectionUtils").LIBRARY_TILE_ID_PREFIX + C(f),
            f,
          );
        }
        var g = [],
          h = new Set();
        for (var b of d.selectedTileIDs) {
          var v,
            S = (v = m.mediaByTile.get(b)) != null ? v : p.get(b);
          if (
            S == null ||
            h.has(C(S)) ||
            g.length === o("MAIBACompassMediaSelectionUtils").MAX_MEDIA_PER_AD
          )
            return null;
          (h.add(C(S)),
            (c =
              c ||
              S.kind === "pending_import" ||
              S.kind === "pending_video_import"),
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
    ((l.isPlannedMediaOption = f),
      (l.buildPlannedMediaPicker = S),
      (l.buildPlannedMediaPostback = R));
  },
  226,
);
