__d(
  "PageCreatorController",
  [
    "fbt",
    "Arbiter",
    "AsyncDialog",
    "AsyncRequest",
    "DOM",
    "GeoText.react",
    "GeoTransientModalProvider.react",
    "ReactDOM",
    "react",
    "setTimeout",
    "unmountConcurrentComponentOnTransition",
    "useGeoAlertModal",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = e,
      d = c.useEffect,
      m = c.useRef;
    function p(e) {
      var t = e.onHide,
        n = e.title,
        o = e.warnings,
        a = r("useGeoAlertModal")(),
        i = m(!1);
      return (
        d(
          function () {
            i.current ||
              ((i.current = !0),
              a(
                {
                  body: u.jsx(r("GeoText.react"), {
                    whiteSpace: "pre-line",
                    children: o
                      .map(function (e) {
                        return "\u2022 " + e;
                      })
                      .join("\n"),
                  }),
                  close: s._(/*BTDS*/ ""),
                  title: n,
                },
                t,
              ));
          },
          [t, a, n, o],
        ),
        null
      );
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = (function () {
      function e(e) {
        ((this.$2 = e.accountID != null ? e.accountID : 0),
          (this.$3 = e.allowUpload != null ? e.allowUpload : !0),
          (this.$5 = e.businessID),
          (this.$6 = e.initialImageUrl),
          (this.$7 = e.initialName),
          (this.$8 = e.initialWebsite),
          (this.$10 = e.onPageCreated),
          (this.$11 = e.onProgress),
          (this.$4 = null),
          (this.$9 = !1),
          (this.$12 = null));
      }
      var t = e.prototype;
      return (
        (t.showPageCreationDialog = function (t) {
          var e = this;
          ((this.$1 = t != null ? t : null),
            o("AsyncDialog").send(
              new (r("AsyncRequest"))(
                "/ajax/ads/create/page/category/",
              ).setRelativeTo(this.$1),
              function (t) {
                ((e.$12 = null),
                  (e.$4 = r("Arbiter").subscribe(
                    "pageSupercategorySelected",
                    function (n, r) {
                      ((e.$12 = r), t.hide());
                    },
                  )),
                  t.subscribe("hide", function (t, n) {
                    (e.$4 && r("Arbiter").unsubscribe(e.$4),
                      (e.$4 = null),
                      e.$12 != null && e.$12 !== 0
                        ? e.$13(e.$12)
                        : e.$14("cancel_category"));
                  }));
              },
            ));
        }),
        (t.$13 = function (t) {
          var e = this,
            n = {
              name: this.$7,
              profilePic: this.$6,
              website: this.$8,
              parent_category: t,
              accountId: this.$2,
              businessID: this.$5,
              allowUpload: this.$3,
            };
          ((this.$9 = !1),
            o("AsyncDialog").send(
              new (r("AsyncRequest"))("/ajax/ads/create/page/page_creator/")
                .setData(n)
                .setRelativeTo(this.$1),
              function (t) {
                (t.subscribe("success", function (n, r) {
                  var o = r.data;
                  o &&
                    o.response &&
                    o.response.payload &&
                    e.$15(o.response.payload, t);
                }),
                  t.subscribe("hide", function (t, n) {
                    e.$9 || e.$14("cancel_fields");
                  }));
              },
            ));
        }),
        (t.$15 = function (t, n) {
          t.page &&
            ((this.$9 = !0),
            n.hide(),
            this.$10 && this.$10(t.page),
            t.warnings && this.$16(s._(/*BTDS*/ ""), t.warnings),
            this.$14("success", { page_id: t.page.id }));
        }),
        (t.$16 = function (t, n) {
          var e = r("DOM").create("div"),
            a = o("ReactDOM").createRoot(e),
            i = !1,
            l = function () {
              i ||
                ((i = !0),
                r("setTimeout")(function () {
                  (a.unmount(), r("DOM").remove(e));
                }, 0));
            };
          (r("unmountConcurrentComponentOnTransition")(a, function () {
            ((i = !0), r("DOM").remove(e));
          }),
            a.render(
              u.jsx(r("GeoTransientModalProvider.react"), {
                children: u.jsx(p, { onHide: l, title: t, warnings: n }),
              }),
            ));
        }),
        (t.$14 = function (t, n) {
          this.$11 && this.$11(t, n);
        }),
        e
      );
    })();
    l.default = _;
  },
  226,
);
