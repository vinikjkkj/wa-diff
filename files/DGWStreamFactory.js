__d(
  "DGWStreamFactory",
  ["DGWStreamGroupHandler", "uuidv4"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "realtime",
      s = 1e4,
      u = null,
      c = (function () {
        function t(e) {
          ((this.$1 = e), (this.$2 = {}));
        }
        t.get = function (n) {
          return (u == null && (u = new t(n)), u);
        };
        var n = t.prototype;
        return (
          (n.$3 = function (t) {
            this.$2[t] = {
              dgwStreamGroup: null,
              activeStreamCount: 0,
              retired: !1,
              multiStreamGroupLoggingId: null,
              multiStreamGroupPriorStreamCountGuess: 0,
              authType: null,
            };
          }),
          (n.refreshStreamGroup = function (t) {
            var e = this.$2[t];
            (this.$3(t), e != null && ((e.retired = !0), this.$4(e)));
          }),
          (n.$4 = function (t) {
            if (t.retired && t.activeStreamCount === 0) {
              var e = t.dgwStreamGroup;
              ((t.dgwStreamGroup = null), e == null || e.close());
            }
          }),
          (n.$5 = function (t) {
            var e = t.overrideUrl,
              n = t.serviceId;
            return e != null ? n + ":" + e : n;
          }),
          (n.getStreamGroupLoggingId = function (n) {
            var t;
            return (
              n === void 0 && (n = null),
              (t = this.$2[n != null ? n : e]) == null
                ? void 0
                : t.multiStreamGroupLoggingId
            );
          }),
          (n.guessStreamGroupPriorStreamCount = function (n) {
            var t;
            return (
              n === void 0 && (n = null),
              ((t = this.$2[n != null ? n : e]) == null
                ? void 0
                : t.multiStreamGroupPriorStreamCountGuess) || 0
            );
          }),
          (n.establishStream = async function (n, o, a) {
            var t = this,
              i = a.serviceId == null ? e : a.serviceId,
              l = this.$5({ serviceId: i, overrideUrl: a.overrideUrl }),
              u = this.$2[l],
              c = u == null ? void 0 : u.dgwStreamGroup,
              d = u == null ? void 0 : u.authType,
              m = a.authType,
              p = c != null && d !== m;
            if (c == null || !c.canCreateGroupedStream() || p) {
              var _ = {
                deviceId: a.deviceId,
                serviceId: i,
                disableFalcoLogging: a.disableFalcoLogging,
                streamGroupAppHeaders: { "stream-group": "group1" },
                authToken: a.authToken,
                authType: a.authType,
              };
              (a.overrideUrl != null && (_.overrideUrl = a.overrideUrl),
                (_.keepAliveMs = s),
                this.$1.get_log_dgw_streamgroup() &&
                  (_.loggingId = r("uuidv4")()));
              try {
                ((c = this.$1.dgw_client_factory().createStreamGroup(
                  new (r("DGWStreamGroupHandler"))(
                    function () {
                      var e;
                      ((e = t.$2[l]) == null ? void 0 : e.dgwStreamGroup) ===
                        c && t.$3(l);
                    },
                    function () {
                      var e;
                      ((e = t.$2[l]) == null ? void 0 : e.dgwStreamGroup) ===
                        c && t.$3(l);
                    },
                    function () {
                      var e;
                      ((e = t.$2[l]) == null ? void 0 : e.dgwStreamGroup) ===
                        c && t.$3(l);
                    },
                  ),
                  _,
                )),
                  (this.$2[l] = {
                    dgwStreamGroup: c,
                    activeStreamCount: 0,
                    retired: !1,
                    multiStreamGroupLoggingId: _.loggingId,
                    multiStreamGroupPriorStreamCountGuess: 0,
                    authType: a.authType,
                  }));
              } catch (e) {
                return Promise.reject(e);
              }
            }
            this.$2[l].multiStreamGroupPriorStreamCountGuess++;
            var f = this.$2[l];
            f.activeStreamCount++;
            var g = !1,
              h = function () {
                g || ((g = !0), f.activeStreamCount--, t.$4(f));
              };
            try {
              return await c.establishStream(
                {
                  loggingId: a.loggingId,
                  disableFalcoLogging: a.disableFalcoLogging,
                  groupedStreamHeaders: n,
                },
                {
                  onClose: function (t) {
                    (h(), o.onClose(t));
                  },
                  onError: function (t) {
                    (h(), o.onError(t));
                  },
                  onDataReceived: function (t) {
                    return o.onDataReceived(t);
                  },
                  onStreamMustDrain: function (t, n) {
                    return o.onStreamMustDrain(t, n);
                  },
                  onServerHasFinishedSendingData: function (t) {
                    return o.onServerHasFinishedSendingData(t);
                  },
                },
              );
            } catch (e) {
              throw (h(), e);
            }
          }),
          t
        );
      })();
    l.default = c;
  },
  98,
);
