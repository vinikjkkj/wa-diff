__d(
  "WAWebContactsAndGroupsNameLetter",
  [
    "WAWebAlphaRegex",
    "WAWebBusinessProfileTypes",
    "WAWebContactComparator",
    "WAWebContactGetters",
    "WAWebFrontendContactGetters",
    "WAWebL10N",
    "WAWebL10NRemoveAccents",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "#",
      s = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ"),
      u = Array.from(
        "\xC4\xD6\xDC\xC5\xD1\xC7\u015E\u011E\u0130\u0141\u0104\u0106\u0118\u0143\xD3\u015A\u0179\u017B\u010C\u0158\u0160\u017D\u011A\u016E\u010E\u0164\u0147\u0150\u0170\xC6\xD8\xD0\xDE\xC0\xC1\xC2\xC3\xC8\xC9\xCA\xCB\xCC\xCD\xCE\xCF\xD2\xD4\xD5\xD9\xDA\xDB\xDD\u0110\u0152",
      ),
      c = { da: "\xC6\xD8", nb: "\xC6\xD8", nn: "\xC6\xD8", no: "\xC6\xD8" },
      d = {
        ar: "\u0627\u0628\u062A\u062B\u062C\u062D\u062E\u062F\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063A\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u0648\u064A",
        be: "\u0410\u0411\u0412\u0413\u0414\u0415\u0401\u0416\u0417\u0406\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u040E\u0424\u0425\u0426\u0427\u0428\u042B\u042C\u042D\u042E\u042F",
        bg: "\u0410\u0411\u0412\u0413\u0414\u0415\u0416\u0417\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042A\u042C\u042E\u042F",
        el: "\u0391\u0392\u0393\u0394\u0395\u0396\u0397\u0398\u0399\u039A\u039B\u039C\u039D\u039E\u039F\u03A0\u03A1\u03A3\u03A4\u03A5\u03A6\u03A7\u03A8\u03A9",
        fa: "\u0627\u0628\u067E\u062A\u062B\u062C\u0686\u062D\u062E\u062F\u0630\u0631\u0632\u0698\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063A\u0641\u0642\u06A9\u06AF\u0644\u0645\u0646\u0648\u0647\u06CC",
        he: "\u05D0\u05D1\u05D2\u05D3\u05D4\u05D5\u05D6\u05D7\u05D8\u05D9\u05DB\u05DC\u05DE\u05E0\u05E1\u05E2\u05E4\u05E6\u05E7\u05E8\u05E9\u05EA",
        iw: "\u05D0\u05D1\u05D2\u05D3\u05D4\u05D5\u05D6\u05D7\u05D8\u05D9\u05DB\u05DC\u05DE\u05E0\u05E1\u05E2\u05E4\u05E6\u05E7\u05E8\u05E9\u05EA",
        kk: "\u0410\u04D8\u0411\u0412\u0413\u0492\u0414\u0415\u0401\u0416\u0417\u0418\u0419\u041A\u049A\u041B\u041C\u041D\u04A2\u041E\u04E8\u041F\u0420\u0421\u0422\u0423\u04B0\u04AE\u0424\u0425\u04BA\u0426\u0427\u0428\u0429\u042A\u042B\u0406\u042C\u042D\u042E\u042F",
        mk: "\u0410\u0411\u0412\u0413\u0414\u0403\u0415\u0416\u0417\u0405\u0418\u0408\u041A\u041B\u0409\u041C\u041D\u040A\u041E\u041F\u0420\u0421\u0422\u040C\u0423\u0424\u0425\u0426\u0427\u040F\u0428",
        ru: "\u0410\u0411\u0412\u0413\u0414\u0415\u0401\u0416\u0417\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042A\u042B\u042C\u042D\u042E\u042F",
        sr: "\u0410\u0411\u0412\u0413\u0414\u0402\u0415\u0416\u0417\u0418\u0408\u041A\u041B\u0409\u041C\u041D\u040A\u041E\u041F\u0420\u0421\u0422\u040B\u0423\u0424\u0425\u0426\u0427\u040F\u0428",
        uk: "\u0410\u0411\u0412\u0413\u0490\u0414\u0415\u0404\u0416\u0417\u0418\u0406\u0407\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042C\u042E\u042F",
      },
      m = {
        ar: {
          ک: "\u0643",
          ی: "\u064A",
          پ: "\u0628",
          چ: "\u062C",
          ژ: "\u0632",
          گ: "\u0643",
        },
        be: { И: "\u0406", Щ: "\u0428" },
        bg: { Ы: "\u0418", Э: "\u0415", І: "\u0418", Є: "\u0415" },
        fa: { ك: "\u06A9", ي: "\u06CC" },
        ru: { І: "\u0418", Ї: "\u0418", Є: "\u0415" },
        uk: { Э: "\u0415", Ы: "\u0418" },
      },
      p =
        /^(?:[A-Za-z\xAA\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02B8\u02E0-\u02E4\u1D00-\u1D25\u1D2C-\u1D5C\u1D62-\u1D65\u1D6B-\u1D77\u1D79-\u1DBE\u1E00-\u1EFF\u2071\u207F\u2090-\u209C\u212A\u212B\u2132\u214E\u2160-\u2188\u2C60-\u2C7F\uA722-\uA787\uA78B-\uA7DC\uA7F1-\uA7FF\uAB30-\uAB5A\uAB5C-\uAB64\uAB66-\uAB69\uFB00-\uFB06\uFF21-\uFF3A\uFF41-\uFF5A]|\uD801[\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A])/,
      _ =
        /(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDEFA-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC00-\uDC02\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC82\uDCB0-\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD34\uDD45\uDD46\uDD73\uDD80-\uDD82\uDDB3-\uDDC0\uDDC9-\uDDCC\uDDCE\uDDCF\uDE2C-\uDE37\uDE3E\uDE41\uDEDF-\uDEEA\uDF00-\uDF03\uDF3B\uDF3C\uDF3E-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF57\uDF62\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDFB8-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD0\uDFD2\uDFE1\uDFE2]|\uD805[\uDC35-\uDC46\uDC5E\uDCB0-\uDCC3\uDDAF-\uDDB5\uDDB8-\uDDC0\uDDDC\uDDDD\uDE30-\uDE40\uDEAB-\uDEB7\uDF1D-\uDF2B]|\uD806[\uDC2C-\uDC3A\uDD30-\uDD35\uDD37\uDD38\uDD3B-\uDD3E\uDD40\uDD42\uDD43\uDDD1-\uDDD7\uDDDA-\uDDE0\uDDE4\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE3E\uDE47\uDE51-\uDE5B\uDE8A-\uDE99\uDF60-\uDF67]|\uD807[\uDC2F-\uDC36\uDC38-\uDC3F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD8A-\uDD8E\uDD90\uDD91\uDD93-\uDD97\uDEF3-\uDEF6\uDF00\uDF01\uDF03\uDF34-\uDF3A\uDF3E-\uDF42\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF51-\uDF87\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uDB40[\uDD00-\uDDEF])/g,
      f = /^[^0-9]+$/,
      g = null;
    function h(e) {
      var t = x(),
        n = Array.from(e != null ? e : []).filter(function (e) {
          return !t.letters.includes(e);
        });
      return n.length === 0 ? t.letters : [].concat(t.letters, n).sort(D(t));
    }
    function y(e) {
      return k(E(e));
    }
    function C() {
      return x().locale;
    }
    function b(t) {
      var n = x(),
        r = t.toLocaleUpperCase(n.locale);
      return n.letters.includes(r) || p.test(r) ? r : e;
    }
    function v(e) {
      var t = L();
      return e
        .map(function (e) {
          return { contact: e, key: S(e) };
        })
        .sort(function (e, n) {
          return (
            t(e.key, n.key) ||
            o("WAWebContactComparator").ContactComparator(e.contact, n.contact)
          );
        })
        .map(function (e) {
          var t = e.contact;
          return t;
        });
    }
    function S(e) {
      return { letter: y(e), name: E(e) };
    }
    function R(e) {
      return { letter: k(e), name: e };
    }
    function L() {
      var e = x(),
        t = D(e),
        n = [],
        r = new Map(),
        o = function (o) {
          if (!r.has(o)) {
            var e = b(o);
            n.includes(e) || (n.push(e), n.sort(t), r.clear());
          }
        },
        a = function (t) {
          var e = r.get(t);
          if (e != null) return e;
          var o = n.indexOf(b(t));
          return (r.set(t, o), o);
        };
      return function (t, n) {
        if (t.letter !== n.letter) {
          (o(t.letter), o(n.letter));
          var r = a(t.letter) - a(n.letter);
          if (r !== 0) return r;
        }
        return e.collator.compare(t.name, n.name);
      };
    }
    function E(e) {
      var t,
        n = o("WAWebContactGetters").getVerifiedLevel(e),
        r =
          n === o("WAWebBusinessProfileTypes").VERIFIED_LEVEL.HIGH ||
          n === o("WAWebBusinessProfileTypes").VERIFIED_LEVEL.LOW;
      return (t = [
        o("WAWebContactGetters").getName(e),
        o("WAWebFrontendContactGetters").getShownMemberName(e),
        r ? o("WAWebContactGetters").getVerifiedName(e) : null,
        o("WAWebContactGetters").getNotifyName(e),
      ].find(function (e) {
        return e != null && e !== "";
      })) != null
        ? t
        : "";
    }
    function k(t) {
      var n = x(),
        o = t.toLocaleLowerCase(n.locale),
        a = r("WAWebAlphaRegex").exec(o);
      if (a == null || (a.index !== 0 && !f.test(o.slice(a.index)))) return e;
      var i = a[0],
        l = n.indexLetters.get(i);
      return (
        l == null && ((l = I(i, n)), n.indexLetters.set(i, l)),
        l === e ? l : l.toLocaleLowerCase(n.locale)
      );
    }
    function I(t, n) {
      var r,
        o,
        a,
        i,
        l,
        s = t.toLocaleUpperCase(n.locale);
      if (p.test(t)) return T(s, n);
      var u = (r = (o = m[n.language]) == null ? void 0 : o[s]) != null ? r : s,
        c = u.normalize("NFD").replace(_, "");
      return (a =
        (i =
          (l = n.nativeLetters.find(function (e) {
            return e === u;
          })) != null
            ? l
            : n.nativeLetters.find(function (e) {
                return n.collator.compare(e, u) === 0;
              })) != null
          ? i
          : n.nativeLetters.find(function (e) {
              return e === c;
            })) != null
        ? a
        : e;
    }
    function T(t, n) {
      var r,
        a = o("WAWebL10NRemoveAccents").removeAccents(t).toUpperCase(),
        i = a.charAt(0);
      if (!s.includes(i)) return e;
      if (n.collator.compare(t, a) === 0) {
        var l;
        return (l = s.find(function (e) {
          return n.collator.compare(e, i) === 0;
        })) != null
          ? l
          : i;
      }
      return (r = [].concat(s, n.latinExtras).find(function (e) {
        return n.collator.compare(e, t) === 0;
      })) != null
        ? r
        : t;
    }
    function D(t) {
      var n = function (r) {
        return r === e ? 2 : t.nativeLetters.includes(r) ? 0 : 1;
      };
      return function (e, r) {
        var o = n(e);
        return (
          o - n(r) ||
          (o === 0
            ? t.nativeLetters.indexOf(e) - t.nativeLetters.indexOf(r)
            : t.collator.compare(e, r))
        );
      };
    }
    function x() {
      var t,
        n,
        o = r("WAWebL10N").getFullLocale(),
        a = g;
      if (a != null && a.locale === o) return a;
      var i = r("WAWebL10N").getLanguage().toLowerCase(),
        l = Array.from((t = d[i]) != null ? t : ""),
        m = {
          collator: new Intl.Collator(o, { sensitivity: "base" }),
          indexLetters: new Map(),
          language: i,
          latinExtras: [].concat(Array.from((n = c[i]) != null ? n : ""), u),
          letters: [].concat(l, s, [e]),
          locale: o,
          nativeLetters: l,
        };
      return ((g = m), m);
    }
    ((l.getIndexLetters = h),
      (l.getContactsAndGroupsLetter = y),
      (l.getIndexLocale = C),
      (l.getJumpLetter = b),
      (l.sortContactsByLetter = v),
      (l.getContactNameKey = S),
      (l.getNameKey = R),
      (l.createNameKeyComparator = L));
  },
  98,
);
