__d(
  "SecureMessageListener",
  ["SecurePostMessage", "URI", "err", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function () {
        function t(e, t) {
          var n = this;
          ((this.$3 = null),
            (this.$4 = null),
            (this.$5 = !1),
            (this.$1 = e),
            (this.$7 = t),
            (this.$6 = function (e) {
              n.run(e);
            }));
        }
        var n = t.prototype;
        return (
          (n.setEventHandler = function (t) {
            return ((this.$2 = t), this);
          }),
          (n.setSupportedOrigins = function (t) {
            return ((this.$3 = t), this);
          }),
          (n.setExpectedOpaqueSource = function (t) {
            return (
              (this.$4 =
                typeof t == "function"
                  ? t
                  : function () {
                      return t;
                    }),
              this
            );
          }),
          (n.skipOriginCheck_UNSAFE = function () {
            return ((this.$5 = !0), this);
          }),
          (n.beginListening = function () {
            return (this.$1.addEventListener("message", this.$6), this);
          }),
          (n.stopListening = function () {
            try {
              this.$1.removeEventListener("message", this.$6);
            } catch (t) {
              var e = r("getErrorSafe")(t);
              if (!(e instanceof TypeError)) throw e;
            }
            return this;
          }),
          (n.run = function (t) {
            var e = this.$4;
            if (e != null) {
              if (t.origin !== "null") return;
              var n = e();
              if (n == null || t.source !== n) return;
            } else if (this.$3 == null || this.$3.length === 0) {
              if (!this.$5 && t.origin !== this.$1.location.origin) return;
            } else if (!this.isSupportedOrigin(this.$3, t.origin)) return;
            if (this.$2) {
              var a = function (a) {
                if (e != null)
                  throw r("err")(
                    "Reply to an opaque frame using its MessagePort.",
                  );
                o("SecurePostMessage").sendMessageToSpecificOrigin(
                  t.source,
                  a,
                  t.origin,
                );
              };
              this.$2(t, a);
            }
          }),
          (n.isSupportedOrigin = function (n, o) {
            if (o.startsWith("chrome-extension://")) return n.includes(o);
            if (!new RegExp("^https://").test(o)) return !1;
            var t = new (e || (e = r("URI")))(o);
            return n.some(function (e) {
              return t.isSubdomainOfDomain(e);
            });
          }),
          t
        );
      })();
    l.default = s;
  },
  98,
);
