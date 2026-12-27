__d(
  "PageCreationNameChecker",
  ["EmojiRenderer", "PageNameCheckerErrorMessages"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 75,
      s = 2,
      u = 20,
      c = 4,
      d = {
        NO_ERROR: 0,
        EMOTIONAL_CHARS: 3,
        SYMBOL: 5,
        SOFT_BLACKLIST: 7,
        START_WITH_PUNCTUATION: 11,
        PARANTHESIS: 12,
        NAME_TOO_LONG: 103,
        NAME_TOO_MANY_WORDS: 107,
        TOO_MANY_COMMAS: 101,
        CONTAINS_JS: 105,
        NAME_TOO_SHORT: 106,
        CONTAINS_FACEBOOK_WORDING: 111,
      },
      m = (function () {
        function t(e) {
          ((this.$1 = e), (this.$2 = e), (this.$3 = d.NO_ERROR));
        }
        var n = t.prototype;
        return (
          (n.$4 = function () {
            this.$1 &&
              (this.$2.length > e
                ? this.$5(d.NAME_TOO_LONG)
                : this.$2.length < s && this.$5(d.NAME_TOO_SHORT));
          }),
          (n.$6 = function () {
            if (this.$1) {
              var e = this.$1.split(/[\s]+/);
              e.length > u && this.$5(d.NAME_TOO_MANY_WORDS);
            }
          }),
          (n.$7 = function () {
            var e = this.$1.toLowerCase(),
              t = e.search(/faceb(o|0)(o|0)k/g);
            t >= 0 && this.$5(d.CONTAINS_FACEBOOK_WORDING);
          }),
          (n.$8 = function () {
            var e = new RegExp(
                "^[.,/#!%^&\\*;:{}\\[\\]=\\-`~()@<>?|\u3002\uFF1F\uFF01\uFF0C\u3001\uFF1B\uFF1A\u300C\u300D\u300E\u300F\u2018\u2019\u201C\u201D\uFF08\uFF09\u3014\u3015\u3010\u3011\u2014\u2026\u2013\uFF0E\u300A\u300B\u3008(\\s)*]+",
                "g",
              ),
              t = this.$2.replace(e, "");
            t !== this.$2 &&
              (this.$5(d.START_WITH_PUNCTUATION), (this.$2 = t.trim()));
          }),
          (n.$9 = function () {
            if (o("EmojiRenderer").containsEmoji(this.$2)) {
              var e = o("EmojiRenderer")
                .render(this.$1, function (e) {
                  return "";
                })
                .join("");
              (this.$5(d.EMOTIONAL_CHARS), (this.$2 = e));
            }
          }),
          (n.$10 = function () {
            var e = /\(([^)]+)\)/g,
              t = this.$2.match(e);
            if (t)
              if ((this.$5(d.PARANTHESIS), t.length >= 2))
                this.$2 = this.$2.replace(e, "");
              else {
                var n = t[0];
                this.$2 = this.$2.replace(
                  e,
                  " - " + n.substring(1, n.length - 1),
                );
              }
          }),
          (n.$11 = function () {
            var e =
                /(^|(\s)+)(\-|\[|\()*(the)*(\s)*official(\s)*(page)?(\s)*(of)?(\s)*(\-|\]|\))*/gi,
              t = this.$2.replace(e, "");
            if (t !== this.$2) {
              var n = /(\s)*page$/gi;
              ((t = t.replace(n, "")),
                this.$5(d.SOFT_BLACKLIST),
                (this.$2 = t.trim()));
            }
          }),
          (n.$12 = function () {
            var e = new RegExp("[,]{" + (c + 1) + "}", "g"),
              t = this.$2.replace(e, "");
            t !== this.$2 && this.$5(d.TOO_MANY_COMMAS);
          }),
          (n.$13 = function () {
            var e = this.$2.toLowerCase().includes("javascript:");
            e && this.$5(d.CONTAINS_JS);
          }),
          (n.$14 = function () {
            var e = this.$2.replace(/-{2,}/g, "-");
            ((e = e.replace(/([a-zA-Z]+)\u00B4(s)/g, "$1's")),
              (e = e.replace(/<3((\s)*<3)*/g, "")),
              (e = e.replace(/\s+@\s+/g, " at ")),
              (e = e.replace(/\u2113/g, "l")),
              (e = e.replace(/\u00A2/g, "c")),
              (e = e.replace(/\u2202/g, "d")),
              (e = e.replace(/\u00B0{2,}/g, "")),
              (e = e.replace(/\u00B0(\s+|$)/g, "")),
              (e = e.replace(/\u00B0([^CF])/g, "$1")),
              (e = e.replace(/^\s*(\.|\u2026)+/g, "")),
              (e = e.replace(/(\.{2,}|(\u2026))+/g, ".")),
              (e = e.replace(/!+$/, "")),
              (e = e.replace(/\s*\?{2,}/g, "?")),
              (e = e.replace(/\s*\u00BF{2,}/g, "\xBF")),
              (e = e.replace(/\u00A0/g, " ")),
              (e = e.replace(/\u200B/g, "")),
              e !== this.$2 && (this.$5(d.SYMBOL), (this.$2 = e)));
          }),
          (n.$5 = function (t) {
            this.$3 = Math.max(t, this.$3);
          }),
          (n.checkPageName = function () {
            (this.$4(),
              this.$6(),
              this.$7(),
              this.$9(),
              this.$8(),
              this.$10(),
              this.$11(),
              this.$12(),
              this.$13(),
              this.$14());
          }),
          (n.getErrorMessage = function () {
            switch (this.$3) {
              case d.NO_ERROR:
                return "";
              case d.CONTAINS_FACEBOOK_WORDING:
                return o("PageNameCheckerErrorMessages").name_contains_facebook(
                  this.$1,
                );
              case d.NAME_TOO_LONG:
                return o("PageNameCheckerErrorMessages").name_too_long(
                  this.$1,
                  e,
                );
              case d.NAME_TOO_MANY_WORDS:
                return o("PageNameCheckerErrorMessages").name_too_many_words(
                  this.$1,
                  u,
                );
              case d.TOO_MANY_COMMAS:
              case d.CONTAINS_JS:
                return o(
                  "PageNameCheckerErrorMessages",
                ).generic_review_guidelines(this.$1);
              default:
                return this.$2 && this.$2 !== this.$1
                  ? o("PageNameCheckerErrorMessages").suggest_name(
                      this.$1,
                      this.$2,
                    )
                  : o(
                      "PageNameCheckerErrorMessages",
                    ).suggest_name_with_unoffical_prefix(this.$1);
            }
          }),
          t
        );
      })();
    l.default = m;
  },
  98,
);
