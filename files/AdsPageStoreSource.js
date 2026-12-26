__d(
  "AdsPageStoreSource",
  [
    "AdsPageStoreSourceFragment.graphql",
    "AdsPageStoreSourceLoadedQuery.graphql",
    "AdsPageStoreSourceServerQuery",
    "FBLogger",
    "LoadObject",
    "RelayHooks",
    "ReverseInteropStoreSourceBase",
    "promiseDone",
    "readClientFragment",
    "relay-runtime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = r("LoadObject").withValue(null, { creatorModuleID: i.id }),
      c = e !== void 0 ? e : (e = n("AdsPageStoreSourceLoadedQuery.graphql")),
      d = s !== void 0 ? s : (s = n("AdsPageStoreSourceFragment.graphql")),
      m = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getQuery = function () {
            return c;
          }),
          (n.__getVariables = function () {
            return {};
          }),
          (n.__fetchQuery = function (t, n, a) {
            var e = this;
            (a === void 0 && (a = !1),
              t.forEach(function (e) {
                p(e);
              }));
            var i = t.map(function (e) {
                return e == null ? void 0 : e.toString();
              }),
              l = "loaded_pages",
              s = "Page";
            this.updateRecords(i, l, s);
            var u = { ids: i },
              c = o("RelayHooks")
                .fetchQuery(
                  this.__environment,
                  o("AdsPageStoreSourceServerQuery")
                    .AdsPageStoreSourceServerQuery,
                  u,
                  { fetchPolicy: a ? "network-only" : "store-or-network" },
                )
                .toPromise()
                .catch(function (r) {
                  return e.handleFetchQueryError(t, n, r);
                });
            r("promiseDone")(c);
          }),
          (n.__updateRelayCacheRecords = function (t) {
            var e = "loaded_pages",
              n = "Page";
            o("relay-runtime").commitLocalUpdate(
              this.__environment,
              function (r) {
                var o,
                  a = (o = r.getRoot().getLinkedRecords(e)) != null ? o : [];
                (Object.entries(t).forEach(function (e) {
                  var t = e[0],
                    o = e[1];
                  p(t);
                  var a = r.get(t == null ? void 0 : t.toString());
                  (a == null ? void 0 : a.getType()) === n &&
                    Object.entries(o).forEach(function (e) {
                      var t = e[0],
                        n = e[1];
                      a == null || a.setValue(n, t);
                    });
                }),
                  r.getRoot().setLinkedRecords(a, e));
              },
            );
          }),
          (n.updateLeadGenValueAccepted = function (t) {
            var e = t == null ? void 0 : t.toString(),
              n = "lead_gen_tos",
              r = "XFBLeadGenTOS";
            o("relay-runtime").commitLocalUpdate(
              this.__environment,
              function (t) {
                var o,
                  a,
                  i =
                    (o = t.get(e)) == null
                      ? void 0
                      : o.getOrCreateLinkedRecord("client:" + e + ":" + n, r);
                i != null &&
                  (i.setValue(null, "user"),
                  (a = t.get(e)) == null || a.setLinkedRecord(i, n));
              },
            );
          }),
          (n.updateRelayWhatsappRecords = function (t, n) {
            p(t);
            var e = "whatsapp_numbers_info",
              r = "XFBCTWAWhatsAppNumbersInfo",
              a = t == null ? void 0 : t.toString();
            (o("relay-runtime").commitLocalUpdate(
              this.__environment,
              function (t) {
                var o,
                  i,
                  l,
                  s =
                    (o =
                      (i = t.get(a)) == null
                        ? void 0
                        : i.getLinkedRecords(e)) != null
                      ? o
                      : [],
                  u = t
                    .getRoot()
                    .getOrCreateLinkedRecord(
                      "client:" + a + ":" + e + ":" + s.length,
                      r,
                    );
                (Object.entries(n).map(function (e) {
                  var t = e[0],
                    n = e[1];
                  u == null || u.setValue(n, t);
                }),
                  s.push(u),
                  (l = t.get(a)) == null || l.setLinkedRecords(s, e));
              },
            ),
              this.__fetchQuery([a], [e], !0));
          }),
          (n.refetchPage = function (t) {
            this.__fetchQuery(t, [], !0);
          }),
          (n.getCallPromptPageRef = function (t, n) {
            return o(
              "AdsPageStoreSourceServerQuery",
            ).readCachedCallPromptPageRef(this.__environment, t, n);
          }),
          (n.__getCached = function (t, n) {
            var e = this;
            t.forEach(function (e) {
              p(e);
            });
            var a = t.map(function (e) {
                return e == null ? void 0 : e.toString();
              }),
              i = this.__environment.getStore().getSource(),
              l = a.map(function (t) {
                var n = i.get(t);
                return n != null &&
                  o("relay-runtime").Record.getType(n) !== "Page"
                  ? { key: t, value: u }
                  : {
                      key: t,
                      value: r("readClientFragment")(
                        e.__environment,
                        o("AdsPageStoreSourceServerQuery")
                          .AdsPageStoreSourceServerQuery,
                        d,
                        { ids: [t] },
                        {},
                        t,
                        function (e) {
                          return e == null ? void 0 : e.basepage_spec;
                        },
                      ),
                    };
              });
            return l;
          }),
          t
        );
      })(r("ReverseInteropStoreSourceBase"));
    function p(e) {
      (e === null || typeof e == "number" || e === "0" || e === "") &&
        r("FBLogger")("relay_ads_manager").warn(
          "Invalid page id value, got %s",
          e,
        );
    }
    l.default = m;
  },
  98,
);
