__d(
  "WAWebBizProfileLinkedFacebookPageJob",
  ["WAWebBizProfileLinkedFacebookPageJobQuery.graphql", "WAWebRelayClient"],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var r,
        a,
        i,
        l,
        s = await o("WAWebRelayClient").fetchQuery(
          e !== void 0
            ? e
            : (e = n("WAWebBizProfileLinkedFacebookPageJobQuery.graphql")),
          {},
          { accessToken: t, environmentType: "facebook" },
        ),
        c =
          s == null || (r = s.xfb_wa_biz_linked_accounts) == null
            ? void 0
            : r.linked_accounts;
      if (c == null) return { type: "unresolved" };
      var d = c.fb_page,
        m = d == null ? void 0 : d.id;
      if (d == null || m == null || m === "") return { type: "not_linked" };
      var p = (a = d.profile_picture) == null ? void 0 : a.url;
      return {
        page: {
          displayName: d.display_name,
          hasCreatedAd: u(
            (i = d.ad_status) == null ? void 0 : i.has_created_ad,
            (l = c.wa_ad_identity) == null || (l = l.ad_status) == null
              ? void 0
              : l.has_created_ad,
          ),
          pageId: m,
          pictureUrl: p === "" ? null : p,
          shownOnProfile: d.shown_on_profile,
        },
        type: "linked",
      };
    }
    function u(e, t) {
      return e === !0 || t === !0 ? !0 : e == null && t == null ? null : !1;
    }
    l.queryLinkedFacebookPage = s;
  },
  98,
);
