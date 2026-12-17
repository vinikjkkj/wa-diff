__d(
  "WAWebUserPrefsIndexedDBStorage",
  [
    "InsecureRandom",
    "WALogger",
    "WAWebApiUserPrefs",
    "WAWebCurrentUser",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsPostProcessors",
    "WAWebUserPrefsPreProcessors",
    "WAWebUserPrefsStorageUtils",
    "compactMap",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g;
    async function h(t) {
      try {
        await o("WAWebApiUserPrefs").createOrReplaceUserPref(t);
      } catch (n) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "userPrefsIdb: insert failed for '",
              "': ",
              "",
            ])),
          t.key,
          n,
        );
      }
    }
    async function y(e) {
      try {
        await o("WAWebApiUserPrefs").removeUserPref(e);
      } catch (t) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "userPrefsIdb: remove failed for '",
              "': ",
              "",
            ])),
          e,
          t,
        );
      }
    }
    async function C() {
      try {
        await o("WAWebApiUserPrefs").clearUserPrefs();
      } catch (e) {
        o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "userPrefsIdb: clear failed: ",
              "",
            ])),
          e,
        );
      }
    }
    async function b(e) {
      try {
        await o("WAWebApiUserPrefs").bulkCreateOrReplaceUserPrefs(e);
      } catch (e) {
        o("WALogger").WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "userPrefsIdb: bulk insert failed: ",
              "",
            ])),
          e,
        );
      }
    }
    function v(e) {
      var t = e;
      return (
        Object.values(o("WAWebUserPrefsKeys").HASHED_KEYS).some(function (t) {
          return t === e;
        }) && (t = o("WAWebUserPrefsStorageUtils").hashUserPrefKey(e)),
        t
      );
    }
    var S = (function () {
        function e() {
          ((this.loadedUserPrefs = null),
            (this.myInstanceId = r("InsecureRandom")
              .random()
              .toString(36)
              .substr(2, 5)),
            (this.$1 = null));
        }
        var t = e.prototype;
        return (
          (t.setSyncCallback = function (t) {
            this.$1 = t;
          }),
          (t.applySyncSet = function (t, n) {
            this.loadedUserPrefs != null && (this.loadedUserPrefs[t] = n);
          }),
          (t.applyCommittedSet = function (t, n) {
            var e,
              r = v(t);
            if (r != null) {
              var a = o("WAWebUserPrefsPreProcessors").preProcessUserPref(t, n);
              (this.applySyncSet(r, a),
                (e = this.$1) == null ||
                  e.call(this, { action: "set", key: r, value: a }));
            }
          }),
          (t.applySyncRemove = function (t) {
            this.loadedUserPrefs != null && delete this.loadedUserPrefs[t];
          }),
          (t.applySyncClear = function () {
            this.loadedUserPrefs != null && (this.loadedUserPrefs = {});
          }),
          (t.init = function () {
            var e = this;
            return (
              this.$2 == null &&
                (this.$2 = o("WAWebApiUserPrefs")
                  .allUserPrefsIdb()
                  .then(function (t) {
                    var n = Object.fromEntries(
                      t.map(function (e) {
                        var t = e.key,
                          n = e.value;
                        return [t, n];
                      }),
                    );
                    e.loadedUserPrefs = n;
                  })),
              this.$2
            );
          }),
          (t.set = async function (t, n) {
            var e,
              a = v(t);
            if (a != null) {
              this.loadedUserPrefs == null &&
                (o("WALogger")
                  .WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "UserPrefsIndexedDBStorage: set(",
                        ") called before init",
                      ])),
                    t,
                  )
                  .sendLogs("userprefs-idb-set-before-init"),
                await this.init());
              var i = r("nullthrows")(this.loadedUserPrefs),
                l = o("WAWebUserPrefsPreProcessors").preProcessUserPref(t, n);
              ((i[a] = l),
                (e = this.$1) == null ||
                  e.call(this, { action: "set", key: a, value: l }),
                await h({ key: a, value: l }));
            }
          }),
          (t.setOrThrow = async function (t, n) {
            var e = v(t);
            e != null &&
              (this.loadedUserPrefs == null &&
                (o("WALogger")
                  .WARN(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "UserPrefsIndexedDBStorage: setOrThrow(",
                        ") called before init",
                      ])),
                    t,
                  )
                  .sendLogs("userprefs-idb-set-before-init"),
                await this.init()),
              await o("WAWebApiUserPrefs").createOrReplaceUserPref({
                key: e,
                value: o("WAWebUserPrefsPreProcessors").preProcessUserPref(
                  t,
                  n,
                ),
              }),
              this.applyCommittedSet(t, n));
          }),
          (t.get = function (t) {
            if (this.loadedUserPrefs == null)
              return (
                o("WALogger").ERROR(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "UserPrefsIndexedDBStorage: get(",
                      ") called before init",
                    ])),
                  t,
                ),
                o("WAWebCurrentUser").isEmployee() &&
                  o("WALogger")
                    .ERROR(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "UserPrefsIndexedDBStorage",
                        ])),
                    )
                    .sendLogs("userprefs-idb-get-before-init"),
                null
              );
            var e = this.loadedUserPrefs,
              n = v(t);
            if (n != null) {
              var r,
                a = n in e;
              if ((a && (r = e[n]), r == null)) return null;
              var i = o("WAWebUserPrefsPostProcessors").postProcessUserPref(
                t,
                r,
              );
              return i;
            }
          }),
          (t.remove = async function (t) {
            var e;
            this.loadedUserPrefs == null &&
              (o("WALogger")
                .WARN(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "UserPrefsIndexedDBStorage: remove(",
                      ") called before init.",
                    ])),
                  t,
                )
                .sendLogs("userprefs-idb-remove-before-init"),
              await this.init());
            var n = r("nullthrows")(this.loadedUserPrefs),
              a = v(t);
            a != null &&
              (delete n[a],
              (e = this.$1) == null ||
                e.call(this, { action: "remove", key: a }),
              await y(a));
          }),
          (t.removeOrThrow = async function (t) {
            var e,
              n = v(t);
            n != null &&
              (this.loadedUserPrefs == null && (await this.init()),
              await o("WAWebApiUserPrefs").removeUserPref(n),
              this.applySyncRemove(n),
              (e = this.$1) == null ||
                e.call(this, { action: "remove", key: n }));
          }),
          (t.clear = async function () {
            var e;
            ((this.loadedUserPrefs = {}),
              (e = this.$1) == null || e.call(this, { action: "clear" }),
              await C());
          }),
          (t.bulkSetItemsToIndexedDB = async function (t) {
            var e,
              n = r("compactMap")(t, function (e) {
                var t = v(e.key);
                if (t != null)
                  return {
                    key: t,
                    value: o("WAWebUserPrefsPreProcessors").preProcessUserPref(
                      e.key,
                      e.value,
                    ),
                  };
              });
            (await b(n),
              this.loadedUserPrefs == null &&
                (o("WALogger")
                  .WARN(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "userPrefsIdb: bulkSet called before init",
                      ])),
                  )
                  .sendLogs("userprefs-idb-bulk-set-before-init"),
                await this.init()));
            var a = r("nullthrows")(this.loadedUserPrefs);
            for (var i of n) {
              var l = i.key,
                s = i.value;
              a[l] = s;
            }
            (e = this.$1) == null ||
              e.call(this, { action: "bulkSet", entries: n });
          }),
          e
        );
      })(),
      R = new S();
    l.userPrefsIdb = R;
  },
  98,
);
