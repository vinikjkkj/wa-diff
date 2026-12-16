__d(
  "WAWebContactCollection",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBaseCollection",
    "WAWebContactCollectionUtils",
    "WAWebContactComparator",
    "WAWebContactModel",
    "WAWebContactSearchGatingUtils",
    "WAWebDebounce",
    "WAWebL10N",
    "WAWebSlicedMatcher",
    "WAWebSocketConstants",
    "WAWebSocketModel",
    "WAWebUserUtils",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["cancelAt"],
      s,
      u,
      c = (function (t) {
        function n() {
          var e;
          return (
            (e = t.call(this) || this),
            (e._sort = r("WAWebDebounce")(function () {
              return t.prototype.sort.call(e);
            }, 1e3)),
            (e._silentSort = r("WAWebDebounce")(function () {
              return t.prototype.sort.call(e, { silent: !0 });
            }, 1e3)),
            (e.findImpl = async function (t) {
              var n =
                  t instanceof r("WAWebWid")
                    ? t
                    : o("WAWebWidFactory").createWid(t.toString()),
                a = e.get(n);
              return a ? { id: a.id, stale: a.stale } : { id: n };
            }),
            e.listenTo(r("WAWebL10N"), "locale_change", function () {
              var t = r("WAWebL10N").getLocale();
              e.forEach(function (e) {
                e.locale = t;
              });
            }),
            e.listenTo(
              o("WAWebSocketModel").Socket,
              "change:stream",
              function () {
                o("WAWebSocketModel").Socket.stream ===
                  o("WAWebSocketConstants").SOCKET_STREAM.RESUMING &&
                  e.forEach(function (e) {
                    (e.unset("verificationString"),
                      e.unset("verificationBinary"));
                  });
              },
            ),
            e
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.sort = function (t) {
            return this;
          }),
          (a.ensureSorted = function () {
            this._sort.flush();
          }),
          (a.initializeFromCache = function (t) {
            t &&
              (o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "Store:Contact init from cache",
                  ])),
              ),
              this.add(t, { silent: !0, merge: !0 }));
          }),
          (a.searchContactsExact = function (t) {
            var e = t.query,
              n = t.filter,
              r = n === void 0 ? {} : n,
              a = [];
            return (
              o("WAWebContactCollectionUtils").getFilteredContacts(
                this,
                babelHelpers.extends({}, r, {
                  filterFn: function (n) {
                    var t = n.searchMatchPrefix(e.text, e.number, e.label);
                    return t == null || (r.filterFn != null && !r.filterFn(n))
                      ? !1
                      : (a.push({ contact: n, searchMatch: t }), !0);
                  },
                }),
              ),
              a
            );
          }),
          (a._buildFuzzyMatcher = function (n, r) {
            if (
              !o(
                "WAWebContactSearchGatingUtils",
              ).canTermsMeetFuzzySearchThreshold(
                n.text.split(/\s+/).filter(Boolean),
              )
            )
              return null;
            var t = r.cancelAt,
              a = t === void 0 ? null : t,
              i = babelHelpers.objectWithoutPropertiesLoose(r, e),
              l = this.getModelsArray(),
              s =
                o(
                  "WAWebContactSearchGatingUtils",
                ).getFuzzySearchTimeoutThreshold() * 1e3,
              c = new (o("WATimeUtils").MonotonicTimer)(),
              d = !1;
            return {
              candidates: l,
              limit: a,
              isTimedOut: function () {
                if (d) return !0;
                var e = c.elapsed();
                return e > s
                  ? (o("WALogger").LOG(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "Fuzzy search timeout ",
                          "ms (limit ",
                          "ms)",
                        ])),
                      e,
                      s,
                    ),
                    (d = !0),
                    !0)
                  : !1;
              },
              matchOne: function (t) {
                if (!o("WAWebContactCollectionUtils").passesContactFilter(t, i))
                  return null;
                var e = t.searchMatchFuzzy(n.text);
                return e == null ? null : { contact: t, searchMatch: e };
              },
            };
          }),
          (a.searchContacts = function (t) {
            var e = t.query,
              n = t.filter,
              r = n === void 0 ? {} : n,
              a = this.searchContactsExact({ query: e, filter: r });
            if (a.length > 0) return a;
            var i = this._buildFuzzyMatcher(e, r);
            return i == null ? [] : o("WAWebSlicedMatcher").drainMatcherSync(i);
          }),
          (a.getMeContact = function () {
            return this.get(o("WAWebUserUtils").getMeLidUserOrThrow());
          }),
          n
        );
      })(o("WAWebBaseCollection").BaseCollection);
    ((c.model = r("WAWebContactModel")),
      (c.comparator = o("WAWebContactComparator").ContactComparator));
    var d = new c();
    ((l.ContactCollectionImpl = c), (l.ContactCollection = d));
  },
  98,
);
