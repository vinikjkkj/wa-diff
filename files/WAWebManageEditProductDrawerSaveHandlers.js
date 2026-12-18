__d(
  "WAWebManageEditProductDrawerSaveHandlers",
  [
    "fbt",
    "WALogger",
    "WAWebBackendErrors",
    "WAWebBizProductCatalogBridge",
    "WAWebDrawerManager",
    "WAWebManageActions",
    "WAWebProductCatalogContext",
    "WAWebProductCatalogLogEvents",
    "WAWebQplFlowWrapper",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "qpl",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = r("qpl")._(774779113, "3440"),
      d = r("qpl")._(774778628, "3442");
    function m(e) {
      var t = e.context,
        n = e.e,
        r = e.markerId,
        a = e.newProduct,
        i = e.product,
        l = e.setImageError,
        u = e.setRetailerIdError;
      a
        ? o("WAWebProductCatalogLogEvents").logAddProductFailed(
            o("WAWebProductCatalogContext").getProductCatalogContext(t),
            n.statusCode,
          )
        : o("WAWebProductCatalogLogEvents").logEditProductFailed(
            i,
            o("WAWebProductCatalogContext").getProductCatalogContext(t),
            n.statusCode,
          );
      var m = s._(/*BTDS*/ "");
      if (
        n instanceof o("WAWebBackendErrors").CatalogEditServerError &&
        n.errors != null
      ) {
        if (
          n.errors.some(function (e) {
            return e.reason === "duplicate";
          })
        ) {
          var p = r === c ? c : d;
          o("WAWebQplFlowWrapper").QPL.markerDrop(p);
        } else {
          var _ = r === c ? c : d;
          o("WAWebQplFlowWrapper").QPL.markerEnd(_, 3);
        }
        n.errors.map(function (e) {
          (e.name === "media" &&
            e.reason === "duplicate" &&
            l(s._(/*BTDS*/ "")),
            (e.name === "retailer_id" || e.name === "retailer-id") &&
              e.reason === "duplicate" &&
              u(s._(/*BTDS*/ "")),
            e.name === "currency" &&
              e.reason === "invalid-data" &&
              (m = s._(/*BTDS*/ "")));
        });
      }
      o("WDSToastImperativeHost").showWDSToast({ message: m });
    }
    function p(e) {
      var t = e.catalog,
        n = e.context,
        r = e.onDelete,
        a = e.product;
      o("WAWebManageActions")
        .handleProductDelete(
          t,
          a,
          o("WAWebProductCatalogContext").getProductCatalogContext(n),
          "Product",
        )
        .then(function (e) {
          e &&
            (o("WAWebDrawerManager").DrawerManager.closeDrawerMid(),
            r == null || r(a));
        })
        .catch(function () {
          o("WDSToastImperativeHost").showWDSToast({
            message: s._(/*BTDS*/ ""),
          });
        });
    }
    function _(e) {
      var t = e.catalog,
        n = e.context,
        r = e.localProduct,
        a = e.newProduct,
        i = e.onCreate,
        l = e.onEditSuccess,
        u = e.product;
      (t.productCollection.add(r, { merge: !0 }),
        a
          ? o("WAWebProductCatalogLogEvents").logAddProductSuccess(
              o("WAWebProductCatalogContext").getProductCatalogContext(n),
            )
          : o("WAWebProductCatalogLogEvents").logEditProductSuccess(
              u,
              o("WAWebProductCatalogContext").getProductCatalogContext(n),
            ),
        o("WDSToastImperativeHost").showWDSToast({
          message: a ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
        }),
        l(r),
        a != null && (i == null || i()));
    }
    function f(t) {
      var n = t.catalog,
        a = t.handleEditError,
        i = t.handleEditSuccess,
        l = t.imagePanelRef,
        m = t.isModified,
        p = t.newProduct,
        _ = t.product,
        f = t.productChanges,
        g = t.propsProduct,
        h = t.setIsUpdating,
        y = !0;
      if ((h(!0), !p && !m))
        (o("WAWebQplFlowWrapper").QPL.markerStart(d, {
          annotations: { string: { EntryPoint: "Product" } },
        }),
          o("WAWebBizProductCatalogBridge")
            .productVisibilitySet(_.id.toString(), f.isHidden)
            .then(function () {
              (g.setIsHidden(f.isHidden),
                i(_),
                (y = !1),
                o("WAWebQplFlowWrapper").QPL.markerEnd(d, 2));
            })
            .catch(function (e) {
              (e instanceof o("WAWebBackendErrors").CatalogEditServerError ||
                e instanceof o("WAWebBackendErrors").ServerStatusCodeError) &&
                ((y = !1), a(e, d));
            })
            .finally(function () {
              (y && o("WAWebQplFlowWrapper").QPL.markerEnd(d, 3), h(!1));
            }));
      else {
        var C;
        (o("WAWebQplFlowWrapper").QPL.markerStart(c, {
          annotations: { bool: { IsNewProduct: !!p } },
        }),
          (C = l.current) == null ||
            C.uploadImages(p)
              .then(function (t) {
                ((f.imageCdnUrl = t[0]),
                  (f.additionalImageCdnUrl = t.slice(1)));
                var l = p ? n.addProduct(f) : n.editProduct(f);
                l.then(function (e) {
                  (i(e),
                    (y = !1),
                    o("WAWebQplFlowWrapper").QPL.markerEnd(c, 2));
                })
                  .catch(function (t) {
                    t instanceof
                      o("WAWebBackendErrors").CatalogEditServerError ||
                    t instanceof o("WAWebBackendErrors").ServerStatusCodeError
                      ? ((y = !1), a(t, c))
                      : (o("WALogger")
                          .ERROR(
                            e ||
                              (e = babelHelpers.taggedTemplateLiteralLoose([
                                "Catalog product save failed with unexpected error",
                              ])),
                          )
                          .catching(r("getErrorSafe")(t))
                          .sendLogs("catalog-product-save-unexpected-error"),
                        o("WDSToastImperativeHost").showWDSToast({
                          message: s._(/*BTDS*/ ""),
                        }));
                  })
                  .finally(function () {
                    (y && o("WAWebQplFlowWrapper").QPL.markerEnd(c, 3), h(!1));
                  });
              })
              .catch(function (e) {
                (o("WAWebQplFlowWrapper").QPL.markerEnd(c, 3),
                  o("WALogger")
                    .ERROR(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "Catalog product save failed before catalog mutation",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("catalog-product-image-upload-failed"),
                  o("WDSToastImperativeHost").showWDSToast({
                    message: s._(/*BTDS*/ ""),
                  }),
                  h(!1));
              }));
      }
    }
    ((l.handleEditError = m),
      (l.handleDeleteItem = p),
      (l.handleEditSuccessFn = _),
      (l.saveItem = f));
  },
  226,
);
