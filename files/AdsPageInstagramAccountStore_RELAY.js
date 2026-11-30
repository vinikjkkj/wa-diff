__d(
  "AdsPageInstagramAccountStore_RELAY",
  [
    "AdsLoadStateUtils_LEGACY",
    "AdsManagerBasePageSpecUtils",
    "AdsManagerRelayEnvironment",
    "AdsPageInstagramAccountStoreSource",
    "AdsPageInstagramAccountStoreSourceServerQuery.graphql",
    "AdsUEditorAdgroupSetBackedThreadsAccountAction",
    "ReverseInteropStoreBase",
    "adsCreateStoreThunkSelector",
    "createAndUsePBTA",
    "isTruthy",
    "memoize",
    "promiseDone",
    "relay-runtime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "AdsPageInstagramAccountStore.DATA_UPDATED",
      s = {
        id: null,
        id_v2: null,
        has_profile_pic: null,
        legacy_instagram_user_id: null,
        is_authorized_for_political: null,
        is_professional_account: null,
        is_private: null,
        is_business: !0,
        is_published: null,
        profile_picture_url: null,
        user_id: null,
        username: null,
        is_shopping_onsite_checkout_enabled: null,
        shopping_review_status: null,
        date_joined: null,
        eimu_id: null,
        has_create_ads_access: null,
        threads_user_id: null,
        threads_user_profile_pic: null,
        mini_shop_storefront: null,
      },
      u = {
        id: null,
        id_v2: null,
        has_profile_pic: null,
        legacy_instagram_user_id: null,
        is_authorized_for_political: null,
        is_professional_account: null,
        is_private: null,
        is_business: !0,
        is_published: null,
        profile_picture_url: null,
        user_id: null,
        username: null,
        is_shopping_onsite_checkout_enabled: null,
        shopping_review_status: null,
        eimu_id: null,
        has_create_ads_access: null,
      },
      c = {
        id: null,
        instagram_accounts: { data: [s] },
        loadState: "LOADED",
        page_backed_instagram_accounts: { data: [u] },
        page_backed_threads_accounts: {
          data: { threads_user_id: null, threads_user_profile_pic: null },
        },
      },
      d = new Set([
        "success_with_accounts",
        "success_without_accounts",
        "superseded",
      ]),
      m = (function (t) {
        function n() {
          var n,
            a = new (r("AdsPageInstagramAccountStoreSource"))();
          return (
            (n =
              t.call(this, a, e, {
                nameDataUpdatedDispatch: function (t) {
                  return function (n, r) {
                    t(n, r);
                  };
                },
                batchSize: o("AdsManagerBasePageSpecUtils")
                  .PAGES_QUERY_BIG_BATCH_SIZE,
              }) || this),
            (n.$AdsPageInstagramAccountStore_RELAY$p_1 = new Map()),
            (n.fluxGetSelector = r("memoize")(function () {
              return r("adsCreateStoreThunkSelector")(p, function (e) {
                return p.get(e);
              });
            })),
            (n.fluxGetAllSelector = r("memoize")(function () {
              return r("adsCreateStoreThunkSelector")(p, function (e) {
                return p.getAll(e);
              });
            })),
            (n.$AdsPageInstagramAccountStore_RELAY$p_2 = a),
            n
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.refetchPageInstagramAccount = function (n) {
            var e = this,
              r = this.__reverseInteropHandler.getLoadedKeysAndFields().get(n),
              o = this.$AdsPageInstagramAccountStore_RELAY$p_1.get(n),
              a = r != null ? Array.from(r) : o == null ? void 0 : o.fields;
            if (a == null) return Promise.resolve({ status: "not_started" });
            var i =
                this.$AdsPageInstagramAccountStore_RELAY$p_2.registerPageRefetchOutcomeWaiter(
                  n,
                ),
              l = i.generation,
              s = i.promise;
            this.$AdsPageInstagramAccountStore_RELAY$p_1.set(n, {
              fields: a,
              generation: l,
            });
            try {
              r != null
                ? t.prototype.refetchKeys.call(this, [n])
                : (this.$AdsPageInstagramAccountStore_RELAY$p_2.refetch([n]),
                  this.$AdsPageInstagramAccountStore_RELAY$p_2.createLoadingRecordsInRelayStore(
                    [n],
                  ),
                  this.$AdsPageInstagramAccountStore_RELAY$p_2.load([n], a, {
                    isRefetch: !0,
                  }));
            } catch (e) {
              (r != null &&
                this.__reverseInteropHandler.addKeysAndFieldsToLoadedKeysAndFields(
                  [n],
                  Array.from(r),
                ),
                this.$AdsPageInstagramAccountStore_RELAY$p_2.failPageRefetchOutcomeWaiter(
                  n,
                  l,
                ));
            }
            return s.then(function (t) {
              var r;
              return (
                ((r = e.$AdsPageInstagramAccountStore_RELAY$p_1.get(n)) == null
                  ? void 0
                  : r.generation) === l &&
                  e.$AdsPageInstagramAccountStore_RELAY$p_1.delete(n),
                t
              );
            });
          }),
          (a.get = function (t) {
            var e = this.getSingleValue(t, c);
            return o("AdsLoadStateUtils_LEGACY").fromLoadObject(e);
          }),
          (a.getAsync = async function (t) {
            var e = this.getSingleValue(t, c);
            if (e.isDone() && e.hasValueWithoutError()) {
              var n = e.getValueEnforcing();
              if (n != null) return n;
            }
            var a = { ids: [t], skip_ibta: !1 };
            await o("relay-runtime")
              .fetchQuery(
                r("AdsManagerRelayEnvironment"),
                r("AdsPageInstagramAccountStoreSourceServerQuery.graphql"),
                a,
              )
              .toPromise();
            var i = this.getSingleValue(t, c);
            if (i.isDone() && i.hasValueWithoutError()) {
              var l = i.getValueEnforcing();
              if (l != null) return l;
            }
            return null;
          }),
          (a.getAll = function (t) {
            var e = this.getAllImpl(t),
              n = new Map();
            return (
              e.forEach(function (e, t) {
                n.set(t, o("AdsLoadStateUtils_LEGACY").fromLoadObject(e));
              }),
              n
            );
          }),
          (a.createAndUsePBTAActionDispatch = function (t, n, a) {
            var e = this,
              l = this.getSingleValue(t, c);
            if (
              !(!l.isDone() || l.isUpdating()) &&
              l.isDone() &&
              l.hasValueWithoutError()
            ) {
              var s,
                u =
                  (s = l.getValue()) == null ||
                  (s = s.page_backed_threads_accounts) == null
                    ? void 0
                    : s.data.threads_user_id;
              if (r("isTruthy")(u)) {
                r("AdsUEditorAdgroupSetBackedThreadsAccountAction").dispatch(
                  {
                    hostID: n,
                    threadsUserID: u,
                    adgroupIDs: a,
                    instagramAccountV2ID: "",
                  },
                  {
                    line: "278",
                    module: "AdsPageInstagramAccountStore_RELAY.js",
                    moduleID: i.id,
                  },
                );
                return;
              }
              this.setCachedValue(t, l.updating(), c);
              var m = function () {
                return e.$AdsPageInstagramAccountStore_RELAY$p_3(t, l);
              };
              o("createAndUsePBTA").createAndUsePBTA(
                t,
                n,
                a,
                function () {
                  r("promiseDone")(
                    e.refetchPageInstagramAccount(t).then(function (e) {
                      d.has(e.status) || m();
                    }, m),
                  );
                },
                m,
              );
            }
          }),
          (a.$AdsPageInstagramAccountStore_RELAY$p_3 = function (t, n) {
            (this.setCachedValue(t, n, c), this.__dispatchDataUpdatedAction());
          }),
          n
        );
      })(r("ReverseInteropStoreBase"));
    m.__moduleID = i.id;
    var p = new m(),
      _ = p;
    l.default = _;
  },
  98,
);
