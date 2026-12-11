__d(
  "WAWebBusinessCategoriesResultCollection",
  [
    "WAWebBizBusinessProfileAction",
    "WAWebBusinessCategoriesResultModel",
    "WAWebL10N",
    "WAWebStaleBaseCollection",
  ],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
      function t() {
        for (var t, n = arguments.length, a = new Array(n), i = 0; i < n; i++)
          a[i] = arguments[i];
        return (
          (t = e.call.apply(e, [this].concat(a)) || this),
          (t.findImpl = async function (e) {
            var t = e.toString(),
              n = await o(
                "WAWebBizBusinessProfileAction",
              ).queryBusinessCategories(t, r("WAWebL10N").getLocale()),
              a = n.categories,
              i = n.notABizId;
            return { id: t, categories: a, notABizId: i };
          }),
          babelHelpers.assertThisInitialized(t) ||
            babelHelpers.assertThisInitialized(t)
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(o("WAWebStaleBaseCollection").StaleBaseCollection);
    e.model = o("WAWebBusinessCategoriesResultModel").BusinessCategoriesResult;
    var s = new e();
    ((l.BusinessCategoriesResultCollectionImpl = e),
      (l.BusinessCategoriesResultCollection = s));
  },
  98,
);
