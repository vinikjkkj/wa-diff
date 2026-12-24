__d(
  "WAWebContactsAndGroupsLogging",
  [
    "PeopleTabInteractionFalcoEvent",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebContactsAndGroupsGlobalSearchMatch",
    "WAWebContactsAndGroupsSampleData",
    "WAWebFrontendChatGetters",
    "WAWebNoop",
    "WAWebPhoneNumberSearch",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "things_to_do:inventory",
      s = "join_requests_load_failed",
      u = 1e3,
      c = 100,
      d = "WAContactsAndGroupsOpenCount",
      m = 36e5,
      p = "recent",
      _ = 0,
      f = new Set(["no_results", "other_matches", "search_jump"]),
      g = {
        addedBy: "added_by",
        addedByDescending: "added_by_descending",
        detailsDescending: "details_descending",
        groupCount: "group_count",
        groupCountAscending: "group_count_ascending",
        groupsInCommon: "groups_in_common",
        groupsInCommonAscending: "groups_in_common_ascending",
        membersAscending: "members_ascending",
        nameAscending: "name",
        nameDescending: "name_descending",
        newestAscending: "newest_ascending",
        phoneDescending: "phone_descending",
        recentAscending: "recent_ascending",
        roleAscending: "role_ascending",
      },
      h = new Set([
        "page",
        "toolbar",
        "contacts",
        "groups",
        "communities",
        "chat",
      ]),
      y = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 1 / 0, name: "21_plus" },
      ],
      C = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 99, name: "21_99" },
        { max: 1 / 0, name: "100_plus" },
      ],
      b = [
        { max: 0, name: "0" },
        { max: 10, name: "1_10" },
        { max: 50, name: "11_50" },
        { max: 200, name: "51_200" },
        { max: 1e3, name: "201_1000" },
        { max: 1 / 0, name: "1001_plus" },
      ],
      v = [
        { max: 2, name: "1_2" },
        { max: 5, name: "3_5" },
        { max: 10, name: "6_10" },
        { max: 1 / 0, name: "11_plus" },
      ],
      S =
        /^(?:[\t-\r A-Za-z\xA0\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u052F\u0531-\u0556\u0559\u0560-\u0588\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u065F\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06EF\u06FA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07CA-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09F0\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A70-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u103F\u1050-\u108F\u109A-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u180B-\u180D\u180F\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F\u1AA7\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B4C\u1B6B-\u1B73\u1B80-\u1BAF\u1BBA-\u1BF3\u1C00-\u1C37\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2000-\u200A\u2028\u2029\u202F\u205F\u2071\u207F\u2090-\u209C\u20D0-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3000\u3005\u3006\u302A-\u302F\u3031-\u3035\u303B\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA672\uA674-\uA67D\uA67F-\uA6E5\uA6F0\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8E0-\uA8F7\uA8FB\uA8FD-\uA8FF\uA90A-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF\uA9E0-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABEA\uABEC\uABED\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE70-\uFE74\uFE76-\uFEFC\uFEFF\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD4A-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDEFA-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC70-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDD00-\uDD34\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE\uDDCF\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE80-\uDEB8\uDF00-\uDF1A\uDF1D-\uDF2B\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF60-\uDF67\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD2F]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF3]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD4E\uDE90-\uDEAE\uDEC0-\uDEEF]|\uD839[\uDCD0-\uDCEF\uDDD0-\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uDB40[\uDD00-\uDDEF])+$/,
      R = [
        { max: 0, name: "0" },
        { max: 5, name: "1_5" },
        { max: 20, name: "6_20" },
        { max: 100, name: "21_100" },
        { max: 1 / 0, name: "101_plus" },
      ],
      L = null,
      E = null,
      k = null,
      I = null,
      T = "rail";
    function D() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_contacts_and_groups_logging_enabled",
      );
    }
    function x(e, t) {
      return e === "all"
        ? "all"
        : typeof t != "string"
          ? e + "_list"
          : t === "all"
            ? e
            : e + "_" + t;
    }
    function $(e) {
      var t;
      return (t = g[e]) != null ? t : e;
    }
    function P(e) {
      ((I = e), (T = "rail"));
    }
    function N(e) {
      ((I = {
        adminGroupCount: e.adminGroupCount,
        hasNewDot: !1,
        pendingRequestCount: e.pendingRequestCount,
      }),
        (T = "chat_list_banner"));
    }
    function M(e) {
      return [$e(e.pendingRequestCount, C), $e(e.adminGroupCount, y)].join(":");
    }
    var w = null;
    function A(e) {
      var t = M(e);
      t === w || !D() || ((w = t), Te("impression", e));
    }
    function F() {
      w = null;
    }
    function O(e) {
      Te("join_request_review", e);
    }
    function B(e) {
      Te("hide", e);
    }
    function W(e) {
      return [
        De(e),
        $e(e.pendingRequestCount, C),
        $e(e.adminGroupCount, y),
      ].join(":");
    }
    function q(e, t) {
      pe(
        { action: "impression", surface: "rail", target: De(e) },
        {
          admin_group_count_bucket: $e(e.adminGroupCount, y),
          is_group_admin: e.adminGroupCount > 0,
          new_dot_shown: e.hasNewDot,
          pending_request_count_bucket: t ? $e(e.pendingRequestCount, C) : null,
          visit_id: null,
        },
      );
    }
    function U(e) {
      var t,
        n = I,
        a = T;
      ((I = null), (T = "rail"));
      var i = n != null ? n.adminGroupCount > 0 : null;
      ((L = {
        actionCount: 0,
        firstActionMs: null,
        depths: new Map(),
        impressions: new Set(),
        isGroupAdmin: i,
        isLogged: D(),
        itemNumbers: new Map(),
        searchCount: 0,
        searchMisses: new Set(),
        seenItems: new Set(),
        startedAt: o("WATimeUtils").monotonicTime(),
        thingsToDoShownAt: null,
        todoDepth: 0,
        unfinishedSearchMisses: new Map(),
        visitId: r("WAWebPonyfillsCryptoRandomUUID")(),
      }),
        pe(
          { action: "open", itemCount: Re(), surface: "page" },
          {
            admin_group_count_bucket:
              n != null ? $e(n.adminGroupCount, y) : null,
            contact_count_bucket: $e(e.contactCount, b),
            entry_point: n != null ? a : null,
            group_count_bucket: $e(e.groupCount, R),
            is_group_admin: i,
            new_dot_shown:
              (t = n == null ? void 0 : n.hasNewDot) != null ? t : null,
            pending_request_count_bucket:
              (n == null ? void 0 : n.pendingRequestCount) != null
                ? $e(n.pendingRequestCount, C)
                : null,
          },
        ));
    }
    function V() {
      (L != null && oe(L), le("page_closed"), ue());
      var e = L;
      ((L = null),
        e != null &&
          e.isLogged &&
          (ke(e),
          Ee(e),
          pe(
            {
              action: "close",
              durationMs: o("WATimeUtils").monotonicTimeSince(e.startedAt),
              itemCount:
                e.firstActionMs != null
                  ? Math.floor(e.firstActionMs / 1e3)
                  : null,
              surface: "page",
            },
            {
              action_count: Pe(e.actionCount),
              is_group_admin: e.isGroupAdmin,
              visit_id: e.visitId,
            },
          )),
        (E = null));
    }
    function H(e) {
      var t = L;
      (t != null && e && oe(t),
        t != null &&
          t.isLogged &&
          pe(
            { action: e ? "tab_hidden" : "tab_visible", surface: "page" },
            { is_group_admin: t.isGroupAdmin },
          ));
    }
    function G(e) {
      E = e;
    }
    function z(e, t) {
      var n,
        r,
        o,
        a = L,
        i = E;
      if (!(a == null || i == null || !D())) {
        var l =
          i.chip +
          ":" +
          ((n = i.viewMode) != null ? n : "") +
          ":" +
          (t != null ? t : "");
        e >
          ((r = (o = a.depths.get(l)) == null ? void 0 : o.rowCount) != null
            ? r
            : 0) && a.depths.set(l, { listName: t, rowCount: e, view: i });
      }
    }
    function j(e, t) {
      var n = L;
      (n != null &&
        Ie(e) &&
        D() &&
        (Le(n), e.action === "search" && n.searchCount++),
        pe(e, {
          entry_point: t != null ? t : e.entryPoint,
          is_group_admin:
            e.surface === "things_to_do"
              ? n == null
                ? void 0
                : n.isGroupAdmin
              : null,
        }));
    }
    function K(e) {
      var t,
        n = L;
      return (
        n != null && D() && Le(n),
        babelHelpers.extends(
          { isGroupAdmin: n == null ? void 0 : n.isGroupAdmin },
          e != null ? { itemNumber: _e(e) } : null,
          {
            thingsToDoShownMs: me(),
            visitId: (t = n == null ? void 0 : n.visitId) != null ? t : null,
          },
        )
      );
    }
    function Q(e) {
      var t, n, r;
      return babelHelpers.extends(
        { isGroupAdmin: (t = L) == null ? void 0 : t.isGroupAdmin },
        e != null ? { itemNumber: _e(e) } : null,
        {
          thingsToDoShownMs: null,
          visitId:
            (n = (r = L) == null ? void 0 : r.visitId) != null ? n : null,
        },
      );
    }
    function X(e, t, n) {
      var r, o;
      pe(
        e,
        babelHelpers.extends(
          {
            is_group_admin: Y(e, t),
            visit_id:
              (r =
                t != null ? t.visitId : (o = L) == null ? void 0 : o.visitId) !=
              null
                ? r
                : null,
          },
          n,
        ),
      );
    }
    function Y(e, t) {
      var n;
      return e.surface !== "things_to_do"
        ? null
        : t != null
          ? t.isGroupAdmin
          : (n = L) == null
            ? void 0
            : n.isGroupAdmin;
    }
    function J(e) {
      var t = e[0],
        n = babelHelpers.arrayLikeToArray(e).slice(1);
      t != null &&
        (j(t),
        n.forEach(function (e) {
          var t;
          return pe(e, {
            is_group_admin:
              e.surface === "things_to_do"
                ? (t = L) == null
                  ? void 0
                  : t.isGroupAdmin
                : null,
          });
        }));
    }
    function Z(e, t, n) {
      var r;
      if (D()) {
        var a = L;
        if (a != null) {
          var i = Se(e, t, a);
          if (a.impressions.has(i)) return;
          (a.impressions.add(i),
            e === "things_to_do" &&
              a.thingsToDoShownAt == null &&
              (a.thingsToDoShownAt = o("WATimeUtils").monotonicTime()));
        }
        pe(
          { action: "impression", itemCount: n, surface: e, target: t },
          {
            is_group_admin:
              e === "things_to_do"
                ? (r = L) == null
                  ? void 0
                  : r.isGroupAdmin
                : null,
          },
        );
      }
    }
    function ee(e, t, n) {
      if (t != null) {
        var r = Q();
        e.then(
          function (e) {
            return X(
              {
                action: "group_created",
                isSuccessful: e != null,
                itemCount: n,
                surface: t,
              },
              r,
            );
          },
          function () {
            return X(
              {
                action: "group_created",
                isSuccessful: !1,
                itemCount: n,
                surface: t,
              },
              r,
            );
          },
        );
      }
    }
    function te(e, t) {
      e != null &&
        X({
          action: "group_created",
          errorCode: _,
          isSuccessful: !1,
          itemCount: t,
          surface: e,
        });
    }
    function ne(e) {
      var t,
        n,
        o = L,
        a = e.trim();
      if (o == null || a === "" || !D()) return r("WAWebNoop");
      var i =
        ((t = (n = E) == null ? void 0 : n.chip) != null ? t : "") + ":" + a;
      return o.searchMisses.has(i)
        ? r("WAWebNoop")
        : (o.searchMisses.add(i), re(o, i, a));
    }
    function re(e, t, n) {
      var a = Q(),
        i = E,
        l = !1,
        s = function (o) {
          var r, s, u;
          ((l = !0),
            e.unfinishedSearchMisses.delete(t),
            X({ action: "search_miss", surface: "page" }, a, {
              chip: (r = i == null ? void 0 : i.chip) != null ? r : null,
              query_kind: xe(n),
              query_length_bucket: $e(Array.from(n).length, v),
              sort_mode:
                (s = i == null ? void 0 : i.sortMode) != null ? s : null,
              view_mode:
                (u = i == null ? void 0 : i.viewMode) != null ? u : null,
              wa_search_has_match: o,
            }));
        },
        u = o("WAWebContactsAndGroupsGlobalSearchMatch").findGlobalSearchMatch(
          n,
          s,
        );
      return l
        ? r("WAWebNoop")
        : (e.unfinishedSearchMisses.set(t, function () {
            (u(), s(null));
          }),
          function () {
            l ||
              ((l = !0),
              u(),
              e.unfinishedSearchMisses.delete(t),
              e.searchMisses.delete(t));
          });
    }
    function oe(e) {
      Array.from(e.unfinishedSearchMisses.values()).forEach(function (e) {
        return e();
      });
    }
    function ae(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.kind === "contact" || e.kind === "group") &&
          e.tab === "chat"
        )
          return null;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "contact"
        )
          return "contact_info";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "group" &&
          "chat" in e
        ) {
          var t = e.chat;
          return o("WAWebFrontendChatGetters").getIsCommunity(t)
            ? "community_info"
            : "group_info";
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "groupChat"
        )
          return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function ie(e, t) {
      ue();
      var n = {
        endReason: null,
        shownAt: o("WATimeUtils").monotonicTime(),
        target: e,
      };
      return (
        (k = n),
        pe({ action: "open", surface: "chat", target: e }, { entry_point: t }),
        n
      );
    }
    function le(e) {
      k != null && (k.endReason = e);
    }
    function se() {
      var e = k;
      e != null && j({ action: "send", surface: "chat", target: e.target });
    }
    function ue(e) {
      var t,
        n = k;
      n == null ||
        (e != null && e !== n) ||
        ((k = null),
        pe(
          {
            action: "close",
            durationMs: o("WATimeUtils").monotonicTimeSince(n.shownAt),
            surface: "chat",
            target: (t = n.endReason) != null ? t : "other",
          },
          {},
        ));
    }
    function ce(e, t) {
      var n;
      return ((n = e.groupMetadata) == null ? void 0 : n.parentGroup) != null
        ? "community_group_message"
        : de(t);
    }
    function de(e) {
      var t,
        n = ((t = E) == null ? void 0 : t.viewMode) === "grid";
      return e === "inline"
        ? n
          ? "grid_hover_message"
          : "row_message_button"
        : e === "menu"
          ? n
            ? "grid_menu_message"
            : "row_menu_message"
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function me() {
      var e,
        t = (e = L) == null ? void 0 : e.thingsToDoShownAt;
      return t != null ? o("WATimeUtils").monotonicTimeSince(t) : null;
    }
    function pe(e, t) {
      var n, a, i, l;
      if (D()) {
        var s = h.has(e.surface),
          u = s ? E : null,
          c =
            (s || e.surface === "selection_bar") &&
            (n = (a = E) == null ? void 0 : a.viewMode) != null
              ? n
              : null,
          d =
            !s ||
            ((u == null ? void 0 : u.sortMode) != null && u.sortMode !== p),
          m = o("WAWebContactsAndGroupsSampleData").isSampleDataOn(),
          _ = (i = (l = L) == null ? void 0 : l.visitId) != null ? i : null,
          f =
            e.joinRequestKind != null
              ? babelHelpers.extends({}, t, { entry_point: e.joinRequestKind })
              : t;
        r("PeopleTabInteractionFalcoEvent").log(function () {
          var t, n, r, o, a;
          return babelHelpers.extends(
            {
              action: e.action,
              chip: (t = u == null ? void 0 : u.chip) != null ? t : null,
              duration_ms: Ne(e.durationMs),
              error_code: e.errorCode != null ? String(e.errorCode) : null,
              failed_count: Pe(e.failedCount),
              is_sample_data: m,
              is_search: (n = e.isSearch) != null ? n : null,
              is_successful: (r = e.isSuccessful) != null ? r : null,
              item_count: Pe(e.itemCount),
              position: d ? Pe(e.position) : null,
              sort_mode:
                (o = u == null ? void 0 : u.sortMode) != null ? o : null,
              surface: e.surface,
              target: (a = e.target) != null ? a : null,
              view_mode: c,
              visit_id: _,
            },
            e.itemNumber != null ? { action_count: Pe(e.itemNumber) } : null,
            f,
          );
        });
      }
    }
    function _e(e) {
      var t,
        n = L;
      if (n == null || e == null) return null;
      var r = (t = n.itemNumbers.get(e)) != null ? t : n.itemNumbers.size + 1;
      return (n.itemNumbers.set(e, r), r);
    }
    function fe(e, t) {
      return e.itemNumber !== void 0 ? e.itemNumber : ge(t, e.visitId);
    }
    function ge(e, t) {
      var n;
      return t != null && t === ((n = L) == null ? void 0 : n.visitId)
        ? _e(e)
        : null;
    }
    function he(t) {
      var n = L;
      n == null ||
        !D() ||
        n.impressions.has(e) ||
        (n.impressions.add(e),
        t.forEach(function (e) {
          return pe(e, { is_group_admin: n.isGroupAdmin });
        }));
    }
    function ye(e, t) {
      var n = L;
      n == null ||
        !D() ||
        n.seenItems.has(e) ||
        (n.seenItems.add(e), pe(t, { is_group_admin: n.isGroupAdmin }));
    }
    function Ce(e) {
      var t = L;
      t != null && D() && (t.todoDepth = Math.max(t.todoDepth, e));
    }
    function be() {
      var e = L;
      e == null ||
        !D() ||
        e.impressions.has(s) ||
        (e.impressions.add(s),
        pe(
          { action: "impression", surface: "things_to_do", target: s },
          { is_group_admin: e.isGroupAdmin },
        ));
    }
    function ve(e, t) {
      var n = L;
      if (!(n == null || !D())) {
        var r = "section_seen:" + e;
        n.impressions.has(r) ||
          (n.impressions.add(r),
          pe(
            {
              action: "section_seen",
              itemCount: t,
              surface: "things_to_do",
              target: e,
            },
            { is_group_admin: n.isGroupAdmin },
          ));
      }
    }
    function Se(e, t, n) {
      var r,
        o = h.has(e) ? ((r = E) == null ? void 0 : r.chip) : null,
        a = e === "page" && f.has(t) ? n.searchCount : "";
      return e + ":" + t + ":" + (o != null ? o : "") + ":" + a;
    }
    function Re() {
      var e = r("WAWebUserPrefsStore").getUser(d),
        t = typeof e == "number" && e > 0 ? Math.min(Math.floor(e), c) : 0;
      return (t < c && r("WAWebUserPrefsStore").setUser(d, t + 1), t);
    }
    function Le(e) {
      var t;
      (e.actionCount++,
        (t = e.firstActionMs) != null ||
          (e.firstActionMs = o("WATimeUtils").monotonicTimeSince(e.startedAt)));
    }
    function Ee(e) {
      e.todoDepth > 0 &&
        pe(
          {
            action: "scroll_depth",
            itemCount: e.todoDepth,
            surface: "things_to_do",
            target: "recent",
          },
          { is_group_admin: e.isGroupAdmin, visit_id: e.visitId },
        );
    }
    function ke(e) {
      e.depths.forEach(function (t) {
        var n = t.listName,
          r = t.rowCount,
          o = t.view;
        return pe(
          {
            action: "scroll_depth",
            itemCount: r,
            surface: "page",
            target: n != null ? o.chip + "_" + n : o.chip,
          },
          {
            chip: o.chip,
            sort_mode: o.sortMode,
            view_mode: o.viewMode,
            visit_id: e.visitId,
          },
        );
      });
    }
    function Ie(e) {
      var t = e.action,
        n = e.surface;
      return t === "groups_in_common"
        ? !1
        : n === "details"
          ? t !== "open"
          : n === "chat"
            ? t === "send"
            : !0;
    }
    function Te(e, t) {
      pe(
        { action: e, surface: "chat_list_banner", target: "join_requests" },
        {
          admin_group_count_bucket: $e(t.adminGroupCount, y),
          is_group_admin: t.adminGroupCount > 0,
          pending_request_count_bucket: $e(t.pendingRequestCount, C),
          visit_id: null,
        },
      );
    }
    function De(e) {
      var t = e.hasNewDot,
        n = e.pendingRequestCount;
      return n > 0 ? "count" : t ? "new_dot" : "none";
    }
    function xe(e) {
      return e.startsWith("@")
        ? "username"
        : o("WAWebPhoneNumberSearch").isPhoneNumberLike(e)
          ? "phone"
          : S.test(e)
            ? "letters"
            : "mixed";
    }
    function $e(e, t) {
      var n = t.find(function (t) {
        var n = t.max;
        return e <= n;
      });
      return n != null ? n.name : t[t.length - 1].name;
    }
    function Pe(e) {
      return e != null ? String(Math.min(Math.max(0, e), u)) : null;
    }
    function Ne(e) {
      return e != null ? String(Math.min(Math.max(0, Math.round(e)), m)) : null;
    }
    ((l.isPeopleLoggingEnabled = D),
      (l.getPeopleLogChip = x),
      (l.getPeopleLogSort = $),
      (l.notePeopleRailOpen = P),
      (l.notePeopleBannerOpen = N),
      (l.getPeopleBannerKey = M),
      (l.logPeopleBannerImpression = A),
      (l.forgetPeopleBannerImpression = F),
      (l.logPeopleBannerReview = O),
      (l.logPeopleBannerHide = B),
      (l.getPeopleRailBadgeKey = W),
      (l.logPeopleRailImpression = q),
      (l.startPeopleVisit = U),
      (l.endPeopleVisit = V),
      (l.logPeopleTabVisibility = H),
      (l.notePeopleLogView = G),
      (l.notePeopleListDepth = z),
      (l.logPeopleAction = j),
      (l.notePeopleTap = K),
      (l.getPeopleVisitContext = Q),
      (l.logPeopleOutcome = X),
      (l.logPeopleActions = J),
      (l.logPeopleImpression = Z),
      (l.logPeopleGroupCreated = ee),
      (l.logPeopleGroupNotStarted = te),
      (l.logPeopleSearchMiss = ne),
      (l.getPeopleDetailsLogTarget = ae),
      (l.startPeopleChat = ie),
      (l.notePeopleChatEnd = le),
      (l.logPeopleChatSend = se),
      (l.endPeopleChat = ue),
      (l.getPeopleGroupChatEntryPoint = ce),
      (l.getPeopleChatEntryPoint = de),
      (l.getTimeSinceThingsToDoShown = me),
      (l.getPeopleItemNumber = _e),
      (l.getPeopleTapItemNumber = fe),
      (l.getPeopleItemNumberInVisit = ge),
      (l.logPeopleInventory = he),
      (l.logPeopleItemSeen = ye),
      (l.notePeopleTodoDepth = Ce),
      (l.logPeopleJoinRequestsLoadFailed = be),
      (l.logPeopleSectionSeen = ve));
  },
  98,
);
