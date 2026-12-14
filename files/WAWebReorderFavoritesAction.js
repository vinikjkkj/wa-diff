__d(
  "WAWebReorderFavoritesAction",
  [
    "fbt",
    "WALogger",
    "WATimeUtils",
    "WAWebDBFavoriteDatabaseApi",
    "WAWebFavoriteCollection",
    "WAWebFavoritesSync",
    "WAWebInboxFiltersGatingUtils",
    "WAWebSyncdCoreApi",
    "WDSToastImperativeHost",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = Promise.resolve();
    function d(e) {
      return (
        (c = c.then(function () {
          return m(e);
        })),
        c
      );
    }
    async function m(t) {
      if (o("WAWebInboxFiltersGatingUtils").inboxFavoritesEnabled()) {
        var n = null;
        try {
          var a = await o("WAWebDBFavoriteDatabaseApi").getAllFavorites(),
            i = p(a, t);
          if (_(a, i)) return;
          ((n = a.map(function (e) {
            return babelHelpers.extends({}, e);
          })),
            f(i));
          var l = await r("WAWebFavoritesSync").getFavoritesMutation(
            i,
            o("WATimeUtils").unixTimeMs(),
          );
          (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[Favorites] reorderFavoritesAction, mutation generated",
              ])),
          ),
            await o("WAWebSyncdCoreApi").lockForSync(
              ["favorite", "chat"],
              [l],
              async function () {
                return o("WAWebDBFavoriteDatabaseApi").setFavorites(i);
              },
              "reorderFavorites",
            ));
        } catch (e) {
          (n != null && f(n),
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[Favorites] reorderFavoritesAction failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("favorites-reorder-failed"),
            o("WDSToastImperativeHost").showWDSToast({
              testid: "toast-body",
              align: "start",
              type: "error",
              message: s._(/*BTDS*/ ""),
            }));
        }
      }
    }
    function p(e, t) {
      var n = new Map(
          e.map(function (e) {
            return [e.id, e];
          }),
        ),
        r = [];
      for (var o of t)
        n.has(o) && (r.push({ id: o, orderIndex: r.length }), n.delete(o));
      for (var a of n.values()) r.push({ id: a.id, orderIndex: r.length });
      return r;
    }
    function _(e, t) {
      var n = [].concat(e).sort(function (e, t) {
        return e.orderIndex - t.orderIndex;
      });
      return (
        n.length === t.length &&
        n.every(function (e, n) {
          return e.id === t[n].id;
        })
      );
    }
    function f(e) {
      for (var t of e) {
        var n = t.id,
          r = t.orderIndex,
          a = o("WAWebFavoriteCollection").FavoriteCollection.get(n);
        a != null && a.orderIndex !== r && (a.orderIndex = r);
      }
      o("WAWebFavoriteCollection").FavoriteCollection.trigger("change");
    }
    l.reorderFavoritesAction = d;
  },
  226,
);
