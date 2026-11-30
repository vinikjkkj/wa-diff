__d(
  "applyGeneratedSiteLinksEdit",
  [
    "AdsGraphAPI",
    "FBLogger",
    "err",
    "getErrorSafe",
    "immutable",
    "logSEStrategyPickerEvent",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return {
        site_link_id: t,
        site_link_image_hash: e.site_link_image_hash,
        site_link_image_url: e.site_link_image_url,
        site_link_recommendation_type: "MANUAL",
        site_link_title: e.site_link_title,
        site_link_url: e.site_link_url,
      };
    }
    var s = 30;
    function u(e) {
      var t, n, r, o;
      return JSON.stringify([
        (t = e.site_link_title) != null ? t : null,
        (n = e.site_link_url) != null ? n : null,
        (r = e.site_link_image_hash) != null ? r : null,
        (o = e.site_link_image_url) != null ? o : null,
      ]);
    }
    var c = 100,
      d = 10;
    function m(e) {
      return typeof e == "string" && e !== "" ? e : null;
    }
    function p(e, t, n) {
      return JSON.stringify([e != null ? e : null, t != null ? t : null, n]);
    }
    function _(e) {
      var t = m(e.site_link_image_hash);
      return t == null && m(e.site_link_image_url) != null
        ? null
        : p(
            e.site_link_title,
            e.site_link_url,
            t != null ? "hash:" + t : "none",
          );
    }
    function f(e, t) {
      return JSON.stringify([e != null ? e : null, t != null ? t : null]);
    }
    async function g(e, t, n, r) {
      var a,
        l,
        s,
        u = await o("AdsGraphAPI")
          .get(i.id)
          .adaccount(e)
          .edge("management_site_links")
          .get(
            babelHelpers.extends(
              { fields: "id,link_title,link_url,link_image_hash", limit: c },
              n != null ? { after: n } : {},
            ),
          );
      u == null ||
        (a = u.data) == null ||
        a.forEach(function (e) {
          var n,
            r = m(e == null ? void 0 : e.id);
          if (!(e == null || r == null)) {
            var o = m(e.link_image_hash),
              a = p(e.link_title, e.link_url, o != null ? "hash:" + o : "none");
            t.idsByKey.has(a) || t.idsByKey.set(a, r);
            var i = f(e.link_title, e.link_url),
              l = (n = t.idsByTitleAndURL.get(i)) != null ? n : [];
            l.includes(r) || t.idsByTitleAndURL.set(i, [].concat(l, [r]));
          }
        });
      var d = m(
        u == null || (l = u.paging) == null || (l = l.cursors) == null
          ? void 0
          : l.after,
      );
      return (u == null || (s = u.paging) == null ? void 0 : s.next) == null ||
        d == null
        ? !0
        : r > 1
          ? g(e, t, d, r - 1)
          : !1;
    }
    async function h(e) {
      var t = {
        idsByKey: new Map(),
        idsByTitleAndURL: new Map(),
        isComplete: !1,
      };
      try {
        var n = await g(e, t, null, d);
        return babelHelpers.extends({}, t, { isComplete: n });
      } catch (e) {
        return (
          r("FBLogger")("ads")
            .catching(r("getErrorSafe")(e))
            .warn("Failed to read the account Site links library"),
          t
        );
      }
    }
    async function y(e, t) {
      var n = await o("AdsGraphAPI")
          .get(i.id)
          .adaccount(e)
          .edge("site_links")
          .post({
            site_links: t.map(function (e) {
              return {
                link_action: "CREATE",
                link_image_hash: e.site_link_image_hash,
                link_image_url: e.site_link_image_url,
                link_title: e.site_link_title,
                link_type: "MANUAL",
                link_url: e.site_link_url,
              };
            }),
          }),
        a =
          n != null && typeof n == "object" && "site_links" in n
            ? n.site_links
            : null,
        l = Array.isArray(a)
          ? a
          : a != null && typeof a == "object"
            ? Object.values(a)
            : [];
      return t.map(function (e, t) {
        var n = l[t],
          o =
            n != null && typeof n == "object" && "link_id" in n
              ? n.link_id
              : null;
        if (typeof o != "string" || o.trim() === "")
          throw r("err")(
            "Creating site links did not return an ID for every link.",
          );
        return o;
      });
    }
    function C(e) {
      return (
        e instanceof Error &&
        e.message.includes("Same site link already exists")
      );
    }
    async function b(e, t) {
      var n = await h(e);
      return Promise.all(
        t.map(function (t) {
          return y(e, [t]).then(
            function (e) {
              var t = e[0];
              return t;
            },
            function (e) {
              var r =
                C(e) && n.isComplete
                  ? n.idsByTitleAndURL.get(
                      f(t.site_link_title, t.site_link_url),
                    )
                  : null;
              if ((r == null ? void 0 : r.length) !== 1) throw e;
              return r[0];
            },
          );
        }),
      );
    }
    async function v(t, n) {
      var o = new Map();
      n.forEach(function (e) {
        var t = u(e);
        o.has(t) || o.set(t, e);
      });
      for (
        var a = Array.from(o.values()),
          i = new Map(),
          l = a.length > 0 ? (await h(t)).idsByKey : new Map(),
          c = a.filter(function (e) {
            var t = _(e),
              n = t != null ? l.get(t) : null;
            return n != null ? (i.set(u(e), n), !1) : !0;
          }),
          d = [],
          m = 0;
        m < c.length;
        m += s
      )
        d.push(c.slice(m, m + s));
      var p = await Promise.all(
        d.map(function (e) {
          return y(t, e).catch(function (n) {
            if (!C(n)) throw n;
            return b(t, e);
          });
        }),
      );
      return (
        d.forEach(function (e, t) {
          e.forEach(function (e, n) {
            i.set(u(e), p[t][n]);
          });
        }),
        n.map(function (t) {
          var n = i.get(u(t));
          if (n == null)
            throw r("err")(
              "Creating site links did not return an ID for every link.",
            );
          return e(t, n);
        })
      );
    }
    function S(e, t) {
      var n = e.toArray(),
        r = function (t) {
          var e = n.findIndex(t);
          return e === -1 ? !1 : (n.splice(e, 1), !0);
        },
        o = [];
      t.forEach(function (e) {
        var t = u(e);
        r(function (e) {
          return u(e) === t;
        }) || o.push(e);
      });
      var a = o.filter(function (e) {
        return r(function (t) {
          return t.site_link_url === e.site_link_url;
        });
      }).length;
      return {
        added: o.length - a,
        edited: a,
        kept: t.size - o.length,
        removed: n.length,
      };
    }
    async function R(e, t, n) {
      var a,
        i = n.applyCustomLinks,
        l = n.closeEditor,
        s = n.readOpenDraft,
        u = n.saveDraft;
      if (r("immutable").is(e.originalSiteLinks, e.selectedSiteLinks)) {
        (l(),
          o("logSEStrategyPickerEvent").logSELinksEditorClosed(
            e,
            null,
            e.adgroupID,
            "applied_no_edits",
          ));
        return;
      }
      u(babelHelpers.extends({}, e, { errorMessage: null, isApplying: !0 }));
      var c;
      try {
        c = await v(t, e.selectedSiteLinks);
      } catch (t) {
        var d = s(e.draftID);
        (d != null &&
          (u(babelHelpers.extends({}, d, { isApplying: !1 })),
          o("logSEStrategyPickerEvent").logSELinksEditorClosed(
            e,
            null,
            e.adgroupID,
            "apply_failed",
            { errorType: C(t) ? "duplicate_link" : "other" },
          )),
          r("FBLogger")("ads")
            .catching(r("getErrorSafe")(t))
            .warn("Failed to apply the Site links strategy edit draft"));
        return;
      }
      if (s(e.draftID) != null) {
        (i(c),
          o("logSEStrategyPickerEvent").logSELinksEditorClosed(
            e,
            null,
            e.adgroupID,
            "applied_with_edits",
          ));
        var m = e.strategySource;
        o("logSEStrategyPickerEvent").logSEGeneratedLinksEdited(
          {
            adgroupID: e.adgroupID,
            inputVersion: m == null ? void 0 : m.inputVersion,
            sessionID: (a = m == null ? void 0 : m.sessionID) != null ? a : "",
          },
          m == null ? void 0 : m.strategyID,
          m == null ? void 0 : m.strategyType,
          S(e.originalSiteLinks, e.selectedSiteLinks),
        );
      }
    }
    l.default = R;
  },
  98,
);
