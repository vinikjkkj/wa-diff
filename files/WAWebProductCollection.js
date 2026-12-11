__d(
  "WAWebProductCollection",
  [
    "WAWebBaseCollection",
    "WAWebBizCatalogGatingUtils",
    "WAWebProductGetters",
    "WAWebProductModel",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      NO_REVIEW: "NO_REVIEW",
      PENDING: "PENDING",
      REJECTED: "REJECTED",
      APPROVED: "APPROVED",
      OUTDATED: "OUTDATED",
    };
    function s(e, t) {
      return e.displayPriority - t.displayPriority;
    }
    var u = new Set([
        e.OUTDATED,
        e.NO_REVIEW,
        e.APPROVED,
        e.REJECTED,
        e.PENDING,
      ]),
      c = new Set([e.APPROVED]);
    function d(e) {
      var t = new Set();
      return e.filter(function (e) {
        if (e.variantInfo != null) {
          var n,
            o =
              (n = e.variantInfo) == null || (n = n.availability) == null
                ? void 0
                : n.listing.some(function (e) {
                    return (
                      e &&
                      !r("isStringNullOrEmpty")(e.product_id) &&
                      t.has(e.product_id)
                    );
                  });
          if (o === !0) return !1;
        }
        return (t.add(e.id.toString()), !0);
      });
    }
    var m = (function (e) {
      function t() {
        for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
          r[o] = arguments[o];
        return (
          (t = e.call.apply(e, [this].concat(r)) || this),
          (t.findImpl = async function (e) {
            var n;
            return (n = t.get(e)) != null ? n : { id: e };
          }),
          babelHelpers.assertThisInitialized(t) ||
            babelHelpers.assertThisInitialized(t)
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getProductModels = function (n) {
          n === void 0 && (n = !1);
          var t = e.prototype.toArray.call(this);
          if (e.prototype.length < 1) return t;
          var r = e.prototype.head.call(this),
            a = r == null ? void 0 : r.catalogWid;
          if (!a) return t;
          var i = n ? u : c,
            l = e.prototype.filter.call(this, function (e) {
              return i.has(e.reviewStatus) && !e.old;
            }),
            s = d(l);
          return n
            ? s
            : s.filter(function (e) {
                return (
                  !e.isHidden &&
                  (!o(
                    "WAWebBizCatalogGatingUtils",
                  ).isCountryOfOriginEnabled() ||
                    !e.isSanctioned)
                );
              });
        }),
        (n.add = function (n, r) {
          var t = r
            ? e.prototype.add.call(this, n, r)
            : e.prototype.add.call(this, n);
          return (this.sort(), t);
        }),
        (n.remove = function (n, r) {
          var t = e.prototype.remove.call(this, n, r);
          return (
            t.forEach(function (e) {
              e != null &&
                o("WAWebProductGetters").clearProductGetterCacheFor(e);
            }),
            t
          );
        }),
        (n.reset = function () {
          (this.forEach(o("WAWebProductGetters").clearProductGetterCacheFor),
            e.prototype.reset.call(this));
        }),
        (n.evictImagesFromCache = function (t) {
          var e = this.get(t);
          e && e.evictImagesFromCache();
        }),
        t
      );
    })(o("WAWebBaseCollection").BaseCollection);
    ((m.model = o("WAWebProductModel").Product),
      (m.comparator = s),
      (l.PRODUCT_REVIEW_STATUS = e),
      (l.ProductCollection = m));
  },
  98,
);
