/*!
 * Includes intl-datepicker 0.4.1 (https://github.com/eramhq/intl-datepicker)
 * Copyright (c) 2026 Navid Kashani. MIT License; see public/licenses/intl-datepicker.txt.
 *
 * Includes @internationalized/date (https://github.com/adobe/react-spectrum)
 * Copyright 2019 Adobe. Apache License 2.0; see public/licenses/internationalized-date.txt.
 */
(function() {
  "use strict";
  function $09ec6a572d60460f$export$842a2cf37af977e1(amount, numerator) {
    return amount - numerator * Math.floor(amount / numerator);
  }
  const $93635573935797de$var$EPOCH = 1721426;
  function $93635573935797de$export$f297eb839006d339(era, year, month, day) {
    year = $93635573935797de$export$c36e0ecb2d4fa69d(era, year);
    let y1 = year - 1;
    let monthOffset = -2;
    if (month <= 2) monthOffset = 0;
    else if ($93635573935797de$export$553d7fa8e3805fc0(year)) monthOffset = -1;
    return $93635573935797de$var$EPOCH - 1 + 365 * y1 + Math.floor(y1 / 4) - Math.floor(y1 / 100) + Math.floor(y1 / 400) + Math.floor((367 * month - 362) / 12 + monthOffset + day);
  }
  function $93635573935797de$export$553d7fa8e3805fc0(year) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  }
  function $93635573935797de$export$c36e0ecb2d4fa69d(era, year) {
    return era === "BC" ? 1 - year : year;
  }
  function $93635573935797de$export$4475b7e617eb123c(year) {
    let era = "AD";
    if (year <= 0) {
      era = "BC";
      year = 1 - year;
    }
    return [
      era,
      year
    ];
  }
  const $93635573935797de$var$daysInMonth = {
    standard: [
      31,
      28,
      31,
      30,
      31,
      30,
      31,
      31,
      30,
      31,
      30,
      31
    ],
    leapyear: [
      31,
      29,
      31,
      30,
      31,
      30,
      31,
      31,
      30,
      31,
      30,
      31
    ]
  };
  class $93635573935797de$export$80ee6245ec4f29ec {
    fromJulianDay(jd) {
      let jd0 = jd;
      let depoch = jd0 - $93635573935797de$var$EPOCH;
      let quadricent = Math.floor(depoch / 146097);
      let dqc = $09ec6a572d60460f$export$842a2cf37af977e1(depoch, 146097);
      let cent = Math.floor(dqc / 36524);
      let dcent = $09ec6a572d60460f$export$842a2cf37af977e1(dqc, 36524);
      let quad = Math.floor(dcent / 1461);
      let dquad = $09ec6a572d60460f$export$842a2cf37af977e1(dcent, 1461);
      let yindex = Math.floor(dquad / 365);
      let extendedYear = quadricent * 400 + cent * 100 + quad * 4 + yindex + (cent !== 4 && yindex !== 4 ? 1 : 0);
      let [era, year] = $93635573935797de$export$4475b7e617eb123c(extendedYear);
      let yearDay = jd0 - $93635573935797de$export$f297eb839006d339(era, year, 1, 1);
      let leapAdj = 2;
      if (jd0 < $93635573935797de$export$f297eb839006d339(era, year, 3, 1)) leapAdj = 0;
      else if ($93635573935797de$export$553d7fa8e3805fc0(year)) leapAdj = 1;
      let month = Math.floor(((yearDay + leapAdj) * 12 + 373) / 367);
      let day = jd0 - $93635573935797de$export$f297eb839006d339(era, year, month, 1) + 1;
      return new $2aaf608024c21ca1$export$99faa760c7908e4f(era, year, month, day);
    }
    toJulianDay(date) {
      return $93635573935797de$export$f297eb839006d339(date.era, date.year, date.month, date.day);
    }
    getDaysInMonth(date) {
      return $93635573935797de$var$daysInMonth[$93635573935797de$export$553d7fa8e3805fc0(date.year) ? "leapyear" : "standard"][date.month - 1];
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getMonthsInYear(date) {
      return 12;
    }
    getDaysInYear(date) {
      return $93635573935797de$export$553d7fa8e3805fc0(date.year) ? 366 : 365;
    }
    getMaximumMonthsInYear() {
      return 12;
    }
    getMaximumDaysInMonth() {
      return 31;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getYearsInEra(date) {
      return 9999;
    }
    getEras() {
      return [
        "BC",
        "AD"
      ];
    }
    isInverseEra(date) {
      return date.era === "BC";
    }
    balanceDate(date) {
      if (date.year <= 0) {
        date.era = date.era === "BC" ? "AD" : "BC";
        date.year = 1 - date.year;
      }
    }
    constructor() {
      this.identifier = "gregory";
    }
  }
  const $d2ca8165c9aa885a$export$7a5acbd77d414bd9 = {
    "001": 1,
    AD: 1,
    AE: 6,
    AF: 6,
    AI: 1,
    AL: 1,
    AM: 1,
    AN: 1,
    AR: 1,
    AT: 1,
    AU: 1,
    AX: 1,
    AZ: 1,
    BA: 1,
    BE: 1,
    BG: 1,
    BH: 6,
    BM: 1,
    BN: 1,
    BY: 1,
    CH: 1,
    CL: 1,
    CM: 1,
    CN: 1,
    CR: 1,
    CY: 1,
    CZ: 1,
    DE: 1,
    DJ: 6,
    DK: 1,
    DZ: 6,
    EC: 1,
    EE: 1,
    EG: 6,
    ES: 1,
    FI: 1,
    FJ: 1,
    FO: 1,
    FR: 1,
    GB: 1,
    GE: 1,
    GF: 1,
    GP: 1,
    GR: 1,
    HR: 1,
    HU: 1,
    IE: 1,
    IQ: 6,
    IR: 6,
    IS: 1,
    IT: 1,
    JO: 6,
    KG: 1,
    KW: 6,
    KZ: 1,
    LB: 1,
    LI: 1,
    LK: 1,
    LT: 1,
    LU: 1,
    LV: 1,
    LY: 6,
    MC: 1,
    MD: 1,
    ME: 1,
    MK: 1,
    MN: 1,
    MQ: 1,
    MV: 5,
    MY: 1,
    NL: 1,
    NO: 1,
    NZ: 1,
    OM: 6,
    PL: 1,
    QA: 6,
    RE: 1,
    RO: 1,
    RS: 1,
    RU: 1,
    SD: 6,
    SE: 1,
    SI: 1,
    SK: 1,
    SM: 1,
    SY: 6,
    TJ: 1,
    TM: 1,
    TR: 1,
    UA: 1,
    UY: 1,
    UZ: 1,
    VA: 1,
    VN: 1,
    XK: 1
  };
  function $ad063034c8620db8$export$ea39ec197993aef0(a2, b) {
    b = $d07e34cce18680fd$export$b4a036af3fc0b032(b, a2.calendar);
    return a2.era === b.era && a2.year === b.year && a2.month === b.month && a2.day === b.day;
  }
  function $ad063034c8620db8$export$a18c89cbd24170ff(a2, b) {
    b = $d07e34cce18680fd$export$b4a036af3fc0b032(b, a2.calendar);
    a2 = $ad063034c8620db8$export$a5a3b454ada2268e(a2);
    b = $ad063034c8620db8$export$a5a3b454ada2268e(b);
    return a2.era === b.era && a2.year === b.year && a2.month === b.month;
  }
  function $ad063034c8620db8$export$dbc69fd56b53d5e(a2, b) {
    return a2.isEqual?.(b) ?? b.isEqual?.(a2) ?? a2.identifier === b.identifier;
  }
  const $ad063034c8620db8$var$DAY_MAP = {
    sun: 0,
    mon: 1,
    tue: 2,
    wed: 3,
    thu: 4,
    fri: 5,
    sat: 6
  };
  function $ad063034c8620db8$export$2061056d06d7cdf7(date, locale, firstDayOfWeek) {
    let julian = date.calendar.toJulianDay(date);
    let weekStart = firstDayOfWeek ? $ad063034c8620db8$var$DAY_MAP[firstDayOfWeek] : $ad063034c8620db8$var$getWeekStart(locale);
    let dayOfWeek = Math.ceil(julian + 1 - weekStart) % 7;
    if (dayOfWeek < 0) dayOfWeek += 7;
    return dayOfWeek;
  }
  function $ad063034c8620db8$export$461939dd4422153(timeZone) {
    return $d07e34cce18680fd$export$1b96692a1ba042ac(Date.now(), timeZone);
  }
  function $ad063034c8620db8$export$d0bdf45af03a6ea3(timeZone) {
    return $d07e34cce18680fd$export$93522d1a439f3617($ad063034c8620db8$export$461939dd4422153(timeZone));
  }
  function $ad063034c8620db8$export$68781ddf31c0090f(a2, b) {
    return a2.calendar.toJulianDay(a2) - b.calendar.toJulianDay(b);
  }
  function $ad063034c8620db8$export$c19a80a9721b80f6(a2, b) {
    return $ad063034c8620db8$var$timeToMs(a2) - $ad063034c8620db8$var$timeToMs(b);
  }
  function $ad063034c8620db8$var$timeToMs(a2) {
    return a2.hour * 36e5 + a2.minute * 6e4 + a2.second * 1e3 + a2.millisecond;
  }
  let $ad063034c8620db8$var$localTimeZone = null;
  let $ad063034c8620db8$var$localTimeZoneOverride = false;
  function $ad063034c8620db8$export$aa8b41735afcabd2() {
    if ($ad063034c8620db8$var$localTimeZone == null) $ad063034c8620db8$var$localTimeZone = new Intl.DateTimeFormat().resolvedOptions().timeZone;
    return $ad063034c8620db8$var$localTimeZone;
  }
  function $ad063034c8620db8$export$6ab69b273755230b() {
    return $ad063034c8620db8$var$localTimeZoneOverride;
  }
  function $ad063034c8620db8$export$a5a3b454ada2268e(date) {
    return date.subtract({
      days: date.day - 1
    });
  }
  function $ad063034c8620db8$export$a2258d9c4118825c(date) {
    return date.add({
      days: date.calendar.getDaysInMonth(date) - date.day
    });
  }
  function $ad063034c8620db8$export$f91e89d3d0406102(date) {
    return $ad063034c8620db8$export$a5a3b454ada2268e(date.subtract({
      months: date.month - 1
    }));
  }
  function $ad063034c8620db8$export$8b7aa55c66d5569e(date) {
    return $ad063034c8620db8$export$a2258d9c4118825c(date.add({
      months: date.calendar.getMonthsInYear(date) - date.month
    }));
  }
  function $ad063034c8620db8$export$42c81a444fbfb5d4(date, locale, firstDayOfWeek) {
    let dayOfWeek = $ad063034c8620db8$export$2061056d06d7cdf7(date, locale, firstDayOfWeek);
    return date.subtract({
      days: dayOfWeek
    });
  }
  function $ad063034c8620db8$export$ef8b6d9133084f4e(date, locale, firstDayOfWeek) {
    return $ad063034c8620db8$export$42c81a444fbfb5d4(date, locale, firstDayOfWeek).add({
      days: 6
    });
  }
  const $ad063034c8620db8$var$cachedRegions = /* @__PURE__ */ new Map();
  const $ad063034c8620db8$var$cachedWeekInfo = /* @__PURE__ */ new Map();
  function $ad063034c8620db8$var$getRegion(locale) {
    if (Intl.Locale) {
      let region = $ad063034c8620db8$var$cachedRegions.get(locale);
      if (!region) {
        region = new Intl.Locale(locale).maximize().region;
        if (region) $ad063034c8620db8$var$cachedRegions.set(locale, region);
      }
      return region;
    }
    let part = locale.split("-")[1];
    return part === "u" ? void 0 : part;
  }
  function $ad063034c8620db8$var$getWeekStart(locale) {
    let weekInfo = $ad063034c8620db8$var$cachedWeekInfo.get(locale);
    if (!weekInfo) {
      if (Intl.Locale) {
        let localeInst = new Intl.Locale(locale);
        if ("getWeekInfo" in localeInst) {
          weekInfo = localeInst.getWeekInfo();
          if (weekInfo) {
            $ad063034c8620db8$var$cachedWeekInfo.set(locale, weekInfo);
            return weekInfo.firstDay;
          }
        }
      }
      let region = $ad063034c8620db8$var$getRegion(locale);
      if (locale.includes("-fw-")) {
        let day = locale.split("-fw-")[1].split("-")[0];
        if (day === "mon") weekInfo = {
          firstDay: 1
        };
        else if (day === "tue") weekInfo = {
          firstDay: 2
        };
        else if (day === "wed") weekInfo = {
          firstDay: 3
        };
        else if (day === "thu") weekInfo = {
          firstDay: 4
        };
        else if (day === "fri") weekInfo = {
          firstDay: 5
        };
        else if (day === "sat") weekInfo = {
          firstDay: 6
        };
        else weekInfo = {
          firstDay: 0
        };
      } else if (locale.includes("-ca-iso8601")) weekInfo = {
        firstDay: 1
      };
      else weekInfo = {
        firstDay: region ? $d2ca8165c9aa885a$export$7a5acbd77d414bd9[region] || 0 : 0
      };
      $ad063034c8620db8$var$cachedWeekInfo.set(locale, weekInfo);
    }
    return weekInfo.firstDay;
  }
  function $ad063034c8620db8$export$ccc1b2479e7dd654(date, locale, firstDayOfWeek) {
    let days = date.calendar.getDaysInMonth(date);
    return Math.ceil(($ad063034c8620db8$export$2061056d06d7cdf7($ad063034c8620db8$export$a5a3b454ada2268e(date), locale, firstDayOfWeek) + days) / 7);
  }
  function $d07e34cce18680fd$export$bd4fb2bc8bb06fb(date) {
    date = $d07e34cce18680fd$export$b4a036af3fc0b032(date, new $93635573935797de$export$80ee6245ec4f29ec());
    let year = $93635573935797de$export$c36e0ecb2d4fa69d(date.era, date.year);
    return $d07e34cce18680fd$var$epochFromParts(year, date.month, date.day, date.hour, date.minute, date.second, date.millisecond);
  }
  function $d07e34cce18680fd$var$epochFromParts(year, month, day, hour, minute, second, millisecond) {
    let date = /* @__PURE__ */ new Date();
    date.setUTCHours(hour, minute, second, millisecond);
    date.setUTCFullYear(year, month - 1, day);
    return date.getTime();
  }
  function $d07e34cce18680fd$export$59c99f3515d3493f(ms, timeZone) {
    if (timeZone === "UTC") return 0;
    if (ms > 0 && timeZone === $ad063034c8620db8$export$aa8b41735afcabd2() && !$ad063034c8620db8$export$6ab69b273755230b()) return new Date(ms).getTimezoneOffset() * -6e4;
    let { year, month, day, hour, minute, second } = $d07e34cce18680fd$var$getTimeZoneParts(ms, timeZone);
    let utc = $d07e34cce18680fd$var$epochFromParts(year, month, day, hour, minute, second, 0);
    return utc - Math.floor(ms / 1e3) * 1e3;
  }
  const $d07e34cce18680fd$var$formattersByTimeZone = /* @__PURE__ */ new Map();
  function $d07e34cce18680fd$var$getTimeZoneParts(ms, timeZone) {
    let formatter = $d07e34cce18680fd$var$formattersByTimeZone.get(timeZone);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour12: false,
        era: "short",
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric"
      });
      $d07e34cce18680fd$var$formattersByTimeZone.set(timeZone, formatter);
    }
    let parts = formatter.formatToParts(new Date(ms));
    let namedParts = {};
    for (let part of parts) if (part.type !== "literal") namedParts[part.type] = part.value;
    return {
      // Firefox returns B instead of BC... https://bugzilla.mozilla.org/show_bug.cgi?id=1752253
      year: namedParts.era === "BC" || namedParts.era === "B" ? -namedParts.year + 1 : +namedParts.year,
      month: +namedParts.month,
      day: +namedParts.day,
      hour: namedParts.hour === "24" ? 0 : +namedParts.hour,
      minute: +namedParts.minute,
      second: +namedParts.second
    };
  }
  const $d07e34cce18680fd$var$DAYMILLIS = 864e5;
  function $d07e34cce18680fd$var$getValidWallTimes(date, timeZone, earlier, later) {
    let found = earlier === later ? [
      earlier
    ] : [
      earlier,
      later
    ];
    return found.filter((absolute) => $d07e34cce18680fd$var$isValidWallTime(date, timeZone, absolute));
  }
  function $d07e34cce18680fd$var$isValidWallTime(date, timeZone, absolute) {
    let parts = $d07e34cce18680fd$var$getTimeZoneParts(absolute, timeZone);
    return date.year === parts.year && date.month === parts.month && date.day === parts.day && date.hour === parts.hour && date.minute === parts.minute && date.second === parts.second;
  }
  function $d07e34cce18680fd$export$5107c82f94518f5c(date, timeZone, disambiguation = "compatible") {
    let dateTime = $d07e34cce18680fd$export$b21e0b124e224484(date);
    if (timeZone === "UTC") return $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime);
    if (timeZone === $ad063034c8620db8$export$aa8b41735afcabd2() && disambiguation === "compatible" && !$ad063034c8620db8$export$6ab69b273755230b()) {
      dateTime = $d07e34cce18680fd$export$b4a036af3fc0b032(dateTime, new $93635573935797de$export$80ee6245ec4f29ec());
      let date2 = /* @__PURE__ */ new Date();
      let year = $93635573935797de$export$c36e0ecb2d4fa69d(dateTime.era, dateTime.year);
      date2.setFullYear(year, dateTime.month - 1, dateTime.day);
      date2.setHours(dateTime.hour, dateTime.minute, dateTime.second, dateTime.millisecond);
      return date2.getTime();
    }
    let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime);
    let offsetBefore = $d07e34cce18680fd$export$59c99f3515d3493f(ms - $d07e34cce18680fd$var$DAYMILLIS, timeZone);
    let offsetAfter = $d07e34cce18680fd$export$59c99f3515d3493f(ms + $d07e34cce18680fd$var$DAYMILLIS, timeZone);
    let valid = $d07e34cce18680fd$var$getValidWallTimes(dateTime, timeZone, ms - offsetBefore, ms - offsetAfter);
    if (valid.length === 1) return valid[0];
    if (valid.length > 1) switch (disambiguation) {
      // 'compatible' means 'earlier' for "fall back" transitions
      case "compatible":
      case "earlier":
        return valid[0];
      case "later":
        return valid[valid.length - 1];
      case "reject":
        throw new RangeError("Multiple possible absolute times found");
    }
    switch (disambiguation) {
      case "earlier":
        return Math.min(ms - offsetBefore, ms - offsetAfter);
      // 'compatible' means 'later' for "spring forward" transitions
      case "compatible":
      case "later":
        return Math.max(ms - offsetBefore, ms - offsetAfter);
      case "reject":
        throw new RangeError("No such absolute time found");
    }
  }
  function $d07e34cce18680fd$export$e67a095c620b86fe(dateTime, timeZone, disambiguation = "compatible") {
    return new Date($d07e34cce18680fd$export$5107c82f94518f5c(dateTime, timeZone, disambiguation));
  }
  function $d07e34cce18680fd$export$1b96692a1ba042ac(ms, timeZone) {
    let offset = $d07e34cce18680fd$export$59c99f3515d3493f(ms, timeZone);
    let date = new Date(ms + offset);
    let year = date.getUTCFullYear();
    let month = date.getUTCMonth() + 1;
    let day = date.getUTCDate();
    let hour = date.getUTCHours();
    let minute = date.getUTCMinutes();
    let second = date.getUTCSeconds();
    let millisecond = date.getUTCMilliseconds();
    return new $2aaf608024c21ca1$export$d3b7288e7994edea(year < 1 ? "BC" : "AD", year < 1 ? -year + 1 : year, month, day, timeZone, offset, hour, minute, second, millisecond);
  }
  function $d07e34cce18680fd$export$93522d1a439f3617(dateTime) {
    return new $2aaf608024c21ca1$export$99faa760c7908e4f(dateTime.calendar, dateTime.era, dateTime.year, dateTime.month, dateTime.day);
  }
  function $d07e34cce18680fd$export$b21e0b124e224484(date, time) {
    let hour = 0, minute = 0, second = 0, millisecond = 0;
    if ("timeZone" in date) ({ hour, minute, second, millisecond } = date);
    else if ("hour" in date && !time) return date;
    if (time) ({ hour, minute, second, millisecond } = time);
    return new $2aaf608024c21ca1$export$ca871e8dbb80966f(date.calendar, date.era, date.year, date.month, date.day, hour, minute, second, millisecond);
  }
  function $d07e34cce18680fd$export$b4a036af3fc0b032(date, calendar) {
    if ($ad063034c8620db8$export$dbc69fd56b53d5e(date.calendar, calendar)) return date;
    let calendarDate = calendar.fromJulianDay(date.calendar.toJulianDay(date));
    let copy = date.copy();
    copy.calendar = calendar;
    copy.era = calendarDate.era;
    copy.year = calendarDate.year;
    copy.month = calendarDate.month;
    copy.day = calendarDate.day;
    $435a2ceaa8778ed8$export$c4e2ecac49351ef2(copy);
    return copy;
  }
  function $d07e34cce18680fd$export$84c95a83c799e074(date, timeZone, disambiguation) {
    if (date instanceof $2aaf608024c21ca1$export$d3b7288e7994edea) {
      if (date.timeZone === timeZone) return date;
      return $d07e34cce18680fd$export$538b00033cc11c75(date, timeZone);
    }
    let ms = $d07e34cce18680fd$export$5107c82f94518f5c(date, timeZone, disambiguation);
    return $d07e34cce18680fd$export$1b96692a1ba042ac(ms, timeZone);
  }
  function $d07e34cce18680fd$export$83aac07b4c37b25(date) {
    let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(date) - date.offset;
    return new Date(ms);
  }
  function $d07e34cce18680fd$export$538b00033cc11c75(date, timeZone) {
    let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(date) - date.offset;
    return $d07e34cce18680fd$export$b4a036af3fc0b032($d07e34cce18680fd$export$1b96692a1ba042ac(ms, timeZone), date.calendar);
  }
  const $435a2ceaa8778ed8$var$ONE_HOUR = 36e5;
  function $435a2ceaa8778ed8$export$e16d8520af44a096(date, duration) {
    let mutableDate = date.copy();
    let days = "hour" in mutableDate ? $435a2ceaa8778ed8$var$addTimeFields(mutableDate, duration) : 0;
    $435a2ceaa8778ed8$var$addYears(mutableDate, duration.years || 0);
    if (mutableDate.calendar.balanceYearMonth) mutableDate.calendar.balanceYearMonth(mutableDate, date);
    mutableDate.month += duration.months || 0;
    $435a2ceaa8778ed8$var$balanceYearMonth(mutableDate);
    $435a2ceaa8778ed8$var$constrainMonthDay(mutableDate);
    mutableDate.day += (duration.weeks || 0) * 7;
    mutableDate.day += duration.days || 0;
    mutableDate.day += days;
    $435a2ceaa8778ed8$var$balanceDay(mutableDate);
    if (mutableDate.calendar.balanceDate) mutableDate.calendar.balanceDate(mutableDate);
    if (mutableDate.year < 1) {
      mutableDate.year = 1;
      mutableDate.month = 1;
      mutableDate.day = 1;
    }
    let maxYear = mutableDate.calendar.getYearsInEra(mutableDate);
    if (mutableDate.year > maxYear) {
      let isInverseEra = mutableDate.calendar.isInverseEra?.(mutableDate);
      mutableDate.year = maxYear;
      mutableDate.month = isInverseEra ? 1 : mutableDate.calendar.getMonthsInYear(mutableDate);
      mutableDate.day = isInverseEra ? 1 : mutableDate.calendar.getDaysInMonth(mutableDate);
    }
    if (mutableDate.month < 1) {
      mutableDate.month = 1;
      mutableDate.day = 1;
    }
    let maxMonth = mutableDate.calendar.getMonthsInYear(mutableDate);
    if (mutableDate.month > maxMonth) {
      mutableDate.month = maxMonth;
      mutableDate.day = mutableDate.calendar.getDaysInMonth(mutableDate);
    }
    mutableDate.day = Math.max(1, Math.min(mutableDate.calendar.getDaysInMonth(mutableDate), mutableDate.day));
    return mutableDate;
  }
  function $435a2ceaa8778ed8$var$addYears(date, years) {
    if (date.calendar.isInverseEra?.(date)) years = -years;
    date.year += years;
  }
  function $435a2ceaa8778ed8$var$balanceYearMonth(date) {
    while (date.month < 1) {
      $435a2ceaa8778ed8$var$addYears(date, -1);
      date.month += date.calendar.getMonthsInYear(date);
    }
    let monthsInYear = 0;
    while (date.month > (monthsInYear = date.calendar.getMonthsInYear(date))) {
      date.month -= monthsInYear;
      $435a2ceaa8778ed8$var$addYears(date, 1);
    }
  }
  function $435a2ceaa8778ed8$var$balanceDay(date) {
    while (date.day < 1) {
      date.month--;
      $435a2ceaa8778ed8$var$balanceYearMonth(date);
      date.day += date.calendar.getDaysInMonth(date);
    }
    while (date.day > date.calendar.getDaysInMonth(date)) {
      date.day -= date.calendar.getDaysInMonth(date);
      date.month++;
      $435a2ceaa8778ed8$var$balanceYearMonth(date);
    }
  }
  function $435a2ceaa8778ed8$var$constrainMonthDay(date) {
    date.month = Math.max(1, Math.min(date.calendar.getMonthsInYear(date), date.month));
    date.day = Math.max(1, Math.min(date.calendar.getDaysInMonth(date), date.day));
  }
  function $435a2ceaa8778ed8$export$c4e2ecac49351ef2(date) {
    if (date.calendar.constrainDate) date.calendar.constrainDate(date);
    date.year = Math.max(1, Math.min(date.calendar.getYearsInEra(date), date.year));
    $435a2ceaa8778ed8$var$constrainMonthDay(date);
  }
  function $435a2ceaa8778ed8$export$3e2544e88a25bff8(duration) {
    let inverseDuration = {};
    for (let key in duration) if (typeof duration[key] === "number") inverseDuration[key] = -duration[key];
    return inverseDuration;
  }
  function $435a2ceaa8778ed8$export$4e2d2ead65e5f7e3(date, duration) {
    return $435a2ceaa8778ed8$export$e16d8520af44a096(date, $435a2ceaa8778ed8$export$3e2544e88a25bff8(duration));
  }
  function $435a2ceaa8778ed8$export$adaa4cf7ef1b65be(date, fields) {
    let mutableDate = date.copy();
    if (fields.era != null) mutableDate.era = fields.era;
    if (fields.year != null) mutableDate.year = fields.year;
    if (fields.month != null) mutableDate.month = fields.month;
    if (fields.day != null) mutableDate.day = fields.day;
    $435a2ceaa8778ed8$export$c4e2ecac49351ef2(mutableDate);
    return mutableDate;
  }
  function $435a2ceaa8778ed8$export$e5d5e1c1822b6e56(value, fields) {
    let mutableValue = value.copy();
    if (fields.hour != null) mutableValue.hour = fields.hour;
    if (fields.minute != null) mutableValue.minute = fields.minute;
    if (fields.second != null) mutableValue.second = fields.second;
    if (fields.millisecond != null) mutableValue.millisecond = fields.millisecond;
    $435a2ceaa8778ed8$export$7555de1e070510cb(mutableValue);
    return mutableValue;
  }
  function $435a2ceaa8778ed8$var$balanceTime(time) {
    time.second += Math.floor(time.millisecond / 1e3);
    time.millisecond = $435a2ceaa8778ed8$var$nonNegativeMod(time.millisecond, 1e3);
    time.minute += Math.floor(time.second / 60);
    time.second = $435a2ceaa8778ed8$var$nonNegativeMod(time.second, 60);
    time.hour += Math.floor(time.minute / 60);
    time.minute = $435a2ceaa8778ed8$var$nonNegativeMod(time.minute, 60);
    let days = Math.floor(time.hour / 24);
    time.hour = $435a2ceaa8778ed8$var$nonNegativeMod(time.hour, 24);
    return days;
  }
  function $435a2ceaa8778ed8$export$7555de1e070510cb(time) {
    time.millisecond = Math.max(0, Math.min(time.millisecond, 999));
    time.second = Math.max(0, Math.min(time.second, 59));
    time.minute = Math.max(0, Math.min(time.minute, 59));
    time.hour = Math.max(0, Math.min(time.hour, 23));
  }
  function $435a2ceaa8778ed8$var$nonNegativeMod(a2, b) {
    let result = a2 % b;
    if (result < 0) result += b;
    return result;
  }
  function $435a2ceaa8778ed8$var$addTimeFields(time, duration) {
    time.hour += duration.hours || 0;
    time.minute += duration.minutes || 0;
    time.second += duration.seconds || 0;
    time.millisecond += duration.milliseconds || 0;
    return $435a2ceaa8778ed8$var$balanceTime(time);
  }
  function $435a2ceaa8778ed8$export$d52ced6badfb9a4c(value, field, amount, options) {
    let mutable = value.copy();
    switch (field) {
      case "era": {
        let eras = value.calendar.getEras();
        let eraIndex = eras.indexOf(value.era);
        if (eraIndex < 0) throw new Error("Invalid era: " + value.era);
        eraIndex = $435a2ceaa8778ed8$var$cycleValue(eraIndex, amount, 0, eras.length - 1, options?.round);
        mutable.era = eras[eraIndex];
        $435a2ceaa8778ed8$export$c4e2ecac49351ef2(mutable);
        break;
      }
      case "year":
        if (mutable.calendar.isInverseEra?.(mutable)) amount = -amount;
        mutable.year = $435a2ceaa8778ed8$var$cycleValue(value.year, amount, -Infinity, 9999, options?.round);
        if (mutable.year === -Infinity) mutable.year = 1;
        if (mutable.calendar.balanceYearMonth) mutable.calendar.balanceYearMonth(mutable, value);
        break;
      case "month":
        mutable.month = $435a2ceaa8778ed8$var$cycleValue(value.month, amount, 1, value.calendar.getMonthsInYear(value), options?.round);
        break;
      case "day":
        mutable.day = $435a2ceaa8778ed8$var$cycleValue(value.day, amount, 1, value.calendar.getDaysInMonth(value), options?.round);
        break;
      default:
        throw new Error("Unsupported field " + field);
    }
    if (value.calendar.balanceDate) value.calendar.balanceDate(mutable);
    $435a2ceaa8778ed8$export$c4e2ecac49351ef2(mutable);
    return mutable;
  }
  function $435a2ceaa8778ed8$export$dd02b3e0007dfe28(value, field, amount, options) {
    let mutable = value.copy();
    switch (field) {
      case "hour": {
        let hours = value.hour;
        let min = 0;
        let max = 23;
        if (options?.hourCycle === 12) {
          let isPM = hours >= 12;
          min = isPM ? 12 : 0;
          max = isPM ? 23 : 11;
        }
        mutable.hour = $435a2ceaa8778ed8$var$cycleValue(hours, amount, min, max, options?.round);
        break;
      }
      case "minute":
        mutable.minute = $435a2ceaa8778ed8$var$cycleValue(value.minute, amount, 0, 59, options?.round);
        break;
      case "second":
        mutable.second = $435a2ceaa8778ed8$var$cycleValue(value.second, amount, 0, 59, options?.round);
        break;
      case "millisecond":
        mutable.millisecond = $435a2ceaa8778ed8$var$cycleValue(value.millisecond, amount, 0, 999, options?.round);
        break;
      default:
        throw new Error("Unsupported field " + field);
    }
    return mutable;
  }
  function $435a2ceaa8778ed8$var$cycleValue(value, amount, min, max, round = false) {
    if (round) {
      value += Math.sign(amount);
      if (value < min) value = max;
      let div = Math.abs(amount);
      if (amount > 0) value = Math.ceil(value / div) * div;
      else value = Math.floor(value / div) * div;
      if (value > max) value = min;
    } else {
      value += amount;
      if (value < min) value = max - (min - value - 1);
      else if (value > max) value = min + (value - max - 1);
    }
    return value;
  }
  function $435a2ceaa8778ed8$export$96b1d28349274637(dateTime, duration) {
    let ms;
    if (duration.years != null && duration.years !== 0 || duration.months != null && duration.months !== 0 || duration.weeks != null && duration.weeks !== 0 || duration.days != null && duration.days !== 0) {
      let res2 = $435a2ceaa8778ed8$export$e16d8520af44a096($d07e34cce18680fd$export$b21e0b124e224484(dateTime), {
        years: duration.years,
        months: duration.months,
        weeks: duration.weeks,
        days: duration.days
      });
      ms = $d07e34cce18680fd$export$5107c82f94518f5c(res2, dateTime.timeZone);
    } else
      ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime) - dateTime.offset;
    ms += duration.milliseconds || 0;
    ms += (duration.seconds || 0) * 1e3;
    ms += (duration.minutes || 0) * 6e4;
    ms += (duration.hours || 0) * 36e5;
    let res = $d07e34cce18680fd$export$1b96692a1ba042ac(ms, dateTime.timeZone);
    return $d07e34cce18680fd$export$b4a036af3fc0b032(res, dateTime.calendar);
  }
  function $435a2ceaa8778ed8$export$6814caac34ca03c7(dateTime, duration) {
    return $435a2ceaa8778ed8$export$96b1d28349274637(dateTime, $435a2ceaa8778ed8$export$3e2544e88a25bff8(duration));
  }
  function $435a2ceaa8778ed8$export$9a297d111fc86b79(dateTime, field, amount, options) {
    switch (field) {
      case "hour": {
        let min = 0;
        let max = 23;
        if (options?.hourCycle === 12) {
          let isPM = dateTime.hour >= 12;
          min = isPM ? 12 : 0;
          max = isPM ? 23 : 11;
        }
        let plainDateTime = $d07e34cce18680fd$export$b21e0b124e224484(dateTime);
        let minDate = $d07e34cce18680fd$export$b4a036af3fc0b032($435a2ceaa8778ed8$export$e5d5e1c1822b6e56(plainDateTime, {
          hour: min
        }), new $93635573935797de$export$80ee6245ec4f29ec());
        let minAbsolute = [
          $d07e34cce18680fd$export$5107c82f94518f5c(minDate, dateTime.timeZone, "earlier"),
          $d07e34cce18680fd$export$5107c82f94518f5c(minDate, dateTime.timeZone, "later")
        ].filter((ms2) => $d07e34cce18680fd$export$1b96692a1ba042ac(ms2, dateTime.timeZone).day === minDate.day)[0];
        let maxDate = $d07e34cce18680fd$export$b4a036af3fc0b032($435a2ceaa8778ed8$export$e5d5e1c1822b6e56(plainDateTime, {
          hour: max
        }), new $93635573935797de$export$80ee6245ec4f29ec());
        let maxAbsolute = [
          $d07e34cce18680fd$export$5107c82f94518f5c(maxDate, dateTime.timeZone, "earlier"),
          $d07e34cce18680fd$export$5107c82f94518f5c(maxDate, dateTime.timeZone, "later")
        ].filter((ms2) => $d07e34cce18680fd$export$1b96692a1ba042ac(ms2, dateTime.timeZone).day === maxDate.day).pop();
        let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime) - dateTime.offset;
        let hours = Math.floor(ms / $435a2ceaa8778ed8$var$ONE_HOUR);
        let remainder = ms % $435a2ceaa8778ed8$var$ONE_HOUR;
        ms = $435a2ceaa8778ed8$var$cycleValue(hours, amount, Math.floor(minAbsolute / $435a2ceaa8778ed8$var$ONE_HOUR), Math.floor(maxAbsolute / $435a2ceaa8778ed8$var$ONE_HOUR), options?.round) * $435a2ceaa8778ed8$var$ONE_HOUR + remainder;
        return $d07e34cce18680fd$export$b4a036af3fc0b032($d07e34cce18680fd$export$1b96692a1ba042ac(ms, dateTime.timeZone), dateTime.calendar);
      }
      case "minute":
      case "second":
      case "millisecond":
        return $435a2ceaa8778ed8$export$dd02b3e0007dfe28(dateTime, field, amount, options);
      case "era":
      case "year":
      case "month":
      case "day": {
        let res = $435a2ceaa8778ed8$export$d52ced6badfb9a4c($d07e34cce18680fd$export$b21e0b124e224484(dateTime), field, amount, options);
        let ms = $d07e34cce18680fd$export$5107c82f94518f5c(res, dateTime.timeZone);
        return $d07e34cce18680fd$export$b4a036af3fc0b032($d07e34cce18680fd$export$1b96692a1ba042ac(ms, dateTime.timeZone), dateTime.calendar);
      }
      default:
        throw new Error("Unsupported field " + field);
    }
  }
  function $435a2ceaa8778ed8$export$31b5430eb18be4f8(dateTime, fields, disambiguation) {
    let plainDateTime = $d07e34cce18680fd$export$b21e0b124e224484(dateTime);
    let res = $435a2ceaa8778ed8$export$e5d5e1c1822b6e56($435a2ceaa8778ed8$export$adaa4cf7ef1b65be(plainDateTime, fields), fields);
    if (res.compare(plainDateTime) === 0) return dateTime;
    let ms = $d07e34cce18680fd$export$5107c82f94518f5c(res, dateTime.timeZone, disambiguation);
    return $d07e34cce18680fd$export$b4a036af3fc0b032($d07e34cce18680fd$export$1b96692a1ba042ac(ms, dateTime.timeZone), dateTime.calendar);
  }
  function $58246871e4652552$export$f59dee82248f5ad4(time) {
    return `${String(time.hour).padStart(2, "0")}:${String(time.minute).padStart(2, "0")}:${String(time.second).padStart(2, "0")}${time.millisecond ? String(time.millisecond / 1e3).slice(1) : ""}`;
  }
  function $58246871e4652552$export$60dfd74aa96791bd(date) {
    let gregorianDate = $d07e34cce18680fd$export$b4a036af3fc0b032(date, new $93635573935797de$export$80ee6245ec4f29ec());
    let year;
    if (gregorianDate.era === "BC") year = gregorianDate.year === 1 ? "0000" : "-" + String(Math.abs(1 - gregorianDate.year)).padStart(6, "00");
    else year = String(gregorianDate.year).padStart(4, "0");
    return `${year}-${String(gregorianDate.month).padStart(2, "0")}-${String(gregorianDate.day).padStart(2, "0")}`;
  }
  function $58246871e4652552$export$4223de14708adc63(date) {
    return `${$58246871e4652552$export$60dfd74aa96791bd(date)}T${$58246871e4652552$export$f59dee82248f5ad4(date)}`;
  }
  function $58246871e4652552$var$offsetToString(offset) {
    let sign = Math.sign(offset) < 0 ? "-" : "+";
    offset = Math.abs(offset);
    let offsetHours = Math.floor(offset / 36e5);
    let offsetMinutes = Math.floor(offset % 36e5 / 6e4);
    let offsetSeconds = Math.floor(offset % 36e5 % 6e4 / 1e3);
    let stringOffset = `${sign}${String(offsetHours).padStart(2, "0")}:${String(offsetMinutes).padStart(2, "0")}`;
    if (offsetSeconds !== 0) stringOffset += `:${String(offsetSeconds).padStart(2, "0")}`;
    return stringOffset;
  }
  function $58246871e4652552$export$bf79f1ebf4b18792(date) {
    return `${$58246871e4652552$export$4223de14708adc63(date)}${$58246871e4652552$var$offsetToString(date.offset)}[${date.timeZone}]`;
  }
  function $2aaf608024c21ca1$var$shiftArgs(args) {
    let calendar = typeof args[0] === "object" ? args.shift() : new $93635573935797de$export$80ee6245ec4f29ec();
    let era;
    if (typeof args[0] === "string") era = args.shift();
    else {
      let eras = calendar.getEras();
      era = eras[eras.length - 1];
    }
    let year = args.shift();
    let month = args.shift();
    let day = args.shift();
    return [
      calendar,
      era,
      year,
      month,
      day
    ];
  }
  class $2aaf608024c21ca1$export$99faa760c7908e4f {
    // This prevents TypeScript from allowing other types with the same fields to match.
    // i.e. a ZonedDateTime should not be be passable to a parameter that expects CalendarDate.
    // If that behavior is desired, use the AnyCalendarDate interface instead.
    // @ts-ignore
    #type;
    constructor(...args) {
      let [calendar, era, year, month, day] = $2aaf608024c21ca1$var$shiftArgs(args);
      this.calendar = calendar;
      this.era = era;
      this.year = year;
      this.month = month;
      this.day = day;
      $435a2ceaa8778ed8$export$c4e2ecac49351ef2(this);
    }
    /** Returns a copy of this date. */
    copy() {
      if (this.era) return new $2aaf608024c21ca1$export$99faa760c7908e4f(this.calendar, this.era, this.year, this.month, this.day);
      else return new $2aaf608024c21ca1$export$99faa760c7908e4f(this.calendar, this.year, this.month, this.day);
    }
    /** Returns a new `CalendarDate` with the given duration added to it. */
    add(duration) {
      return $435a2ceaa8778ed8$export$e16d8520af44a096(this, duration);
    }
    /** Returns a new `CalendarDate` with the given duration subtracted from it. */
    subtract(duration) {
      return $435a2ceaa8778ed8$export$4e2d2ead65e5f7e3(this, duration);
    }
    /**
    * Returns a new `CalendarDate` with the given fields set to the provided values. Other fields
    * will be constrained accordingly.
    */
    set(fields) {
      return $435a2ceaa8778ed8$export$adaa4cf7ef1b65be(this, fields);
    }
    /**
    * Returns a new `CalendarDate` with the given field adjusted by a specified amount.
    * When the resulting value reaches the limits of the field, it wraps around.
    */
    cycle(field, amount, options) {
      return $435a2ceaa8778ed8$export$d52ced6badfb9a4c(this, field, amount, options);
    }
    /**
    * Converts the date to a native JavaScript Date object, with the time set to midnight in the
    * given time zone.
    */
    toDate(timeZone) {
      return $d07e34cce18680fd$export$e67a095c620b86fe(this, timeZone);
    }
    /** Converts the date to an ISO 8601 formatted string. */
    toString() {
      return $58246871e4652552$export$60dfd74aa96791bd(this);
    }
    /**
    * Compares this date with another. A negative result indicates that this date is before the given
    * one, and a positive date indicates that it is after.
    */
    compare(b) {
      return $ad063034c8620db8$export$68781ddf31c0090f(this, b);
    }
  }
  class $2aaf608024c21ca1$export$ca871e8dbb80966f {
    // This prevents TypeScript from allowing other types with the same fields to match.
    // @ts-ignore
    #type;
    constructor(...args) {
      let [calendar, era, year, month, day] = $2aaf608024c21ca1$var$shiftArgs(args);
      this.calendar = calendar;
      this.era = era;
      this.year = year;
      this.month = month;
      this.day = day;
      this.hour = args.shift() || 0;
      this.minute = args.shift() || 0;
      this.second = args.shift() || 0;
      this.millisecond = args.shift() || 0;
      $435a2ceaa8778ed8$export$c4e2ecac49351ef2(this);
    }
    /** Returns a copy of this date. */
    copy() {
      if (this.era) return new $2aaf608024c21ca1$export$ca871e8dbb80966f(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
      else return new $2aaf608024c21ca1$export$ca871e8dbb80966f(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
    }
    /** Returns a new `CalendarDateTime` with the given duration added to it. */
    add(duration) {
      return $435a2ceaa8778ed8$export$e16d8520af44a096(this, duration);
    }
    /** Returns a new `CalendarDateTime` with the given duration subtracted from it. */
    subtract(duration) {
      return $435a2ceaa8778ed8$export$4e2d2ead65e5f7e3(this, duration);
    }
    /**
    * Returns a new `CalendarDateTime` with the given fields set to the provided values. Other fields
    * will be constrained accordingly.
    */
    set(fields) {
      return $435a2ceaa8778ed8$export$adaa4cf7ef1b65be($435a2ceaa8778ed8$export$e5d5e1c1822b6e56(this, fields), fields);
    }
    /**
    * Returns a new `CalendarDateTime` with the given field adjusted by a specified amount.
    * When the resulting value reaches the limits of the field, it wraps around.
    */
    cycle(field, amount, options) {
      switch (field) {
        case "era":
        case "year":
        case "month":
        case "day":
          return $435a2ceaa8778ed8$export$d52ced6badfb9a4c(this, field, amount, options);
        default:
          return $435a2ceaa8778ed8$export$dd02b3e0007dfe28(this, field, amount, options);
      }
    }
    /** Converts the date to a native JavaScript Date object in the given time zone. */
    toDate(timeZone, disambiguation) {
      return $d07e34cce18680fd$export$e67a095c620b86fe(this, timeZone, disambiguation);
    }
    /** Converts the date to an ISO 8601 formatted string. */
    toString() {
      return $58246871e4652552$export$4223de14708adc63(this);
    }
    /**
    * Compares this date with another. A negative result indicates that this date is before the given
    * one, and a positive date indicates that it is after.
    */
    compare(b) {
      let res = $ad063034c8620db8$export$68781ddf31c0090f(this, b);
      if (res === 0) return $ad063034c8620db8$export$c19a80a9721b80f6(this, $d07e34cce18680fd$export$b21e0b124e224484(b));
      return res;
    }
  }
  class $2aaf608024c21ca1$export$d3b7288e7994edea {
    // This prevents TypeScript from allowing other types with the same fields to match.
    // @ts-ignore
    #type;
    constructor(...args) {
      let [calendar, era, year, month, day] = $2aaf608024c21ca1$var$shiftArgs(args);
      let timeZone = args.shift();
      let offset = args.shift();
      this.calendar = calendar;
      this.era = era;
      this.year = year;
      this.month = month;
      this.day = day;
      this.timeZone = timeZone;
      this.offset = offset;
      this.hour = args.shift() || 0;
      this.minute = args.shift() || 0;
      this.second = args.shift() || 0;
      this.millisecond = args.shift() || 0;
      $435a2ceaa8778ed8$export$c4e2ecac49351ef2(this);
    }
    /** Returns a copy of this date. */
    copy() {
      if (this.era) return new $2aaf608024c21ca1$export$d3b7288e7994edea(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
      else return new $2aaf608024c21ca1$export$d3b7288e7994edea(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
    }
    /** Returns a new `ZonedDateTime` with the given duration added to it. */
    add(duration) {
      return $435a2ceaa8778ed8$export$96b1d28349274637(this, duration);
    }
    /** Returns a new `ZonedDateTime` with the given duration subtracted from it. */
    subtract(duration) {
      return $435a2ceaa8778ed8$export$6814caac34ca03c7(this, duration);
    }
    /**
    * Returns a new `ZonedDateTime` with the given fields set to the provided values. Other fields
    * will be constrained accordingly.
    */
    set(fields, disambiguation) {
      return $435a2ceaa8778ed8$export$31b5430eb18be4f8(this, fields, disambiguation);
    }
    /**
    * Returns a new `ZonedDateTime` with the given field adjusted by a specified amount.
    * When the resulting value reaches the limits of the field, it wraps around.
    */
    cycle(field, amount, options) {
      return $435a2ceaa8778ed8$export$9a297d111fc86b79(this, field, amount, options);
    }
    /** Converts the date to a native JavaScript Date object. */
    toDate() {
      return $d07e34cce18680fd$export$83aac07b4c37b25(this);
    }
    /**
    * Converts the date to an ISO 8601 formatted string, including the UTC offset and time zone
    * identifier.
    */
    toString() {
      return $58246871e4652552$export$bf79f1ebf4b18792(this);
    }
    /** Converts the date to an ISO 8601 formatted string in UTC. */
    toAbsoluteString() {
      return this.toDate().toISOString();
    }
    /**
    * Compares this date with another. A negative result indicates that this date is before the given
    * one, and a positive date indicates that it is after.
    */
    compare(b) {
      return this.toDate().getTime() - $d07e34cce18680fd$export$84c95a83c799e074(b, this.timeZone).toDate().getTime();
    }
  }
  const $a0cc0739a536c3b1$var$PERSIAN_EPOCH = 1948320;
  const $a0cc0739a536c3b1$var$MONTH_START = [
    0,
    31,
    62,
    93,
    124,
    155,
    186,
    216,
    246,
    276,
    306,
    336
    // Esfand
  ];
  class $a0cc0739a536c3b1$export$37fccdbfd14c5939 {
    fromJulianDay(jd) {
      let daysSinceEpoch = jd - $a0cc0739a536c3b1$var$PERSIAN_EPOCH;
      let year = 1 + Math.floor((33 * daysSinceEpoch + 3) / 12053);
      let farvardin1 = 365 * (year - 1) + Math.floor((8 * year + 21) / 33);
      let dayOfYear = daysSinceEpoch - farvardin1;
      let month = dayOfYear < 216 ? Math.floor(dayOfYear / 31) : Math.floor((dayOfYear - 6) / 30);
      let day = dayOfYear - $a0cc0739a536c3b1$var$MONTH_START[month] + 1;
      return new $2aaf608024c21ca1$export$99faa760c7908e4f(this, year, month + 1, day);
    }
    toJulianDay(date) {
      let jd = $a0cc0739a536c3b1$var$PERSIAN_EPOCH - 1 + 365 * (date.year - 1) + Math.floor((8 * date.year + 21) / 33);
      jd += $a0cc0739a536c3b1$var$MONTH_START[date.month - 1];
      jd += date.day;
      return jd;
    }
    getMonthsInYear() {
      return 12;
    }
    getDaysInMonth(date) {
      if (date.month <= 6) return 31;
      if (date.month <= 11) return 30;
      let isLeapYear = $09ec6a572d60460f$export$842a2cf37af977e1(25 * date.year + 11, 33) < 8;
      return isLeapYear ? 30 : 29;
    }
    getMaximumMonthsInYear() {
      return 12;
    }
    getMaximumDaysInMonth() {
      return 31;
    }
    getEras() {
      return [
        "AP"
      ];
    }
    getYearsInEra() {
      return 9377;
    }
    constructor() {
      this.identifier = "persian";
    }
  }
  const t$1 = /* @__PURE__ */ new Map([["gregory", () => new $93635573935797de$export$80ee6245ec4f29ec()]]);
  function r$1(n2, r2) {
    t$1.set(n2, r2);
  }
  function e$1(n2) {
    return t$1.has(n2);
  }
  const a$2 = /* @__PURE__ */ new Map();
  function o$1(r2) {
    const e2 = a$2.get(r2);
    if (e2) return e2;
    const o2 = t$1.get(r2);
    if (!o2) {
      console.warn(`Calendar "${r2}" not registered. Import 'intl-datepicker/calendars/${r2}' to enable it.`);
      const t2 = new $93635573935797de$export$80ee6245ec4f29ec();
      return a$2.set(r2, t2), t2;
    }
    const c2 = o2();
    return a$2.set(r2, c2), c2;
  }
  const c = /* @__PURE__ */ new Set(["ar", "fa", "he", "ur", "ps", "sd", "ckb", "yi", "arc", "dv", "ku"]);
  function u(n2) {
    try {
      const t2 = new Intl.Locale(n2);
      return "function" == typeof t2.getTextInfo ? "rtl" === t2.getTextInfo().direction : t2.textInfo ? "rtl" === t2.textInfo.direction : c.has(t2.language);
    } catch {
      return false;
    }
  }
  const i = { fa: 6, ps: 6, "ar-SA": 6, "ar-AE": 6, "ar-BH": 6, "ar-DZ": 6, "ar-EG": 6, "ar-IQ": 6, "ar-JO": 6, "ar-KW": 6, "ar-LY": 6, "ar-OM": 6, "ar-QA": 6, "ar-SY": 6, "ar-YE": 6, "en-US": 7, "en-CA": 7, ja: 7, ko: 7, zh: 7, he: 7, hi: 7, "pt-BR": 7 };
  function s(n2, t2) {
    try {
      const r2 = new Intl.Locale(n2), e2 = "function" == typeof r2.getWeekInfo ? r2.getWeekInfo() : r2.weekInfo;
      if (e2) return e2[t2];
    } catch {
    }
  }
  const f = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  function l(n2) {
    const t2 = String(n2).trim().toLowerCase();
    return /^[0-6]$/.test(t2) ? +t2 : f.indexOf(t2);
  }
  function d(n2, t2) {
    const r2 = null == n2 ? -1 : l(n2);
    return f[r2 >= 0 ? r2 : (function(n3) {
      const t3 = s(n3, "firstDay");
      if (null != t3) return t3;
      if (void 0 !== i[n3]) return i[n3];
      const r3 = n3.split("-")[0];
      return void 0 !== i[r3] ? i[r3] : 1;
    })(t2) % 7];
  }
  function y(n2) {
    const t2 = s(n2, "minimalDays");
    if (t2) return t2;
    try {
      const t3 = new Intl.Locale(n2).maximize().region;
      return t3 && "AD AT AX BE BG CH CZ DE DK EE ES FI FJ FO FR GB GF GG GI GP GR HU IE IM IS IT JE LI LT LU MC MQ NL NO PL PT RE RU SE SJ SK SM VA".includes(t3) ? 4 : 1;
    } catch {
      return 4;
    }
  }
  function p(n2, t2) {
    if (!t2) return n2;
    try {
      return new Intl.Locale(n2, { numberingSystem: t2 }).toString();
    } catch {
      return n2;
    }
  }
  function I$1(n2) {
    return n2 || ("undefined" != typeof document && document.documentElement.lang ? document.documentElement.lang : "undefined" != typeof navigator ? navigator.language : "en-US");
  }
  function w(n2, t2 = "short", r2 = null, e2 = d(null, n2)) {
    const a2 = new Intl.DateTimeFormat(p(n2, r2), { weekday: t2 }), o2 = f.indexOf(e2);
    return Array.from({ length: 7 }, (n3, t3) => a2.format(new Date(2024, 0, 7 + o2 + t3)));
  }
  const e = Object.freeze({ today: "Today", clear: "Clear", clearDate: "Clear date", datePicker: "Date picker", rangePresets: "Date range presets", calendarNavigation: "Calendar navigation", monthSelection: "Month selection", yearSelection: "Year selection", previousMonth: "Previous month", nextMonth: "Next month", previousDecade: "Previous 20 years", nextDecade: "Next 20 years", selectMonth: "Select month", selectYear: "Select year", weekNumber: "Week number", selected: "selected", rangeStart: "range start", rangeEnd: "range end", rangeSelected: "{start} to {end}", formatHint: "Format: {format}", invalidDate: "Enter a date like {example}", dateUnavailable: "This date is not available", pleaseSelectDate: "Please select a date", dateTooEarly: "Date must be {date} or later", dateTooLate: "Date must be {date} or earlier", rangeTooShort: "Choose at least {nights}", rangeTooLong: "Choose at most {nights}", rangeUnavailable: "The range includes unavailable dates", rangeIncomplete: "Select an end date", minNightsHint: "Minimum stay: {nights}", maxNightsHint: "Maximum: {nights}", nights: { one: "{n} night", other: "{n} nights" } }), t = /* @__PURE__ */ new Map();
  function a$1(e2, a2) {
    t.set(e2, Object.freeze({ ...a2 }));
  }
  function n(a2, n2) {
    const o2 = (a2 || "en").toLowerCase().split("-")[0], r2 = "en" === o2 ? e : t.get(o2), i2 = { ...e };
    if (r2 && Object.assign(i2, r2), n2 && "object" == typeof n2) for (const [t2, a3] of Object.entries(n2)) ("string" == typeof a3 && a3.length > 0 || "string" == typeof a3?.other && "object" == typeof e[t2]) && (i2[t2] = a3);
    return i2;
  }
  function o(e2, t2, a2) {
    return r("string" == typeof e2 ? e2 : e2[a2.plural.select(t2)] ?? e2.other, { n: a2.number.format(t2) });
  }
  function r(e2, t2) {
    return e2.replace(/\{(\w+)\}/g, (e3, a2) => a2 in t2 ? t2[a2] : e3);
  }
  const _ = `:host{--idp-font-family: system-ui, -apple-system, sans-serif;--idp-primary: #2563eb;--idp-bg: #ffffff;--idp-text: #1f2937;--idp-border: #d1d5db;--idp-hover: #f3f4f6;--idp-selected-bg: var(--idp-primary);--idp-selected-text: #ffffff;--idp-today-border: var(--idp-primary);--idp-disabled: #9ca3af;--idp-radius: 8px;--idp-day-size: 40px;--idp-font-size: 14px;--idp-range-bg: #dbeafe;--idp-range-text: var(--idp-text);--idp-muted: #6b7280;--idp-error: #dc2626;--idp-z-index: 1000;--idp-input-min-width: 200px;--idp-calendar-min-width: 300px;display:inline-block;font-family:var(--idp-font-family);font-size:var(--idp-font-size);color:var(--idp-text);position:relative}@media(prefers-color-scheme:dark){:host{--idp-bg: #1f2937;--idp-text: #f9fafb;--idp-border: #4b5563;--idp-hover: #374151;--idp-range-bg: #1e3a5f;--idp-muted: #9ca3af}}[hidden]{display:none!important}.idp-nav-btn,.idp-clear-btn,.idp-header-btn,.idp-year-cell,.idp-month-cell,.idp-day,.idp-footer-btn,.idp-preset-btn{background:none;border:none;cursor:pointer;color:var(--idp-text);font:inherit;transition:background .15s}.idp-nav-btn:hover,.idp-header-btn:hover,.idp-year-cell:hover,.idp-month-cell:hover,.idp-footer-btn:hover,.idp-preset-btn:hover,.idp-day:hover:not([aria-disabled=true]){background:var(--idp-hover)}.idp-nav-btn:focus-visible,.idp-clear-btn:focus-visible,.idp-header-btn:focus-visible,.idp-year-cell:focus-visible,.idp-month-cell:focus-visible,.idp-footer-btn:focus-visible,.idp-preset-btn:focus-visible,.idp-day:focus-visible,.idp-dropdown:focus-visible{outline:2px solid var(--idp-primary);outline-offset:2px}.idp-day:focus-visible{z-index:1}.idp-input-wrapper{display:flex;align-items:center;gap:8px;border:1px solid var(--idp-border);border-radius:var(--idp-radius);padding:8px 12px;background:var(--idp-bg);cursor:pointer;min-width:var(--idp-input-min-width);transition:border-color .15s}.idp-input-wrapper:focus-within{border-color:var(--idp-primary);outline:2px solid color-mix(in srgb,var(--idp-primary) 25%,transparent);outline-offset:-1px}.idp-input-wrapper:has(.idp-input[aria-invalid=true]){border-color:var(--idp-error);outline:2px solid color-mix(in srgb,var(--idp-error) 25%,transparent)}.idp-hint,.idp-error,.idp-range-hint,.idp-alternate{font-size:12px;margin-top:4px;color:var(--idp-muted)}.idp-range-hint,.idp-alternate{text-align:center}.idp-error{color:var(--idp-error)}:host(:disabled) .idp-input-wrapper,:host([disabled]) .idp-input-wrapper{opacity:.5;cursor:not-allowed;pointer-events:none}.idp-input{border:none;background:transparent;color:var(--idp-text);font:inherit;outline:none;flex:1;min-width:0;cursor:pointer}.idp-input::placeholder{color:var(--idp-muted);opacity:1}.idp-calendar-icon{flex-shrink:0;width:20px;height:20px;color:var(--idp-muted)}.idp-clear-btn{flex-shrink:0;min-width:24px;min-height:24px;padding:2px;color:var(--idp-muted);border-radius:50%;display:flex;align-items:center;justify-content:center;line-height:1}.idp-clear-btn:hover{color:var(--idp-text);background:var(--idp-hover)}.idp-calendar{position:fixed;inset:-9999px auto auto -9999px;margin:0;color:var(--idp-text);font:inherit;background:var(--idp-bg);border:1px solid var(--idp-border);border-radius:var(--idp-radius);box-shadow:0 10px 25px #0000001a,0 4px 10px #0000000d;padding:16px;width:max-content;min-width:var(--idp-calendar-min-width);z-index:var(--idp-z-index);overflow-y:auto}:host([inline]) .idp-calendar{position:static;box-shadow:none;overflow-y:visible}.idp-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;gap:4px}.idp-nav-btn{border:1px solid transparent;border-radius:var(--idp-radius);padding:6px;display:flex;align-items:center;justify-content:center;min-width:36px;min-height:36px}.idp-nav-btn[aria-disabled=true]{opacity:.35;cursor:not-allowed;background:none}.idp-header-title{font-weight:600;font-size:15px;text-align:center;flex:1;display:flex;align-items:center;justify-content:center;gap:4px}.idp-header-btn{padding:4px 8px;border-radius:4px}.idp-header-dropdowns{gap:6px}.idp-dropdown{font:inherit;color:var(--idp-text);background:var(--idp-bg);border:1px solid var(--idp-border);border-radius:4px;padding:4px 24px 4px 8px;cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 6px center}:host([dir="rtl"]) .idp-dropdown{padding:4px 8px 4px 24px;background-position:left 6px center}.idp-dropdown:hover{border-color:var(--idp-primary)}.idp-year-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:8px 0}.idp-year-cell{padding:8px 4px;text-align:center;border-radius:var(--idp-radius)}.idp-year-cell.selected,.idp-month-cell.selected{background:var(--idp-selected-bg);color:var(--idp-selected-text)}.idp-year-cell[aria-disabled=true],.idp-month-cell[aria-disabled=true]{color:var(--idp-disabled);cursor:not-allowed;opacity:.4}.idp-year-cell[aria-disabled=true]:hover,.idp-month-cell[aria-disabled=true]:hover{background:none}.idp-month-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:8px 0}.idp-month-cell{padding:10px 4px;text-align:center;border-radius:var(--idp-radius)}.idp-grid{min-width:100%;border-collapse:separate;border-spacing:0 1px}.idp-grid th,.idp-grid td{padding:0;text-align:center}.idp-weekday{font-size:12px;font-weight:500;color:var(--idp-muted);padding:4px 0 8px;user-select:none}.idp-day{display:flex;align-items:center;justify-content:center;width:max(24px,var(--idp-day-size));height:max(24px,var(--idp-day-size));border-radius:50%;position:relative;user-select:none;margin:0 auto;transition:background .15s,color .15s}.idp-day.outside{color:var(--idp-muted);opacity:.4}.idp-day.today{border:2px solid var(--idp-today-border)}.idp-day.selected{background:var(--idp-selected-bg);color:var(--idp-selected-text);font-weight:600;opacity:1}.idp-day.selected.today{border-color:var(--idp-selected-text)}.idp-day[aria-disabled=true]{color:var(--idp-disabled);cursor:not-allowed;opacity:.4}.idp-day.in-range{background:var(--idp-range-bg);color:var(--idp-range-text);border-radius:0;opacity:1}.idp-day.range-start,.idp-day.range-end{background:var(--idp-selected-bg);color:var(--idp-selected-text);opacity:1}.idp-day.range-start{border-start-start-radius:50%;border-end-start-radius:50%;border-start-end-radius:0;border-end-end-radius:0}.idp-day.range-end{border-start-end-radius:50%;border-end-end-radius:50%;border-start-start-radius:0;border-end-start-radius:0}.idp-day.range-start.range-end{border-radius:50%}.idp-day.checkout-only:not(.range-end){color:var(--idp-muted)}.idp-footer{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid var(--idp-border);gap:8px}.idp-footer-btn{border:1px solid var(--idp-border);border-radius:var(--idp-radius);padding:6px 12px;font-size:13px}.idp-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}:host([dir="rtl"]){direction:rtl}.idp-has-presets{display:flex;gap:0}.idp-presets{display:flex;flex-direction:column;gap:2px;padding:8px;border-inline-end:1px solid var(--idp-border);min-width:120px;max-width:160px}.idp-calendar-main{flex:1;min-width:0}.idp-preset-btn{border:1px solid transparent;border-radius:var(--idp-radius);padding:6px 10px;font-size:13px;text-align:start;white-space:nowrap}.idp-preset-btn.active{background:var(--idp-primary);color:var(--idp-selected-text)}@media(max-width:500px){.idp-has-presets{flex-direction:column}.idp-presets{flex-direction:row;overflow-x:auto;border-inline-end:none;border-block-end:1px solid var(--idp-border);max-width:none;min-width:0}}.idp-grid .idp-week-number,.idp-week-number-header{font-size:11px;font-weight:400;color:var(--idp-muted);opacity:.6;user-select:none}.idp-months-container{display:flex;gap:16px}.idp-month-panel{flex:1;min-width:280px}@media(max-width:600px){.idp-months-container{flex-direction:column}}@media(max-width:400px){.idp-calendar{min-width:unset;width:100%;padding:12px}.idp-day{--idp-day-size: 36px}}@media(forced-colors:active){.idp-day.selected,.idp-day.range-start,.idp-day.range-end,.idp-year-cell.selected,.idp-month-cell.selected,.idp-preset-btn.active{outline:2px solid Highlight;outline-offset:-2px}.idp-day.today{border:2px solid CanvasText}.idp-day.in-range{border:1px dashed Highlight}.idp-day[aria-disabled=true]{color:GrayText}.idp-day:focus-visible,.idp-nav-btn:focus-visible,.idp-header-btn:focus-visible,.idp-footer-btn:focus-visible,.idp-preset-btn:focus-visible,.idp-year-cell:focus-visible,.idp-month-cell:focus-visible{outline:3px solid CanvasText;outline-offset:2px}.idp-calendar{border:2px solid ButtonText}}@keyframes idp-open{0%{opacity:0;transform:scale(.95) translateY(-4px)}to{opacity:1;transform:scale(1) translateY(0)}}@keyframes idp-open-from-top{0%{opacity:0;transform:scale(.95) translateY(4px)}to{opacity:1;transform:scale(1) translateY(0)}}.idp-calendar.idp-animating-in{animation:idp-open .15s ease-out forwards}.idp-calendar[data-placement=top].idp-animating-in{animation-name:idp-open-from-top}.idp-calendar.idp-animating-out{animation:idp-open .15s ease-out reverse forwards}.idp-calendar[data-placement=top].idp-animating-out{animation-name:idp-open-from-top}@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition-duration:0s!important;animation-duration:0s!important}}@media(pointer:coarse){.idp-day{--idp-day-size: 44px}.idp-nav-btn{min-width:44px;min-height:44px}}`;
  let M = null, S = false;
  const E = '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 4L6 8L10 12"/></svg>', C = '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 4L10 8L6 12"/></svg>', O = '<svg aria-hidden="true" focusable="false" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>';
  function Y(e2) {
    const i2 = $d07e34cce18680fd$export$b4a036af3fc0b032(e2, o$1("gregory"));
    return new Date(i2.year, i2.month - 1, i2.day);
  }
  function A(t2) {
    return "islamic" === t2 ? "islamic-umalqura" : t2;
  }
  let L = null;
  function T(e2) {
    return $d07e34cce18680fd$export$b4a036af3fc0b032($ad063034c8620db8$export$d0bdf45af03a6ea3((function() {
      if (L) return L;
      try {
        L = Intl.DateTimeFormat().resolvedOptions().timeZone;
      } catch {
        L = "UTC";
      }
      return L;
    })()), e2);
  }
  const I = { today: (t2) => t2, monthStart: $ad063034c8620db8$export$a5a3b454ada2268e, startOfMonth: $ad063034c8620db8$export$a5a3b454ada2268e, monthEnd: $ad063034c8620db8$export$a2258d9c4118825c, endOfMonth: $ad063034c8620db8$export$a2258d9c4118825c, prevMonthStart: (t2) => $ad063034c8620db8$export$a5a3b454ada2268e(t2.subtract({ months: 1 })), prevMonthEnd: (t2) => $ad063034c8620db8$export$a5a3b454ada2268e(t2).subtract({ days: 1 }), yearStart: $ad063034c8620db8$export$f91e89d3d0406102, startOfYear: $ad063034c8620db8$export$f91e89d3d0406102, yearEnd: $ad063034c8620db8$export$8b7aa55c66d5569e, endOfYear: $ad063034c8620db8$export$8b7aa55c66d5569e };
  function W(e2, i2, n2, s2) {
    const a2 = T(i2), o2 = e2.match(/^[+-]\d+(?=d$)/), d2 = e2.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    let l2 = Object.hasOwn(I, e2) ? I[e2](a2) : o2 ? a2.add({ days: +o2[0] }) : d2 ? $d07e34cce18680fd$export$b4a036af3fc0b032(new $2aaf608024c21ca1$export$99faa760c7908e4f(+d2[1], +d2[2], +d2[3]), i2) : null;
    return l2 ? (n2 && l2.compare(n2) < 0 && (l2 = n2), s2 && l2.compare(s2) > 0 && (l2 = s2), l2) : null;
  }
  function z(t2) {
    return (t2 || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }
  function F(t2, e2) {
    if (!t2) return null;
    try {
      const i2 = JSON.parse(t2);
      return e2(i2) ? i2 : null;
    } catch {
      return null;
    }
  }
  function N(t2, e2, i2 = null, n2) {
    const s2 = p(t2, i2), r2 = (t3, i3 = A(e2)) => new Intl.DateTimeFormat(s2, { ...t3, calendar: i3 });
    return { short: r2({ year: "numeric", month: "2-digit", day: "2-digit" }), monthYear: r2({ year: "numeric", month: "long" }), month: r2({ month: "long" }), year: r2({ year: "numeric" }), dayLabel: r2({ weekday: "long", year: "numeric", month: "long", day: "numeric" }), gregorian: r2({ year: "numeric", month: "short", day: "numeric" }, "gregory"), number: new Intl.NumberFormat(s2, { useGrouping: false }), plural: new Intl.PluralRules(t2), weekdaysNarrow: w(t2, "narrow", i2, n2), weekdaysLong: w(t2, "long", i2, n2) };
  }
  function R(t2, e2) {
    return t2 ? e2.short.format(Y(t2)) : "";
  }
  function B(t2, e2) {
    return e2.monthYear.format(Y(t2));
  }
  const P = (t2) => {
    const e2 = parseInt(t2);
    return e2 >= 0 ? e2 : null;
  };
  function j(t2, e2) {
    const { type: n2, locale: r2, firstDayOfWeek: a2, t: o2, i: h } = t2, c2 = "week" === n2, u2 = c2 ? $ad063034c8620db8$export$42c81a444fbfb5d4(e2, r2, a2) : "month" === n2 ? $ad063034c8620db8$export$a5a3b454ada2268e(e2) : "year" === n2 ? $ad063034c8620db8$export$f91e89d3d0406102(e2) : e2, p2 = c2 ? $ad063034c8620db8$export$ef8b6d9133084f4e(e2, r2, a2) : u2, f2 = t2.disablePast && (!o2 || u2.compare(o2) > 0) ? u2 : o2, b = t2.disableFuture && (!h || p2.compare(h) < 0) ? p2 : h;
    return { ...t2, today: e2, min: f2, max: b };
  }
  function V(t2) {
    return { viewEra: t2.era, viewYear: t2.year, viewMonth: t2.month };
  }
  function H(t2, e2 = 0) {
    const { calendar: i2, viewEra: n2, viewYear: s2, viewMonth: a2 } = t2, o2 = n2 ? new $2aaf608024c21ca1$export$99faa760c7908e4f(i2, n2, s2, a2, 1) : new $2aaf608024c21ca1$export$99faa760c7908e4f(i2, s2, a2, 1);
    return e2 ? o2.add({ months: e2 }) : o2;
  }
  function q(t2) {
    const e2 = (t3) => ot(t3, o$1("gregory")), i2 = [];
    for (const n3 of Array.isArray(t2) ? t2 : []) {
      const [t3, s2 = t3, r2] = "string" == typeof n3 ? n3.split("/") : [];
      void 0 === r2 && e2(t3) && e2(s2) && i2.push(t3 <= s2 ? [t3, s2] : [s2, t3]);
    }
    i2.sort((t3, e3) => t3[0] < e3[0] ? -1 : 1);
    const n2 = [];
    for (const t3 of i2) {
      const e3 = n2[n2.length - 1];
      e3 && t3[0] <= e3[1] ? t3[1] > e3[1] && (e3[1] = t3[1]) : n2.push(t3);
    }
    return n2.length ? n2 : null;
  }
  function U(t2, e2) {
    return { ...t2, ...e2 };
  }
  const G = (t2, e2) => t2.compare(e2) <= 0 ? [t2, e2] : [e2, t2];
  function K(t2, e2) {
    if ("range" === t2.type) {
      const i2 = t2.rangeStart;
      if (Q(t2)) {
        if (J(t2, i2, e2)) return $ad063034c8620db8$export$ea39ec197993aef0(e2, i2) ? U(t2, { rangeStart: null, focusedDate: e2 }) : t2;
        const [n2, s2] = G(i2, e2);
        return U(t2, { rangeStart: n2, rangeEnd: s2, focusedDate: e2 });
      }
      return tt(t2, e2) ? t2 : U(t2, { rangeStart: e2, rangeEnd: null, focusedDate: e2, selectedDate: null });
    }
    if ("multiple" !== t2.type && tt(t2, e2)) return t2;
    if ("week" === t2.type) return U(t2, { rangeStart: $ad063034c8620db8$export$42c81a444fbfb5d4(e2, t2.locale, t2.firstDayOfWeek), rangeEnd: $ad063034c8620db8$export$ef8b6d9133084f4e(e2, t2.locale, t2.firstDayOfWeek), focusedDate: e2 });
    if ("multiple" === t2.type) {
      const i2 = t2.selectedDates || [], n2 = i2.findIndex((t3) => $ad063034c8620db8$export$ea39ec197993aef0(t3, e2));
      let s2;
      if (n2 >= 0) s2 = [...i2.slice(0, n2), ...i2.slice(n2 + 1)];
      else {
        if (tt(t2, e2)) return t2;
        if (t2.maxDates && i2.length >= t2.maxDates) return t2;
        s2 = [...i2, e2];
      }
      return t2.sortDates && s2.sort((t3, e3) => t3.compare(e3)), U(t2, { selectedDates: s2, focusedDate: e2 });
    }
    return U(t2, { selectedDate: e2, focusedDate: e2 });
  }
  function J(t2, e2, i2) {
    const [n2, s2] = G(e2, i2), r2 = t2.excludeDisabled;
    if (tt(t2, n2) || ("nights" === r2 ? Z(t2, s2) : tt(t2, s2))) return "unavailable";
    if (r2) {
      for (let e3 = n2.add({ days: 1 }); e3.compare(s2) < 0; e3 = e3.add({ days: 1 })) if (tt(t2, e3)) return "unavailable";
    }
    const a2 = s2.compare(n2);
    return a2 < t2.minNights ? "short" : null != t2.maxNights && a2 > t2.maxNights ? "long" : null;
  }
  function Q(t2) {
    return "range" === t2.type && !!t2.rangeStart && !t2.rangeEnd && !tt(t2, t2.rangeStart);
  }
  function X(t2, e2, i2) {
    if (!i2) return false;
    const n2 = Math.abs(e2.compare(t2.rangeStart));
    return n2 > 0 && (n2 < t2.minNights || !!(i2.lo && e2.compare(i2.lo) < 0) || !!(i2.hi && e2.compare(i2.hi) > 0));
  }
  function Z(t2, e2) {
    return !!(t2.min && e2.compare(t2.min) < 0 || t2.max && e2.compare(t2.max) > 0);
  }
  function tt(t2, e2) {
    if (Z(t2, e2)) return true;
    const { o: i2, l: n2, disabledDatesFilter: s2 } = t2, r2 = i2 || s2 ? at(e2) : "";
    if (i2 && (function(t3, e3) {
      let i3 = 0, n3 = t3.length - 1;
      for (; i3 <= n3; ) {
        const s3 = i3 + n3 >> 1;
        if (t3[s3][1] < e3) i3 = s3 + 1;
        else {
          if (!(t3[s3][0] > e3)) return true;
          n3 = s3 - 1;
        }
      }
      return false;
    })(i2, r2)) return true;
    if (!n2 && !s2) return false;
    const a2 = (function(t3) {
      return Y(t3).getDay();
    })(e2);
    if (n2 && n2.includes(a2)) return true;
    if (s2) try {
      return !!s2({ year: e2.year, month: e2.month, day: e2.day, dayOfWeek: a2, iso: r2 });
    } catch {
    }
    return false;
  }
  function et(t2) {
    return "week" !== t2.type || !t2.hoveredDate || t2.rangeStart ? null : { start: $ad063034c8620db8$export$42c81a444fbfb5d4(t2.hoveredDate, t2.locale, t2.firstDayOfWeek), end: $ad063034c8620db8$export$ef8b6d9133084f4e(t2.hoveredDate, t2.locale, t2.firstDayOfWeek) };
  }
  function it(t2, e2, i2) {
    if ("range" !== t2.type && "week" !== t2.type) return false;
    if (i2) return e2.compare(i2.start) >= 0 && e2.compare(i2.end) <= 0;
    const n2 = t2.rangeStart, s2 = t2.rangeEnd || t2.hoveredDate;
    if (!n2 || !s2) return false;
    const r2 = n2.compare(s2) <= 0 ? n2 : s2, a2 = n2.compare(s2) <= 0 ? s2 : n2;
    return e2.compare(r2) >= 0 && e2.compare(a2) <= 0;
  }
  function nt(t2, e2, i2) {
    if ("range" !== t2.type && "week" !== t2.type) return { isStart: false, isEnd: false };
    if (i2) return { isStart: $ad063034c8620db8$export$ea39ec197993aef0(e2, i2.start), isEnd: $ad063034c8620db8$export$ea39ec197993aef0(e2, i2.end) };
    const n2 = t2.rangeEnd || t2.hoveredDate;
    return { isStart: t2.rangeStart && $ad063034c8620db8$export$ea39ec197993aef0(e2, t2.rangeStart), isEnd: n2 && $ad063034c8620db8$export$ea39ec197993aef0(e2, n2) };
  }
  function st(t2, e2) {
    let i2 = t2.focusedDate.add(e2);
    return t2.min && i2.compare(t2.min) < 0 && (i2 = t2.min), t2.max && i2.compare(t2.max) > 0 && (i2 = t2.max), U(t2, { focusedDate: i2, ...V(i2) });
  }
  function rt(t2, e2 = 1) {
    const i2 = H(t2), n2 = i2.add({ months: e2 - 1 });
    return { prev: !!t2.min && i2.compare($ad063034c8620db8$export$a5a3b454ada2268e(t2.min)) <= 0, next: !!t2.max && n2.compare($ad063034c8620db8$export$a5a3b454ada2268e(t2.max)) >= 0 };
  }
  function at(e2) {
    if (!e2) return "";
    const i2 = $d07e34cce18680fd$export$b4a036af3fc0b032(e2, o$1("gregory"));
    return `${lt(i2.year, 4)}-${lt(i2.month, 2)}-${lt(i2.day, 2)}`;
  }
  function ot(e2, i2) {
    if (!e2) return null;
    const n2 = e2.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!n2) return null;
    const [, s2, a2, o2] = n2.map(Number), d2 = new $2aaf608024c21ca1$export$99faa760c7908e4f(s2, a2, o2);
    return d2.year !== s2 || d2.month !== a2 || d2.day !== o2 ? null : $d07e34cce18680fd$export$b4a036af3fc0b032(d2, i2);
  }
  const dt = /^(\d{4}-\d{2}-\d{2})(?:\[u-ca=[a-z0-9-]+\])?$/, lt = (t2, e2) => String(t2).padStart(e2, "0");
  function ht(e2, n2, a2) {
    if (!e2) return null;
    if ("week" === n2) {
      const i2 = e2.match(/^(\d{4})-W(\d{2})$/);
      return i2 ? (function(e3, i3, n3) {
        if (i3 < 1 || i3 > 53) return null;
        const s2 = $ad063034c8620db8$export$42c81a444fbfb5d4(new $2aaf608024c21ca1$export$99faa760c7908e4f(e3, 1, 4), "en", "mon").add({ weeks: i3 - 1 });
        return n3 ? $d07e34cce18680fd$export$b4a036af3fc0b032(s2, n3) : s2;
      })(parseInt(i2[1]), parseInt(i2[2]), a2) : null;
    }
    if ("month" === n2 || "year" === n2) {
      let r2 = null;
      const o2 = e2.match("month" === n2 ? /^(\d{4})-(\d{2})$/ : /^(\d{4})$/);
      if (o2) {
        if (a2 && "gregory" !== a2.identifier) return null;
        r2 = ot(`${o2[1]}-${o2[2] || "01"}-01`, o$1("gregory"));
      } else {
        const t2 = e2.match(dt);
        r2 = t2 && ot(t2[1], o$1("gregory"));
      }
      if (!r2) return null;
      const d2 = a2 ? $d07e34cce18680fd$export$b4a036af3fc0b032(r2, a2) : r2;
      return "month" === n2 ? $ad063034c8620db8$export$a5a3b454ada2268e(d2) : $ad063034c8620db8$export$f91e89d3d0406102(d2);
    }
    return ot(e2, a2);
  }
  function ct(t2, e2, i2, n2, s2, r2) {
    if (!t2) return null;
    if ("week" !== e2) return ht(t2, e2, i2);
    const a2 = t2.includes("W") && ut(t2, e2, i2, n2, s2);
    return a2 ? a2[r2 ? "rangeEnd" : "rangeStart"] : ot(t2, i2);
  }
  function ut(t2, e2, i2, n2, s2) {
    const r2 = { selectedDate: null, rangeStart: null, rangeEnd: null, selectedDates: [] };
    if (!t2) return r2;
    if ("range" === e2) {
      const [e3, n3] = t2.split("/"), s3 = ot(e3, i2);
      if (!s3) return null;
      if (void 0 === n3) return { ...r2, rangeStart: s3 };
      const a3 = ot(n3, i2);
      return a3 ? s3.compare(a3) <= 0 ? { ...r2, rangeStart: s3, rangeEnd: a3 } : { ...r2, rangeStart: a3, rangeEnd: s3 } : null;
    }
    if ("multiple" === e2) {
      const e3 = [];
      for (const n3 of t2.split(",")) {
        const t3 = ot(n3.trim(), i2);
        t3 && !e3.some((e4) => $ad063034c8620db8$export$ea39ec197993aef0(e4, t3)) && e3.push(t3);
      }
      return e3.length ? { ...r2, selectedDates: e3 } : null;
    }
    if ("week" === e2) {
      const e3 = ht(t2, "week", i2), a3 = e3 ? e3.add({ days: 3 }) : ot(t2, i2);
      return a3 ? { ...r2, rangeStart: $ad063034c8620db8$export$42c81a444fbfb5d4(a3, n2, s2), rangeEnd: $ad063034c8620db8$export$ef8b6d9133084f4e(a3, n2, s2) } : null;
    }
    const a2 = ht(t2, e2, i2);
    return a2 ? { ...r2, selectedDate: a2 } : null;
  }
  function pt(t2, r2) {
    return "year" === r2 ? { start: $ad063034c8620db8$export$f91e89d3d0406102(t2), end: $ad063034c8620db8$export$8b7aa55c66d5569e(t2) } : { start: $ad063034c8620db8$export$a5a3b454ada2268e(t2), end: $ad063034c8620db8$export$a2258d9c4118825c(t2) };
  }
  function ft(t2, e2) {
    const n2 = $ad063034c8620db8$export$f91e89d3d0406102(H(t2)), s2 = t2.calendar.getMonthsInYear(n2), r2 = [];
    for (let t3 = 0; t3 < s2; t3++) {
      const i2 = n2.add({ months: t3 });
      r2.push({ value: i2.month, iso: at(i2), label: e2.month.format(Y(i2)), date: i2 });
    }
    return r2;
  }
  const bt = (t2) => "japanese" === t2.calendarId;
  function mt(e2, i2) {
    return bt(e2) ? $d07e34cce18680fd$export$b4a036af3fc0b032(i2, o$1("gregory")).year : i2.year;
  }
  function yt(e2, i2) {
    return bt(e2) ? $d07e34cce18680fd$export$b4a036af3fc0b032(new $2aaf608024c21ca1$export$99faa760c7908e4f(i2, 1, 1), e2.calendar) : new $2aaf608024c21ca1$export$99faa760c7908e4f(e2.calendar, i2, 1, 1);
  }
  function gt(t2, e2) {
    return bt(t2) ? t2.h.year.format(Y(e2)) : t2.h.number.format(e2.year);
  }
  function vt(t2, i2) {
    return bt(t2) ? t2.h.year.formatRange(Y(i2), Y($ad063034c8620db8$export$8b7aa55c66d5569e(i2))) : gt(t2, i2);
  }
  function wt(t2, e2, n2) {
    const s2 = [];
    for (let r2 = e2; r2 <= n2; r2++) {
      const e3 = yt(t2, r2), n3 = !!(t2.min && e3.compare($ad063034c8620db8$export$f91e89d3d0406102(t2.min)) < 0 || t2.max && e3.compare(t2.max) > 0);
      s2.push({ year: r2, date: e3, disabled: n3 });
    }
    return s2;
  }
  function xt(t2, e2) {
    let i2 = `<select class="idp-dropdown idp-month-dropdown" part="month-dropdown" data-action="dropdown-month" aria-label="${z(t2.labels.selectMonth)}">`;
    for (const n2 of e2) i2 += `<option value="${n2.iso}"${n2.value === t2.viewMonth ? " selected" : ""}>${z(n2.label)}</option>`;
    return i2 + "</select>";
  }
  function kt(t2) {
    const e2 = mt(t2, H(t2)), i2 = Math.min(t2.min ? mt(t2, t2.min) : e2 - 100, e2), n2 = Math.max(t2.max ? mt(t2, t2.max) : e2 + 20, e2);
    let s2 = `<select class="idp-dropdown idp-year-dropdown" part="year-dropdown" data-action="dropdown-year" aria-label="${z(t2.labels.selectYear)}">`;
    for (const { year: r2, date: a2 } of wt(t2, i2, n2)) s2 += `<option value="${at(a2)}"${r2 === e2 ? " selected" : ""}>${z(vt(t2, a2))}</option>`;
    return s2 + "</select>";
  }
  function $t(t2, e2, i2) {
    const n2 = "prev" === t2, s2 = n2 === !e2.u ? E : C;
    return `<button class="idp-nav-btn" part="nav-${t2}" data-action="${t2}-month" aria-label="${z(n2 ? e2.labels.previousMonth : e2.labels.nextMonth)}" type="button"${i2 ? ' aria-disabled="true"' : ""}>${s2}</button>`;
  }
  const Dt = [[1632, 1641], [1776, 1785], [1984, 1993], [2406, 2415], [2534, 2543], [2662, 2671], [2790, 2799], [2918, 2927], [3046, 3055], [3174, 3183], [3302, 3311], [3430, 3439], [3664, 3673], [3792, 3801], [3872, 3881], [4160, 4169], [6112, 6121], [6160, 6169]], _t = /* @__PURE__ */ new Map();
  function Mt(t2, e2) {
    const i2 = `${t2}::${e2}`, n2 = _t.get(i2);
    if (n2) return n2;
    let s2 = "YMD";
    try {
      const i3 = A(e2), n3 = new Intl.DateTimeFormat(t2, { year: "numeric", month: "2-digit", day: "2-digit", calendar: i3 }).formatToParts(new Date(2024, 5, 17)).filter((t3) => "year" === t3.type || "month" === t3.type || "day" === t3.type).map((t3) => t3.type[0].toUpperCase()).join("");
      "YMD" !== n3 && "DMY" !== n3 && "MDY" !== n3 || (s2 = n3);
    } catch {
    }
    return _t.set(i2, s2), s2;
  }
  const St = /[/.\-\s]/;
  function Et(t2, e2, i2, n2) {
    if (!t2 || "string" != typeof t2) return null;
    const s2 = t2.trim();
    if (!s2) return null;
    const a2 = (function(t3) {
      if (!t3) return t3;
      let e3 = "";
      for (let i3 = 0; i3 < t3.length; i3++) {
        const n3 = t3.charCodeAt(i3);
        if (n3 >= 48 && n3 <= 57) {
          e3 += t3[i3];
          continue;
        }
        let s3 = null;
        for (const [t4, e4] of Dt) if (n3 >= t4 && n3 <= e4) {
          s3 = String(n3 - t4);
          break;
        }
        e3 += s3 ?? t3[i3];
      }
      return e3;
    })(s2).replace(/^[^0-9]+/, "");
    let o2 = n2 && "auto" !== n2 ? n2 : Mt(i2, e2);
    ["YMD", "DMY", "MDY"].includes(o2) || (o2 = "YMD");
    let d2 = a2.split(St).filter(Boolean);
    if (1 === d2.length && /^\d{8}$/.test(d2[0])) {
      const t3 = d2[0];
      d2 = "YMD" === o2 ? [t3.slice(0, 4), t3.slice(4, 6), t3.slice(6)] : [t3.slice(0, 2), t3.slice(2, 4), t3.slice(4)];
    }
    if (3 !== d2.length) return null;
    if (!d2.every((t3) => /^\d+$/.test(t3))) return null;
    const l2 = d2.map((t3) => t3.length);
    if (l2.every((t3) => t3 <= 2)) return null;
    const h = d2.map(Number);
    if (h.some((t3) => t3 < 0)) return null;
    const c2 = l2.findIndex((t3) => t3 >= 3);
    let p2, f2, b;
    return 0 === c2 || -1 === c2 && "YMD" === o2 ? [p2, f2, b] = h : 2 === c2 || -1 === c2 && "DMY" === o2 ? "MDY" === o2 ? [f2, b, p2] = h : [b, f2, p2] = h : -1 === c2 && "MDY" === o2 ? [f2, b, p2] = h : "YMD" === o2 ? [p2, f2, b] = h : "DMY" === o2 ? [b, f2, p2] = h : [f2, b, p2] = h, (function(t3, e3, i3, n3) {
      if (!Number.isFinite(t3) || !Number.isFinite(e3) || !Number.isFinite(i3)) return null;
      if (t3 < 1 || e3 < 1 || e3 > 13 || i3 < 1 || i3 > 31) return null;
      try {
        const s3 = o$1(n3), a3 = new $2aaf608024c21ca1$export$99faa760c7908e4f(s3, t3, e3, i3);
        return a3.year !== t3 || a3.month !== e3 || a3.day !== i3 ? null : a3;
      } catch {
        return null;
      }
    })(p2, f2, b, e2);
  }
  const Ct = (t2) => t2 && "object" == typeof t2 && !Array.isArray(t2);
  let Ot = null;
  const Yt = ["date", "range", "week", "multiple", "month", "year"], At = /* @__PURE__ */ new Set(["dropdown", "dropdown-months", "dropdown-years"]);
  function Lt(t2) {
    const e2 = parseInt(t2);
    return e2 > 0 ? e2 : null;
  }
  function Tt(t2) {
    return { year: t2.year, month: t2.month, day: t2.day };
  }
  const It = "undefined" != typeof HTMLElement ? HTMLElement : class {
  };
  class Wt extends It {
    static formAssociated = true;
    static get observedAttributes() {
      return ["calendar", "locale", "numerals", "value", "type", "min", "max", "for", "inline", "disabled", "readonly", "required", "placeholder", "show-alternate", "name", "disabled-dates", "disable-weekends", "date-separator", "max-dates", "sort-dates", "months", "presets", "no-animation", "show-week-numbers", "hide-outside-days", "allow-input", "labels", "date-format", "caption-layout", "fixed-weeks", "first-day-of-week", "disabled-days-of-week", "disable-past", "disable-future", "min-nights", "max-nights", "exclude-disabled"];
    }
    constructor() {
      super(), this.attachShadow({ mode: "open", delegatesFocus: true });
      const t2 = (function() {
        if (S) return M;
        if (S = true, "undefined" == typeof CSSStyleSheet) return null;
        try {
          const t3 = new CSSStyleSheet();
          t3.replaceSync(_), M = t3;
        } catch {
          M = null;
        }
        return M;
      })();
      if (t2 && "adoptedStyleSheets" in this.shadowRoot) this.shadowRoot.adoptedStyleSheets = [t2];
      else {
        const t3 = document.createElement("style");
        t3.textContent = _, this.shadowRoot.appendChild(t3);
      }
      try {
        this.p = this.attachInternals();
      } catch {
        this.p = null;
      }
      this.m = null, this.v = "days", this.k = null, this.$ = null, this._ = null, this.S = this.C.bind(this), this.O = this.A.bind(this), this.L = this.T.bind(this), this.I = null, this.W = null, this.F = null, this.N = null, this.R = false, this.B = false, this.P = "", this.j = void 0, this.V = null;
    }
    connectedCallback() {
      if (!this.m && (this.H(), void 0 !== this.j)) {
        const t2 = this.j;
        this.j = void 0, this.q(t2, false);
      }
      this.U(), this.G(), this.K(), this.J(), this.X(), this.Z(), requestAnimationFrame(() => this.Z());
    }
    disconnectedCallback() {
      this.tt(), this.et(), document.removeEventListener("click", this.S), document.removeEventListener("keydown", this.O), Ot === this && (Ot = null), this.m?.isOpen && !this.m.inline && (this.m = U(this.m, { isOpen: false }), this.it());
    }
    attributeChangedCallback(e2, i2, n2) {
      if (i2 !== n2 && this.m) switch (e2) {
        case "calendar":
        case "locale":
        case "numerals":
        case "type":
        case "min":
        case "max":
        case "disabled-dates":
        case "disable-weekends":
        case "first-day-of-week":
        case "disabled-days-of-week":
        case "disable-past":
        case "disable-future":
        case "min-nights":
        case "max-nights":
        case "exclude-disabled": {
          const e3 = this.m, { type: i3, selectedDate: n3 } = e3, s2 = "month" !== i3 && "year" !== i3 || !n3 ? this.value : at(n3), r2 = this.v;
          this.H(s2);
          const a2 = this.m.calendar;
          this.m = U(this.m, { isOpen: e3.isOpen }), this.m.type === i3 && (this.v = r2, this.m = U(this.m, { focusedDate: $d07e34cce18680fd$export$b4a036af3fc0b032(e3.focusedDate, a2), ...V($d07e34cce18680fd$export$b4a036af3fc0b032(H(e3), a2)) })), this.X(), this.U(), this.J(), this.nt();
          break;
        }
        case "value":
          this.q(n2, false);
          break;
        case "inline":
          this.st(this.hasAttribute("inline"));
          break;
        case "disabled":
        case "readonly":
          (this.rt() || this.hasAttribute("readonly")) && this.close(), this.U();
          break;
        case "fixed-weeks":
          this.m = U(this.m, { fixedWeeks: this.hasAttribute("fixed-weeks") }), this.U();
          break;
        case "allow-input":
          this.P = "", this.U(), this.J();
          break;
        case "for":
          this.K(), this.U(), this.J();
          break;
        case "required":
          this.U(), this.J();
          break;
        case "max-dates":
          this.m = U(this.m, { maxDates: Lt(n2) }), this.U(), this.J();
          break;
        case "sort-dates": {
          const t2 = this.hasAttribute("sort-dates"), e3 = { sortDates: t2 };
          t2 && this.m.selectedDates.length > 1 && (e3.selectedDates = [...this.m.selectedDates].sort((t3, e4) => t3.compare(e4))), this.m = U(this.m, e3), this.U(), this.J();
          break;
        }
        case "presets":
          this.ot = F(n2, Array.isArray), this.U();
          break;
        case "labels":
          this.F = F(n2, Ct), this.dt();
          break;
        case "date-separator":
          this.U(), this.J(), this.nt();
          break;
        case "placeholder":
        case "show-alternate":
        case "show-week-numbers":
        case "hide-outside-days":
        case "months":
        case "no-animation":
        case "caption-layout":
        case "date-format":
          this.U();
      }
    }
    lt() {
      const t2 = this.F, e2 = this.N;
      return t2 || e2 ? { ...t2 || {}, ...e2 || {} } : null;
    }
    dt() {
      this.m && (this.m = U(this.m, { labels: n(this.m.locale, this.lt()) }), this.U());
    }
    get value() {
      return this.m ? (function(e2) {
        if (!e2) return "";
        const { type: i2, selectedDate: n2 } = e2;
        if ("range" === i2) {
          const t2 = at(e2.rangeStart), i3 = at(e2.rangeEnd);
          return t2 && i3 ? `${t2}/${i3}` : t2;
        }
        if ("multiple" === i2) return (e2.selectedDates || []).map(at).join(",");
        if ("week" === i2) {
          if (!e2.rangeStart || !e2.rangeEnd) return "";
          const { year: i3, week: n3 } = (function(e3) {
            const i4 = $ad063034c8620db8$export$42c81a444fbfb5d4($d07e34cce18680fd$export$b4a036af3fc0b032(e3, o$1("gregory")), "en", "mon").add({ days: 3 });
            return { year: i4.year, week: Math.floor(i4.compare(new $2aaf608024c21ca1$export$99faa760c7908e4f(i4.year, 1, 1)) / 7) + 1 };
          })(e2.rangeStart.add({ days: 3 }));
          return `${i3}-W${lt(n3, 2)}`;
        }
        if (("month" === i2 || "year" === i2) && n2) {
          if ("gregory" === e2.calendarId) return "month" === i2 ? `${lt(n2.year, 4)}-${lt(n2.month, 2)}` : lt(n2.year, 4);
          const { start: t2 } = pt(n2, i2);
          return `${at(t2)}[u-ca=${A(e2.calendarId)}]`;
        }
        return at(n2);
      })(this.m) : this.j ?? this.getAttribute("value") ?? "";
    }
    set value(t2) {
      this.q(t2, true);
    }
    get valueAsDate() {
      const t2 = this.m;
      return t2 && this.value ? "multiple" === t2.type || "range" === t2.type ? null : "week" === t2.type ? Y(ht(this.value, "week", t2.calendar)) : Y(t2.selectedDate) : null;
    }
    get calendarValue() {
      return this.m?.selectedDate || null;
    }
    get displayValue() {
      const t2 = this.m;
      if (!t2) return "";
      const e2 = this.h;
      if ("range" === t2.type || "week" === t2.type) return (function(t3, e3, i2) {
        return t3 ? e3 ? `${R(t3, i2)} – ${R(e3, i2)}` : R(t3, i2) : "";
      })(t2.rangeStart, t2.rangeEnd, e2);
      if ("multiple" === t2.type) {
        const i2 = this.getAttribute("date-separator") || ", ";
        return (t2.selectedDates || []).map((t3) => R(t3, e2)).join(i2);
      }
      return t2.selectedDate ? this.ht(t2.selectedDate) : "";
    }
    get rangeStart() {
      return this.m?.rangeStart ? at(this.m.rangeStart) : null;
    }
    get rangeEnd() {
      return this.m?.rangeEnd ? at(this.m.rangeEnd) : null;
    }
    ct() {
      const t2 = this.m, e2 = t2?.type || "date", i2 = { type: e2, value: this.value, formatted: this.displayValue };
      if ("multiple" === e2) return { ...i2, dates: (t2?.selectedDates || []).map(Tt) };
      if ("range" === e2 || "week" === e2) {
        const n3 = "range" === e2 || t2?.rangeEnd;
        return { ...i2, start: n3 && t2?.rangeStart ? Tt(t2.rangeStart) : null, end: n3 && t2?.rangeEnd ? Tt(t2.rangeEnd) : null };
      }
      const n2 = t2?.selectedDate;
      if ("month" === e2 || "year" === e2) {
        if (!n2) return { ...i2, calendar: null, start: null, end: null };
        const { start: t3, end: s2 } = pt(n2, e2);
        return { ...i2, calendar: "month" === e2 ? { year: n2.year, month: n2.month } : { year: n2.year }, start: at(t3), end: at(s2) };
      }
      return { ...i2, calendar: n2 ? Tt(n2) : null };
    }
    getValue() {
      const t2 = this.ct();
      return t2.value ? t2 : null;
    }
    setValue(t2) {
      this.q(t2, true);
    }
    clear() {
      this.q("", true);
    }
    open() {
      !this.m || this.m.inline || this.rt() || this.ut({ focus: true });
    }
    close() {
      this.m && !this.m.inline && this.ft();
    }
    goToMonth(t2, e2) {
      this.m = (function(t3, e3, i2) {
        const n2 = t3.focusedDate.set({ year: e3, month: i2, day: 1 });
        return U(t3, { focusedDate: n2, ...V(n2) });
      })(this.m, t2, e2), this.v = "days", this.bt();
    }
    get selectedDates() {
      return this.m?.selectedDates || [];
    }
    get mapDays() {
      return this.yt || null;
    }
    set mapDays(t2) {
      this.yt = "function" == typeof t2 ? t2 : null, this.m && this.bt();
    }
    get presets() {
      return this.gt || null;
    }
    set presets(t2) {
      this.gt = "string" == typeof t2 ? F(t2, Array.isArray) : Array.isArray(t2) ? t2 : null, this.m && this.U();
    }
    get disabledDatesFilter() {
      return this.vt || null;
    }
    set disabledDatesFilter(t2) {
      this.vt = "function" == typeof t2 ? t2 : null, this.m && (this.m = U(this.m, { disabledDatesFilter: this.vt }), this.U(), this.J());
    }
    get labels() {
      return this.m ? this.m.labels : n("en", null);
    }
    set labels(t2) {
      this.N = "string" == typeof t2 ? F(t2, Ct) : Ct(t2) ? t2 : null, this.dt();
    }
    get numerals() {
      return this.getAttribute("numerals");
    }
    set numerals(t2) {
      t2 ? this.setAttribute("numerals", t2) : this.removeAttribute("numerals");
    }
    get captionLayout() {
      return this.wt();
    }
    set captionLayout(t2) {
      t2 && "button" !== t2 ? this.setAttribute("caption-layout", t2) : this.removeAttribute("caption-layout");
    }
    get fixedWeeks() {
      return this.hasAttribute("fixed-weeks");
    }
    set fixedWeeks(t2) {
      t2 ? this.setAttribute("fixed-weeks", "") : this.removeAttribute("fixed-weeks");
    }
    get form() {
      return this.p?.form;
    }
    get name() {
      return this.getAttribute("name");
    }
    set name(t2) {
      this.xt("name", t2);
    }
    get type() {
      const t2 = this.getAttribute("type");
      return Yt.includes(t2) ? t2 : "date";
    }
    set type(t2) {
      this.xt("type", t2);
    }
    get validity() {
      return this.p?.validity;
    }
    get validationMessage() {
      return this.p?.validationMessage;
    }
    get willValidate() {
      return this.p?.willValidate;
    }
    checkValidity() {
      return this.p?.checkValidity();
    }
    reportValidity() {
      return this.p?.reportValidity();
    }
    formResetCallback() {
      this.P = "", this.q(this.getAttribute("value") || "", false);
    }
    formStateRestoreCallback(t2) {
      t2 && this.q(t2, false);
    }
    formDisabledCallback(t2) {
      this.B = t2, this.m && (t2 && this.close(), this.U());
    }
    xt(t2, e2) {
      null == e2 || false === e2 || "" === e2 ? this.removeAttribute(t2) : this.setAttribute(t2, String(e2));
    }
    rt() {
      return this.hasAttribute("disabled") || this.B;
    }
    H(t2) {
      let e2 = this.getAttribute("calendar") || "gregory";
      e$1(e2) || (console.warn(`Calendar "${e2}" not registered. Import 'intl-datepicker/calendars/${e2}' to enable it.`), e2 = "gregory");
      const i2 = I$1(this.getAttribute("locale")), n$1 = F(this.getAttribute("disabled-dates"), Array.isArray), s$1 = Lt(this.getAttribute("max-dates")), r2 = this.getAttribute("type") || "date", a2 = Yt.includes(r2);
      a2 || console.warn(`[intl-datepicker] Unknown type="${r2}". Valid types: ${Yt.join(", ")}. Falling back to "date".`);
      const o2 = this.getAttribute("numerals") || null;
      this.F = F(this.getAttribute("labels"), Ct);
      const d$1 = this.lt();
      this.kt = y(i2);
      const l$1 = (t3) => this.hasAttribute(t3), h = t2 ?? this.getAttribute("value");
      this.m = (function(t3 = {}) {
        const { calendarId: e3 = "gregory", locale: i3 = "en-US", numerals: n$12 = null, value: s$12 = null, type: r3 = "date", min: a3 = null, max: o3 = null, inline: d$12 = false, disabledDates: l$12 = null, disabledDatesFilter: h2 = null, disableWeekends: c2 = false, disabledDaysOfWeek: p2 = null, disablePast: f2 = false, disableFuture: g = false, minNights: v = null, maxNights: w2 = null, excludeDisabled: x = null, isRTL: $ = false, maxDates: D = null, sortDates: _2 = false, fixedWeeks: M2 = false, labels: S2 = null } = t3, E2 = o$1(e3), C2 = d(t3.firstDayOfWeek, i3);
        let O2 = null, Y2 = null, A2 = null, L2 = [];
        if (s$12) {
          const t4 = ut(s$12, r3, E2, i3, C2);
          t4 && ({ selectedDate: O2, rangeStart: Y2, rangeEnd: A2, selectedDates: L2 } = t4, "multiple" === r3 && (D && (L2 = L2.slice(0, D)), _2 && L2.sort((t5, e4) => t5.compare(e4))));
        }
        const I2 = new Set(c2 ? (function(t4) {
          const e4 = s(t4, "weekend");
          if (e4 && e4.length) return e4.map((t5) => t5 % 7);
          const i4 = t4.split("-")[0];
          return "fa" === i4 || "ps" === i4 || "ar" === i4 ? [5, 6] : [0, 6];
        })(i3) : []);
        for (const t4 of String(p2 ?? "").split(",")) {
          const e4 = l(t4);
          e4 >= 0 && I2.add(e4);
        }
        const W2 = j({ calendarId: e3, calendar: E2, locale: i3, numerals: n$12, type: r3, firstDayOfWeek: C2, selectedDate: O2, selectedDates: L2, rangeStart: Y2, rangeEnd: A2, isOpen: d$12, inline: d$12, t: ct(a3, r3, E2, i3, C2, false), i: ct(o3, r3, E2, i3, C2, true), disablePast: f2, disableFuture: g, hoveredDate: null, o: q(l$12), disabledDatesFilter: h2 || null, l: I2.size ? [...I2] : null, minNights: P(v) || 0, maxNights: P(w2), excludeDisabled: "nights" === x ? "nights" : null != x && false !== x ? "days" : null, u: $, maxDates: D || null, sortDates: _2, fixedWeeks: M2, labels: S2 || n(i3, null), h: N(i3, e3, n$12, C2) }, T(E2)), z2 = O2 || Y2 || L2[0] || W2.today;
        return Object.assign(W2, { focusedDate: z2, ...V(z2) });
      })({ calendarId: e2, locale: i2, numerals: o2, value: h || null, type: a2 ? r2 : "date", min: this.getAttribute("min") || null, max: this.getAttribute("max") || null, inline: this.hasAttribute("inline"), disabledDates: n$1, disabledDatesFilter: this.vt || null, disableWeekends: l$1("disable-weekends"), disabledDaysOfWeek: this.getAttribute("disabled-days-of-week"), disablePast: l$1("disable-past"), disableFuture: l$1("disable-future"), firstDayOfWeek: this.getAttribute("first-day-of-week"), minNights: this.getAttribute("min-nights"), maxNights: this.getAttribute("max-nights"), excludeDisabled: this.getAttribute("exclude-disabled"), isRTL: u(i2), maxDates: s$1, sortDates: l$1("sort-dates"), fixedWeeks: l$1("fixed-weeks"), labels: n(i2, d$1) }), this.h = this.m.h, this.v = this.$t(), h && !this.value && void 0 === t2 && this.Dt(h), this.ot = F(this.getAttribute("presets"), Array.isArray);
    }
    Dt(t2) {
      const { type: e2, calendarId: i2 } = this.m, n2 = "month" !== e2 && "year" !== e2 || "gregory" === i2 ? "" : ` For calendar="${i2}", use an ISO date such as "2024-07-22[u-ca=${i2}]".`;
      console.warn(`[intl-datepicker] Ignoring value "${t2}" for type="${e2}".${n2}`);
    }
    q(t2, e2) {
      if (!this.m) return void (this.j = t2 ?? "");
      const i2 = this.m, n2 = this.value, s2 = ut(t2 || "", i2.type, i2.calendar, i2.locale, i2.firstDayOfWeek);
      if (!s2) return void this.Dt(t2);
      let { selectedDate: r2, rangeStart: a2, rangeEnd: o2, selectedDates: d2 } = s2;
      "multiple" === i2.type && (i2.maxDates && (d2 = d2.slice(0, i2.maxDates)), i2.sortDates && d2.sort((t3, e3) => t3.compare(e3)));
      const l2 = { selectedDate: r2, rangeStart: a2, rangeEnd: o2, selectedDates: d2, hoveredDate: null }, h = r2 || a2 || d2[0];
      h && Object.assign(l2, { focusedDate: h, ...V(h) }), this.m = U(i2, l2), this.P = "", this.U(), this.J(), this.nt(), e2 && this.value !== n2 && this._t("intl-change", this.ct());
    }
    J() {
      if (!this.p || !this.m) return;
      const t2 = this.value;
      this.p.setFormValue(t2 || null);
      const e2 = this.$ || (this.k || this.hasAttribute("for") ? void 0 : this.Mt), i2 = this.m, { labels: n2, min: s2, max: r$12, type: a2 } = i2, o2 = (t3, i3) => this.p.setValidity({ [t3]: true }, i3, e2);
      if (this.P) return o2("badInput", this.P);
      if (this.hasAttribute("required")) {
        if (!t2) return o2("valueMissing", n2.pleaseSelectDate);
        if ("range" === a2 && !i2.rangeEnd) return o2("valueMissing", n2.rangeIncomplete);
      }
      const d2 = this.St();
      if (s2 && d2.some((t3) => t3.compare(s2) < 0)) return o2("rangeUnderflow", r(n2.dateTooEarly, { date: this.ht(s2) }));
      if (r$12 && d2.some((t3) => t3.compare(r$12) > 0)) return o2("rangeOverflow", r(n2.dateTooLate, { date: this.ht(r$12) }));
      const l2 = "range" === a2 && i2.rangeEnd ? J(i2, i2.rangeStart, i2.rangeEnd) : ("date" === a2 || "multiple" === a2 || "range" === a2) && d2.some((t3) => tt(i2, t3)) && "unavailable";
      if (l2) return o2("short" === l2 ? "tooShort" : "long" === l2 ? "tooLong" : "customError", this.Et(l2));
      this.p.setValidity({});
    }
    Et(t2) {
      const { labels: e2, minNights: i2, maxNights: n2, type: s2 } = this.m;
      return "short" === t2 || "long" === t2 ? r("short" === t2 ? e2.rangeTooShort : e2.rangeTooLong, { nights: this.Ct("short" === t2 ? i2 : n2) }) : "range" === s2 ? e2.rangeUnavailable : e2.dateUnavailable;
    }
    Ot(t2) {
      const e2 = this.m;
      if (Q(e2)) {
        const i2 = J(e2, e2.rangeStart, t2);
        return i2 && !$ad063034c8620db8$export$ea39ec197993aef0(t2, e2.rangeStart) ? this.Et(i2) : "";
      }
      return this.Yt(t2) ? "" : this.m.labels.dateUnavailable;
    }
    Ct(t2) {
      return o(this.m.labels.nights, t2, this.h);
    }
    At() {
      const { minNights: t2, maxNights: e2, labels: i2 } = this.m;
      if (!Q(this.m)) return "";
      const n2 = [];
      return t2 && n2.push(r(i2.minNightsHint, { nights: this.Ct(t2) })), null != e2 && n2.push(r(i2.maxNightsHint, { nights: this.Ct(e2) })), n2.join(" · ");
    }
    St() {
      const t2 = this.m;
      return "multiple" === t2.type ? t2.selectedDates || [] : "range" === t2.type || "week" === t2.type ? [t2.rangeStart, t2.rangeEnd].filter(Boolean) : t2.selectedDate ? [t2.selectedDate] : [];
    }
    Lt() {
      if (this.Tt) return;
      const t2 = document.createElement("template");
      t2.innerHTML = '\n      <div class="idp-input-wrapper" part="input-wrapper">\n        <slot name="input"><input class="idp-input" part="input" type="text"\n          role="combobox" aria-haspopup="dialog" aria-expanded="false" aria-controls="idp-calendar"\n          autocomplete="off" /></slot>\n        <button class="idp-clear-btn" data-action="clear" type="button" hidden><svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3L11 11M11 3L3 11"/></svg></button>\n        <svg aria-hidden="true" focusable="false" class="idp-calendar-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5">\n  <rect x="2" y="3" width="16" height="15" rx="2"/>\n  <path d="M2 7h16M6 1v4M14 1v4"/>\n</svg>\n      </div>\n      <div class="idp-hint" part="hint" id="idp-hint" hidden></div>\n      <div class="idp-error" part="error" id="idp-error" hidden></div>\n      <div class="idp-calendar" part="calendar" id="idp-calendar" role="dialog" hidden></div>\n      <div class="idp-sr-only" id="idp-live" aria-live="polite" aria-atomic="true"></div>\n    ', this.shadowRoot.appendChild(t2.content);
      const e2 = (t3) => this.shadowRoot.querySelector(t3);
      this.It = e2(".idp-input-wrapper"), this.Mt = e2(".idp-input"), this.Wt = e2(".idp-clear-btn"), this.zt = e2("#idp-hint"), this.Ft = e2("#idp-error"), this.Tt = e2("#idp-calendar"), this.Nt = e2("#idp-live");
    }
    U() {
      this.m && (this.Rt(), this.Lt(), this.Bt(), this.Pt());
    }
    Bt() {
      const t2 = this.m, e2 = this.Mt, i2 = this.hasAttribute("for"), n2 = this.hasAttribute("allow-input"), s2 = this.rt(), r2 = this.hasAttribute("readonly"), a2 = this.displayValue;
      this.It.hidden = i2, this.P || e2.value === a2 || (e2.value = a2), e2.placeholder = this.getAttribute("placeholder") || "", e2.readOnly = !n2 || r2, e2.disabled = s2, e2.setAttribute("aria-expanded", String(!!t2.isOpen && !t2.inline)), this.jt(e2, "aria-required", this.hasAttribute("required") ? "true" : null), this.jt(e2, "aria-invalid", this.P ? "true" : null), this.jt(e2, "inputmode", n2 ? "numeric" : null), this.Wt.hidden = !a2 || s2 || r2, this.Wt.setAttribute("aria-label", t2.labels.clearDate);
      const o2 = n2 && !i2;
      this.zt.hidden = !o2, o2 && (this.zt.textContent = this.Vt()), this.Ft.hidden = !this.P, this.Ft.textContent = this.P;
      const d2 = [o2 && "idp-hint", this.P && "idp-error"].filter(Boolean).join(" ");
      this.jt(e2, "aria-describedby", d2 || null);
    }
    Rt() {
      const t2 = this.m;
      return this.m = (function(t3) {
        const e2 = T(t3.calendar);
        return t3.today && !e2.compare(t3.today) ? t3 : j(t3, e2);
      })(t2), this.m !== t2 && (this.J(), true);
    }
    jt(t2, e2, i2) {
      null == i2 ? t2.removeAttribute(e2) : t2.getAttribute(e2) !== i2 && t2.setAttribute(e2, i2);
    }
    Z() {
      const t2 = this.Mt;
      if (!t2) return;
      let e2 = this.getAttribute("aria-label") || "";
      if (!e2) try {
        const t3 = this.p?.labels;
        t3 && (e2 = Array.from(t3, (t4) => t4.textContent.trim()).filter(Boolean).join(" "));
      } catch {
      }
      this.jt(t2, "aria-label", e2 || null);
    }
    Vt() {
      const { labels: t2 } = this.m, { format: e2, example: i2 } = this.Ht();
      return r(t2.formatHint, { format: e2, example: i2 });
    }
    Ht() {
      const t2 = this.m, e2 = t2.today.set({ day: Math.min(25, t2.calendar.getDaysInMonth(t2.today)) }), i2 = { year: "YYYY", month: "MM", day: "DD" };
      let n2 = "";
      const s2 = this.getAttribute("date-format");
      try {
        const r2 = this.h.short.formatToParts(Y(e2)), a2 = r2.filter((t3) => t3.type in i2), o2 = r2.find((t3) => "literal" === t3.type)?.value.trim() || "/", d2 = s2 && "auto" !== s2 ? s2 : Mt(t2.locale, t2.calendarId);
        n2 = 3 === a2.length ? d2.split("").map((t3) => i2[{ Y: "year", M: "month", D: "day" }[t3]]).join(o2) : "YYYY/MM/DD";
      } catch {
        n2 = "YYYY/MM/DD";
      }
      return { format: n2, example: R(e2, this.h) };
    }
    Pt() {
      const t2 = this.m, e2 = this.Tt, i2 = t2.inline, n2 = this.qt();
      this.Ut(), e2.classList.toggle("idp-has-presets", "" !== n2), e2.setAttribute("role", i2 ? "group" : "dialog"), this.jt(e2, "aria-modal", i2 ? null : "true"), e2.setAttribute("aria-label", t2.labels.datePicker), i2 || t2.isOpen ? e2.hidden = false : this.Gt || (e2.hidden = true), e2.innerHTML = `${n2}<div class="idp-calendar-main">${this.Kt()}</div>`;
    }
    Ut() {
      if ("undefined" == typeof HTMLElement || !Object.prototype.hasOwnProperty.call(HTMLElement.prototype, "popover")) return;
      const t2 = this.Tt, e2 = !this.m.inline;
      e2 && "manual" !== t2.getAttribute("popover") ? t2.setAttribute("popover", "manual") : !e2 && t2.hasAttribute("popover") && t2.removeAttribute("popover");
    }
    Jt() {
      const t2 = this.Tt;
      if (t2.hidden = false, t2.hasAttribute("popover")) try {
        t2.matches(":popover-open") || t2.showPopover();
      } catch {
      }
    }
    it() {
      const t2 = this.Tt;
      if (t2) {
        if (t2.hasAttribute("popover")) try {
          t2.matches(":popover-open") && t2.hidePopover();
        } catch {
        }
        t2.hidden = true;
      }
    }
    wt() {
      const t2 = this.getAttribute("caption-layout");
      return At.has(t2) ? t2 : "button";
    }
    Kt() {
      const t2 = this.Qt(), e2 = this.wt(), i2 = this.Xt();
      if ("years" === this.v || "months" === this.v || t2 <= 1) {
        let t3 = (function(t4, e3, i3 = "button", n3 = "idp-title-0") {
          const { viewMonth: s2, labels: r3 } = t4, a2 = t4.u;
          if ("years" === e3) return (function(t5, e4, i4) {
            const { labels: n4 } = t5, s3 = 20 * Math.floor(mt(t5, H(t5)) / 20), r4 = t5.h.number;
            return `
    <div class="idp-header" part="header" role="group" aria-label="${z(n4.yearSelection)}">
      <button class="idp-nav-btn" part="nav-prev" data-action="prev-decade" aria-label="${z(n4.previousDecade)}" type="button">
        ${e4}
      </button>
      <div class="idp-header-title" part="header-title">
        <button class="idp-header-btn" data-action="show-days" type="button">
          ${r4.format(s3)} – ${r4.format(s3 + 19)}
        </button>
      </div>
      <button class="idp-nav-btn" part="nav-next" data-action="next-decade" aria-label="${z(n4.nextDecade)}" type="button">
        ${i4}
      </button>
    </div>
  `;
          })(t4, a2 ? C : E, a2 ? E : C);
          if ("months" === e3) return (function(t5) {
            const { labels: e4 } = t5;
            return `
    <div class="idp-header" part="header" role="group" aria-label="${z(e4.monthSelection)}">
      <div class="idp-header-title" part="header-title">
        <button class="idp-header-btn" data-action="show-years" type="button" aria-label="${z(e4.selectYear)}">
          ${gt(t5, H(t5))} ${O}
        </button>
      </div>
    </div>
  `;
          })(t4);
          if ("button" !== i3) {
            const e4 = ft(t4, t4.h), a3 = rt(t4);
            let o3 = `<span class="idp-sr-only" id="${n3}">${B(H(t4), t4.h)}</span>`;
            if ("dropdown" === i3) o3 += xt(t4, e4) + kt(t4);
            else if ("dropdown-months" === i3) o3 += xt(t4, e4) + `<button class="idp-header-btn" data-action="show-years" type="button" aria-label="${z(r3.selectYear)}">${gt(t4, H(t4))} ${O}</button>`;
            else if ("dropdown-years" === i3) {
              const i4 = e4.find((t5) => t5.value === s2)?.label || "";
              o3 += `<button class="idp-header-btn" data-action="show-months" type="button" aria-label="${z(r3.selectMonth)}">${z(i4)}</button>` + kt(t4);
            }
            return `
      <div class="idp-header" part="header" role="group" aria-label="${z(r3.calendarNavigation)}">
        ${$t("prev", t4, a3.prev)}
        <div class="idp-header-title idp-header-dropdowns" part="header-title">
          ${o3}
        </div>
        ${$t("next", t4, a3.next)}
      </div>
    `;
          }
          const o2 = B(H(t4), t4.h), d2 = rt(t4);
          return `
    <div class="idp-header" part="header" role="group" aria-label="${z(r3.calendarNavigation)}">
      ${$t("prev", t4, d2.prev)}
      <div class="idp-header-title" part="header-title">
        <button class="idp-header-btn" data-action="show-months" type="button" aria-label="${z(`${o2}, ${r3.selectMonth}`)}">
          <span id="${n3}">${o2}</span> ${O}
        </button>
      </div>
      ${$t("next", t4, d2.next)}
    </div>
  `;
        })(this.m, this.v, e2);
        return "years" === this.v ? t3 += (function(t4) {
          const e3 = mt(t4, H(t4)), i3 = 20 * Math.floor(e3 / 20);
          let n3 = `<div class="idp-year-grid" role="group" aria-label="${z(t4.labels.yearSelection)}">`;
          for (const { year: s2, date: r3, disabled: a2 } of wt(t4, i3, i3 + 19)) {
            const i4 = s2 === e3;
            n3 += `<button class="idp-year-cell${i4 ? " selected" : ""}" part="year-cell" data-action="select-year" data-year="${s2}" data-iso="${at(r3)}" type="button"
      ${i4 ? 'aria-current="true"' : ""}
      ${a2 ? 'aria-disabled="true" disabled' : ""}>${z(vt(t4, r3))}</button>`;
          }
          return n3 + "</div>";
        })(this.m) : "months" === this.v ? t3 += (function(t4) {
          const { min: e3, max: i3 } = t4;
          let n3 = `<div class="idp-month-grid" role="group" aria-label="${z(t4.labels.monthSelection)}">`;
          for (const r3 of ft(t4, t4.h)) {
            const a2 = r3.value === t4.viewMonth, o2 = e3 && r3.date.compare($ad063034c8620db8$export$a5a3b454ada2268e(e3)) < 0 || i3 && r3.date.compare(i3) > 0;
            n3 += `<button class="idp-month-cell${a2 ? " selected" : ""}" part="month-cell" data-action="select-month" data-month="${r3.value}" data-iso="${r3.iso}" type="button"
      ${a2 ? 'aria-current="true"' : ""}
      ${o2 ? 'aria-disabled="true" disabled' : ""}>${z(r3.label)}</button>`;
          }
          return n3 + "</div>";
        })(this.m) : t3 += this.Zt(this.m, "idp-title-0"), t3 + i2;
      }
      const n2 = rt(this.m, t2);
      let r2 = '<div class="idp-months-container">';
      for (let e3 = 0; e3 < t2; e3++) {
        const i3 = this.te(e3), s2 = B(H(i3), this.h), a2 = '<span class="idp-nav-btn" style="visibility:hidden"></span>';
        r2 += `<div class="idp-month-panel">
        <div class="idp-header" part="header" role="group">
          ${0 === e3 ? $t("prev", this.m, n2.prev) : a2}
          <div class="idp-header-title" part="header-title">
            <span class="idp-header-btn" id="idp-title-${e3}">${s2}</span>
          </div>
          ${e3 === t2 - 1 ? $t("next", this.m, n2.next) : a2}
        </div>
        ${this.Zt(i3, `idp-title-${e3}`)}
      </div>`;
      }
      return r2 + "</div>" + i2;
    }
    Xt() {
      const { labels: t2, selectedDate: e2 } = this.m, i2 = this.At();
      let n2 = `${i2 ? `<div class="idp-range-hint" part="range-hint">${z(i2)}</div>` : ""}
      <div class="idp-footer" part="footer">
        <button class="idp-footer-btn" part="today-btn" data-action="today" type="button">${z(t2.today)}</button>
        <button class="idp-footer-btn" part="clear-btn" data-action="clear" type="button">${z(t2.clear)}</button>
      </div>
    `;
      var s2, r2;
      return this.hasAttribute("show-alternate") && e2 && (n2 += `<div class="idp-alternate" part="alternate">${s2 = e2, r2 = this.h, s2 ? r2.gregorian.format(Y(s2)) : ""}</div>`), n2;
    }
    qt() {
      if ("range" !== this.m.type) return "";
      const t2 = this.gt || this.ot;
      if (!t2 || 0 === t2.length) return "";
      const e2 = at(this.m.rangeStart), i2 = at(this.m.rangeEnd);
      let n2 = `<div class="idp-presets" part="presets" role="group" aria-label="${z(this.m.labels.rangePresets)}">`;
      for (const s2 of t2) {
        if (!s2.label || !s2.value) continue;
        const t3 = this.ee(s2.value), r2 = !!t3 && at(t3.start) === e2 && at(t3.end) === i2;
        n2 += `<button class="idp-preset-btn${r2 ? " active" : ""}"
        data-action="apply-preset"
        data-preset-value="${z(s2.value)}"
        aria-pressed="${r2}"${t3 ? "" : ' aria-disabled="true"'}
        type="button">${z(s2.label)}</button>`;
      }
      return n2 += "</div>", n2;
    }
    ee(t2) {
      try {
        const [e2, i2] = t2.split("/"), n2 = this.m, s2 = W(e2, n2.calendar, n2.min, n2.max), r2 = W(i2, n2.calendar, n2.min, n2.max);
        if (!s2 || !r2) return null;
        const [a2, o2] = s2.compare(r2) <= 0 ? [s2, r2] : [r2, s2];
        return J(n2, a2, o2) ? null : { start: a2, end: o2 };
      } catch {
        return null;
      }
    }
    ie(t2) {
      const e2 = this.ee(t2);
      if (!e2) return;
      const { start: i2, end: n2 } = e2;
      this.m = U(this.m, { rangeStart: i2, rangeEnd: n2, hoveredDate: null, focusedDate: i2, ...V(i2) }), this.U(), this.J(), this.nt(), this.ne();
      const s2 = this.ct();
      this._t("intl-select", s2), this._t("intl-change", s2);
    }
    Qt() {
      const t2 = this.getAttribute("months");
      if (!t2) return 1;
      const e2 = parseInt(t2);
      return isNaN(e2) ? 1 : Math.max(1, Math.min(3, e2));
    }
    te(t2) {
      return 0 === t2 ? this.m : U(this.m, V(H(this.m, t2)));
    }
    Zt(t2, e2) {
      const { labels: i2, type: n2 } = this.m, s2 = this.h, r2 = (function(t3) {
        const { locale: e3, firstDayOfWeek: i3, selectedDate: n3, selectedDates: s3, focusedDate: r3 } = t3, a3 = H(t3), d3 = $ad063034c8620db8$export$42c81a444fbfb5d4(a3, e3, i3), u3 = t3.fixedWeeks ? 6 : $ad063034c8620db8$export$ccc1b2479e7dd654(a3, e3, i3), p3 = et(t3), f3 = (function(t4, e4, i4) {
          const { rangeStart: n4, minNights: s4, maxNights: r4, excludeDisabled: a4 } = t4;
          if (!s4 && null == r4 && !a4 || !Q(t4)) return null;
          const o2 = { lo: null, hi: null, checkout: null };
          for (const s5 of [1, -1]) {
            const d4 = s5 > 0 ? i4 : e4;
            let l2 = null != r4 ? n4.add({ days: s5 * r4 }) : null;
            if (a4) {
              for (let e5 = n4.add({ days: s5 }); e5.compare(d4) * s5 <= 0 && !(l2 && e5.compare(l2) * s5 > 0); e5 = e5.add({ days: s5 })) if (tt(t4, e5)) {
                s5 > 0 && "nights" === a4 && !Z(t4, e5) ? o2.checkout = l2 = e5 : l2 = e5.add({ days: -s5 });
                break;
              }
            }
            o2[s5 > 0 ? "hi" : "lo"] = l2;
          }
          return o2;
        })(t3, d3, d3.add({ days: 7 * u3 - 1 })), b2 = [];
        let m2 = d3;
        for (let e4 = 0; e4 < u3; e4++) {
          const e5 = [];
          for (let i4 = 0; i4 < 7; i4++) {
            const i5 = n3 ? $ad063034c8620db8$export$ea39ec197993aef0(m2, n3) : !!(s3 && s3.length > 0) && s3.some((t4) => $ad063034c8620db8$export$ea39ec197993aef0(m2, t4)), { isStart: d4, isEnd: l2 } = nt(t3, m2, p3), h = X(t3, m2, f3);
            e5.push({ date: m2, day: m2.day, isCurrentMonth: $ad063034c8620db8$export$a18c89cbd24170ff(m2, a3), isToday: $ad063034c8620db8$export$ea39ec197993aef0(m2, t3.today), isSelected: i5, isFocused: $ad063034c8620db8$export$ea39ec197993aef0(m2, r3), disabled: tt(t3, m2), inRange: it(t3, m2, p3), isRangeStart: d4, isRangeEnd: l2, isRangeBlocked: h, isCheckoutOnly: !h && !!f3?.checkout && $ad063034c8620db8$export$ea39ec197993aef0(m2, f3.checkout) }), m2 = m2.add({ days: 1 });
          }
          b2.push(e5);
        }
        return b2;
      })(t2), a2 = this.hasAttribute("show-week-numbers"), d2 = this.hasAttribute("hide-outside-days"), u2 = this.yt, { rangeStart: p2, rangeEnd: f2 } = t2, b = "range" === n2 || "week" === n2;
      let m = `<table class="idp-grid" role="grid" aria-labelledby="${e2}"><thead><tr class="idp-weekdays">`;
      a2 && (m += `<th scope="col" class="idp-weekday idp-week-number-header" abbr="${z(i2.weekNumber)}">#</th>`), s2.weekdaysNarrow.forEach((t3, e3) => {
        const i3 = z(s2.weekdaysLong[e3]);
        m += `<th scope="col" class="idp-weekday" part="weekday" abbr="${i3}"><span aria-hidden="true">${z(t3)}</span><span class="idp-sr-only">${i3}</span></th>`;
      }), m += '</tr></thead><tbody class="idp-days">';
      for (const t3 of r2) {
        m += "<tr>", a2 && (m += `<th scope="row" class="idp-week-number">${this.se(this.re(t3[0].date))}</th>`);
        for (const e3 of t3) {
          let t4 = null;
          if (u2) try {
            t4 = u2({ date: { year: e3.date.year, month: e3.date.month, day: e3.date.day, dayOfWeek: Y(e3.date).getDay(), iso: at(e3.date) }, isToday: e3.isToday, isSelected: e3.isSelected, isDisabled: e3.disabled, isInRange: e3.inRange, isRangeStart: e3.isRangeStart, isRangeEnd: e3.isRangeEnd, isRangeBlocked: e3.isRangeBlocked, isCheckoutOnly: e3.isCheckoutOnly, isCurrentMonth: e3.isCurrentMonth });
          } catch {
            t4 = null;
          }
          if (t4 = t4 || {}, true === t4.hidden || d2 && !e3.isCurrentMonth) {
            m += "<td></td>";
            continue;
          }
          const s3 = e3.isCheckoutOnly || "multiple" === n2 && e3.isSelected, r3 = e3.disabled && !s3 || e3.isRangeBlocked || true === t4.disabled, a3 = b && p2 && $ad063034c8620db8$export$ea39ec197993aef0(e3.date, p2), l2 = b && f2 && $ad063034c8620db8$export$ea39ec197993aef0(e3.date, f2), h = b && p2 && f2 && e3.date.compare(p2) >= 0 && e3.date.compare(f2) <= 0, c2 = !!(e3.isSelected || a3 || l2 || h), y2 = ["idp-day"];
          e3.isCurrentMonth || y2.push("outside"), e3.isToday && y2.push("today"), e3.isSelected && y2.push("selected"), r3 && y2.push("disabled"), e3.isRangeBlocked && y2.push("range-blocked"), e3.isCheckoutOnly && y2.push("checkout-only"), e3.inRange && y2.push("in-range"), e3.isRangeStart && y2.push("range-start"), e3.isRangeEnd && y2.push("range-end"), t4.className && y2.push(t4.className);
          let g = this.ae(e3.date);
          a3 && (g += `, ${i2.rangeStart}`), l2 && (g += `, ${i2.rangeEnd}`), !c2 || a3 || l2 || (g += `, ${i2.selected}`), m += `<td aria-selected="${c2}"><button class="${z(y2.join(" "))}" part="day"
          tabindex="${e3.isFocused ? "0" : "-1"}"
          ${r3 ? 'aria-disabled="true"' : ""}
          ${e3.isToday ? 'aria-current="date"' : ""}
          aria-label="${z(g)}"
          data-action="select-day"
          data-month="${e3.date.month}"
          data-day="${e3.date.day}"
          data-iso="${at(e3.date)}"
          type="button"${t4.style ? ` style="${z(t4.style)}"` : ""}${t4.title ? ` title="${z(t4.title)}"` : ""}
        >${this.se(e3.day)}${t4.content || ""}</button></td>`;
        }
        m += "</tr>";
      }
      return m + "</tbody></table>";
    }
    bt() {
      const t2 = this.Tt?.querySelector(".idp-calendar-main");
      t2 ? t2.innerHTML = this.Kt() : this.U();
    }
    oe() {
      const t2 = this.m, e2 = et(t2);
      for (const i2 of this.Tt.querySelectorAll(".idp-day[data-day]")) {
        const n2 = this.de(i2);
        if (!n2) continue;
        const { isStart: s2, isEnd: r2 } = nt(t2, n2, e2);
        i2.classList.toggle("in-range", it(t2, n2, e2)), i2.classList.toggle("range-start", !!s2), i2.classList.toggle("range-end", !!r2);
      }
    }
    G() {
      if (this.R) return;
      this.R = true;
      const t2 = this.shadowRoot;
      t2.addEventListener("click", (t3) => {
        this.Rt() && this.bt();
        const e2 = t3.target.closest("[data-action]");
        e2 ? this.le(e2.dataset.action, e2) : t3.target.closest(".idp-input-wrapper") && this.he();
      }), t2.addEventListener("change", (t3) => {
        const e2 = t3.target.closest("select.idp-dropdown[data-action]");
        if (!e2) return;
        const { calendar: i2, viewMonth: n2 } = this.m, s2 = H(this.m);
        let r2 = ot(e2.value, i2);
        r2 && ("dropdown-year" === e2.dataset.action && (r2 = r2.add({ months: Math.min(n2, i2.getMonthsInYear(r2)) - 1 })), this.ce(r2), this.bt(), this.ue(), this.pe(s2));
      }), t2.addEventListener("focusout", (e2) => {
        this.fe(e2.target) && (e2.relatedTarget && t2.contains(e2.relatedTarget) || this.be(e2.target));
      }), t2.addEventListener("focusin", (t3) => {
        t3.target === this.Mt && this.Z();
      }), t2.addEventListener("keydown", (t3) => {
        this.Rt(), "Tab" !== t3.key || !this.m.isOpen || this.m.inline ? t3.target !== this.Mt && t3.target !== this.$ ? "months" !== this.v ? "years" !== this.v ? t3.target.closest(".idp-day") && this.me(t3) : t3.target.closest(".idp-year-cell") && this.ye(t3, ".idp-year-cell", "select-year") : t3.target.closest(".idp-month-cell") && this.ye(t3, ".idp-month-cell", "select-month") : this.ge(t3) : this.ve(t3);
      }), t2.addEventListener("mouseover", (t3) => {
        const e2 = this.m.type;
        if ("week" !== e2 && ("range" !== e2 || !this.m.rangeStart || this.m.rangeEnd)) return;
        const i2 = t3.target.closest(".idp-day");
        if (i2 && "true" !== i2.getAttribute("aria-disabled")) {
          const t4 = this.de(i2);
          if (!t4) return;
          const n2 = this.m.hoveredDate, { locale: s2, firstDayOfWeek: r2 } = this.m;
          if ("week" === e2 && n2 && $ad063034c8620db8$export$ea39ec197993aef0($ad063034c8620db8$export$42c81a444fbfb5d4(t4, s2, r2), $ad063034c8620db8$export$42c81a444fbfb5d4(n2, s2, r2))) return;
          if ("range" === e2 && n2 && $ad063034c8620db8$export$ea39ec197993aef0(t4, n2)) return;
          this.m = U(this.m, { hoveredDate: t4 }), this.oe();
        } else this.m.hoveredDate && (this.m = U(this.m, { hoveredDate: null }), this.oe());
      }), t2.addEventListener("slotchange", (t3) => {
        if ("input" !== t3.target.name) return;
        const e2 = t3.target.assignedElements()[0] || null;
        e2 !== this.$ && (this.$?.removeEventListener("click", this.L), this.$ = e2, e2?.addEventListener("click", this.L), this.nt(), this.J());
      });
    }
    T() {
      this.he();
    }
    he() {
      this.rt() || this.hasAttribute("readonly") || (this.m.isOpen ? this.ft() : this.ut({ focus: !this.hasAttribute("allow-input") }));
    }
    fe(t2) {
      return this.hasAttribute("allow-input") && (t2 === this.Mt || t2 === this.$);
    }
    ge(t2) {
      if ("ArrowDown" === t2.key && !this.m.inline) {
        if (this.rt() || this.hasAttribute("readonly")) return;
        return t2.preventDefault(), void (this.m.isOpen ? this.we() : this.ut({ focus: true }));
      }
      "Enter" === t2.key && this.fe(t2.target) && (t2.preventDefault(), this.be(t2.target));
    }
    be(t2) {
      const e2 = t2.value.trim();
      if (e2 === this.displayValue && !this.P) return;
      if (!e2) return this.P = "", this.value ? this.clear() : this.U(), void this.J();
      const i2 = this.m, n2 = Et(e2, i2.calendarId, i2.locale, this.getAttribute("date-format")), s2 = n2 && this.Ot(n2);
      n2 && !s2 ? (this.P = "", this.xe(n2)) : (this.P = s2 || r(i2.labels.invalidDate, this.Ht()), this.Bt(), this.J());
    }
    le(t2, e2) {
      if ("true" !== e2.getAttribute("aria-disabled")) switch (t2) {
        case "prev-month":
          this.ke(-1);
          break;
        case "next-month":
          this.ke(1);
          break;
        case "prev-decade":
        case "next-decade":
          this.m = U(this.m, V(H(this.m).add({ years: "prev-decade" === t2 ? -20 : 20 }))), this.bt();
          break;
        case "show-months":
        case "show-years":
          "days" === this.v && (this.V = H(this.m)), this.v = "show-months" === t2 ? "months" : "years", this.bt(), this.we();
          break;
        case "show-days":
          this.$e();
          break;
        case "select-year":
        case "select-month": {
          const i2 = "select-year" === t2, n2 = ot(e2.dataset.iso, this.m.calendar);
          if (!n2) break;
          if (this.m.type === (i2 ? "year" : "month")) {
            this.xe(n2);
            break;
          }
          if (i2) {
            const t3 = Math.min(this.m.viewMonth, this.m.calendar.getMonthsInYear(n2));
            this.m = U(this.m, V(n2.add({ months: t3 - 1 }))), this.v = "months", this.bt();
          } else this.ce(n2), this.$e();
          this.we();
          break;
        }
        case "select-day":
          this.xe(this.de(e2));
          break;
        case "today":
          this.De();
          break;
        case "apply-preset":
          this.ie(e2.dataset.presetValue);
          break;
        case "clear":
          this.clear(), this.m.inline || this.ft();
      }
    }
    ce(t2) {
      this.m = U(this.m, { focusedDate: t2, ...V(t2) });
    }
    ke(t2) {
      const e2 = H(this.m);
      this.m = U(this.m, V(H(this.m, t2))), this.v = "days", this.bt(), this.ue(), this.pe(e2);
    }
    $e() {
      this.v = "days", this.bt(), this.V && this.pe(this.V), this.V = null;
    }
    pe(t2) {
      const e2 = H(this.m), i2 = e2.compare(t2);
      i2 && this._t("intl-navigate", { year: e2.year, month: e2.month, direction: i2 > 0 ? "forward" : "backward", start: at(e2), end: at($ad063034c8620db8$export$a2258d9c4118825c(H(this.m, this.Qt() - 1))) });
    }
    Yt(t2) {
      const { type: e2, min: i2, max: n2 } = this.m;
      return "month" === e2 || "year" === e2 ? !(i2 && t2.compare(i2) < 0 || n2 && t2.compare(n2) > 0) : !tt(this.m, t2);
    }
    xe(t2) {
      if (!t2) return;
      const e2 = this.m, i2 = e2.type, n2 = "month" === i2 || "year" === i2;
      n2 && (t2 = pt(t2, i2).start);
      const s2 = n2 ? this.Yt(t2) ? U(e2, { selectedDate: t2, focusedDate: t2, ...V(t2) }) : e2 : K(e2, t2);
      if (s2 === e2) return void this._e(this.Ot(t2));
      const r2 = e2.selectedDates?.length || 0;
      this.m = s2, this.P = "", this.U(), this.J(), this.nt(), this.ne(t2, "multiple" === i2 && this.m.selectedDates.length < r2);
      const a2 = this.ct();
      this._t("intl-select", a2), this._t("intl-change", a2), "multiple" !== i2 && ("range" !== i2 || this.m.rangeEnd) && !this.m.inline && setTimeout(() => this.ft(), 150);
    }
    De() {
      const { type: t2, today: e2 } = this.m, i2 = "month" === t2 || "year" === t2 ? pt(e2, t2).start : e2;
      if (!this.Yt(i2)) return;
      const n2 = this.m, s2 = U(n2, V(i2));
      this.m = s2, this.xe(i2), this.m === s2 ? this.m = n2 : "days" === this.v && this.pe(H(n2));
    }
    de(t2) {
      return ot(t2.dataset.iso, this.m.calendar);
    }
    me(t2) {
      const e2 = { ArrowLeft: { days: this.m.u ? 1 : -1 }, ArrowRight: { days: this.m.u ? -1 : 1 }, ArrowUp: { days: -7 }, ArrowDown: { days: 7 }, PageUp: t2.shiftKey ? { years: -1 } : { months: -1 }, PageDown: t2.shiftKey ? { years: 1 } : { months: 1 }, Home: "startOfWeek", End: "endOfWeek", Enter: "select", " ": "select", Escape: "close" }[t2.key];
      if (!e2) return;
      if (t2.preventDefault(), "select" === e2) {
        const e3 = this.m.focusedDate;
        return void ("true" === t2.target.closest(".idp-day")?.getAttribute("aria-disabled") ? this._e(this.Ot(e3) || this.m.labels.dateUnavailable) : this.xe(e3));
      }
      if ("close" === e2) return void this.ft();
      const i2 = H(this.m);
      if ("startOfWeek" === e2 || "endOfWeek" === e2) {
        const { focusedDate: t3, locale: i3, firstDayOfWeek: n2 } = this.m, s2 = ("startOfWeek" === e2 ? $ad063034c8620db8$export$42c81a444fbfb5d4 : $ad063034c8620db8$export$ef8b6d9133084f4e)(t3, i3, n2);
        this.m = st(this.m, { days: s2.compare(t3) });
      } else this.m = st(this.m, e2);
      "PageUp" !== t2.key && "PageDown" !== t2.key && this.Me(i2), this.bt(), this.we(), this.pe(i2);
    }
    ye(t2, e2, i2) {
      const n2 = Array.from(this.shadowRoot.querySelectorAll(e2)), s2 = t2.target.closest(e2), r2 = n2.indexOf(s2);
      if (-1 === r2) return;
      const a2 = "months" === this.v ? 3 : 4;
      let o2 = -1;
      switch (t2.key) {
        case "ArrowRight":
          o2 = this.m.u ? r2 - 1 : r2 + 1;
          break;
        case "ArrowLeft":
          o2 = this.m.u ? r2 + 1 : r2 - 1;
          break;
        case "ArrowDown":
          o2 = r2 + a2;
          break;
        case "ArrowUp":
          o2 = r2 - a2;
          break;
        case "Enter":
        case " ":
          return t2.preventDefault(), void this.le(i2, s2);
        case "Escape":
          return t2.preventDefault(), void ("month" === this.m.type || "year" === this.m.type ? this.ft() : (this.$e(), this.we()));
        default:
          return;
      }
      t2.preventDefault(), o2 >= 0 && o2 < n2.length && n2[o2].focus();
    }
    ve(t2) {
      const e2 = Array.from(this.Tt.querySelectorAll('button:not([disabled]):not([hidden]), select:not([disabled]), [tabindex="0"]')).filter((t3) => -1 !== t3.tabIndex);
      if (0 === e2.length) return;
      const i2 = e2[0], n2 = e2[e2.length - 1], s2 = this.Tt.contains(t2.target);
      (t2.shiftKey ? t2.target !== i2 && s2 : t2.target !== n2 && s2) || (t2.preventDefault(), (t2.shiftKey ? n2 : i2).focus());
    }
    we() {
      this.Tt?.querySelector('.idp-day[tabindex="0"], .idp-month-cell.selected, .idp-year-cell.selected, .idp-month-cell:not([disabled]), .idp-year-cell:not([disabled])')?.focus();
    }
    Me(t2) {
      const e2 = this.Qt();
      if (e2 <= 1) return;
      const i2 = this.m.focusedDate;
      i2.compare(t2) >= 0 && i2.compare(t2.add({ months: e2 })) < 0 && (this.m = U(this.m, V(t2)));
    }
    Se() {
      return !this.hasAttribute("no-animation") && !this.m.inline;
    }
    st(t2) {
      t2 && this.Tt && this.Tt.removeAttribute("style"), t2 && this.m.isOpen && (this.tt(), this.it(), document.removeEventListener("click", this.S), document.removeEventListener("keydown", this.O), Ot === this && (Ot = null)), this.m = U(this.m, { inline: t2, isOpen: t2 }), this.v = this.$t(), this.U();
    }
    $t() {
      const t2 = this.m.type;
      return "month" === t2 ? "months" : "year" === t2 ? "years" : "days";
    }
    Ee() {
      return this.hasAttribute("for") && this.k || this;
    }
    ut({ focus: t2 = true } = {}) {
      if (this.m.isOpen) return;
      const e2 = new CustomEvent("intl-open", { bubbles: true, composed: true, cancelable: true });
      if (!this.dispatchEvent(e2)) return;
      this.Gt && this.Ce(), Ot && Ot !== this && Ot.close(), Ot = this;
      const i2 = document.activeElement;
      this.Oe = this.k || this.$ || (i2 && i2 !== this && i2 !== document.body ? i2 : this.Mt), this.m = U(this.m, { isOpen: true, hoveredDate: null }), this.v = this.$t(), this.V = null, this.U(), this.Jt();
      const n2 = this.Tt;
      if (this.tt(), this._ = (function(t3, e3, { isRTL: i3 = false } = {}) {
        e3.style.position = "fixed", e3.style.margin = "0";
        const n3 = () => {
          const n4 = t3.getBoundingClientRect(), s3 = "undefined" != typeof window ? window.visualViewport : null, r3 = s3?.width ?? window.innerWidth, a3 = s3?.height ?? window.innerHeight, o2 = s3?.offsetLeft ?? 0, d2 = s3?.offsetTop ?? 0;
          e3.style.maxWidth = "", e3.style.maxHeight = "";
          const l2 = e3.offsetHeight, h = e3.offsetWidth, c2 = a3 - (n4.bottom - d2) - 8, u2 = n4.top - d2 - 8, p2 = l2 + 4 <= c2 || c2 >= u2, f2 = p2 ? n4.bottom + 4 : Math.max(8 + d2, n4.top - l2 - 4);
          e3.style.maxHeight = `${Math.max(0, p2 ? c2 : u2)}px`, e3.dataset.placement = p2 ? "bottom" : "top";
          const b = i3 ? n4.right - h : n4.left, m = o2 + 8, y2 = o2 + r3 - Math.max(300, Math.min(h, r3 - 16)) - 8;
          e3.style.maxWidth = r3 - 16 + "px", e3.style.left = `${Math.max(m, Math.min(b, y2))}px`, e3.style.top = `${f2}px`;
        };
        let s2 = 0;
        const r2 = () => {
          cancelAnimationFrame(s2), s2 = requestAnimationFrame(n3);
        };
        n3();
        const a2 = "undefined" != typeof ResizeObserver ? new ResizeObserver(r2) : null;
        return a2?.observe(t3), a2?.observe(e3), window.addEventListener("scroll", r2, { capture: true, passive: true }), window.addEventListener("resize", r2, { passive: true }), window.visualViewport?.addEventListener("resize", r2), window.visualViewport?.addEventListener("scroll", r2), () => {
          cancelAnimationFrame(s2), a2?.disconnect(), window.removeEventListener("scroll", r2, { capture: true }), window.removeEventListener("resize", r2), window.visualViewport?.removeEventListener("resize", r2), window.visualViewport?.removeEventListener("scroll", r2);
        };
      })(this.Ee(), n2, { isRTL: !!this.m.u }), this.Se()) {
        n2.classList.add("idp-animating-in");
        const t3 = () => {
          n2.classList.remove("idp-animating-in"), n2.removeEventListener("animationend", t3);
        };
        n2.addEventListener("animationend", t3);
      }
      document.addEventListener("keydown", this.O), requestAnimationFrame(() => {
        this.m.isOpen && document.addEventListener("click", this.S);
      }), t2 && this.we();
    }
    ft() {
      if (!this.m.isOpen || this.m.inline) return;
      const t2 = new CustomEvent("intl-close", { bubbles: true, composed: true, cancelable: true });
      if (!this.dispatchEvent(t2)) return;
      this.m = U(this.m, { isOpen: false, hoveredDate: null });
      const e2 = this.Tt;
      if (this.Se() && e2 && !e2.hidden) {
        this.Gt = true, e2.classList.add("idp-animating-out");
        const t3 = () => this.Ce();
        e2.addEventListener("animationend", t3, { once: true }), this.Ye = setTimeout(t3, 400);
      } else this.Ce();
      if (this.Mt?.setAttribute("aria-expanded", "false"), document.removeEventListener("click", this.S), document.removeEventListener("keydown", this.O), Ot === this && (Ot = null), this.shadowRoot.activeElement || "undefined" != typeof document && document.activeElement === this) {
        this.Ae = true;
        const t3 = this.Oe || this.Mt || this.k;
        t3 && "function" == typeof t3.focus && t3.focus(), this.Ae = false;
      }
      this.Oe = null;
    }
    Ce() {
      clearTimeout(this.Ye), this.Gt = false;
      const t2 = this.Tt;
      t2 && (t2.classList.remove("idp-animating-out", "idp-animating-in"), this.m.isOpen || (this.it(), this.tt()));
    }
    C(t2) {
      if (!this.m.isOpen) return;
      const e2 = t2.composedPath();
      e2.includes(this) || e2.includes(this.shadowRoot) || this.k && e2.includes(this.k) || this.ft();
    }
    A(t2) {
      "Escape" === t2.key && this.m.isOpen && this.ft();
    }
    et() {
      this.k && (this.I && this.k.removeEventListener("click", this.I), this.W && this.k.removeEventListener("focus", this.W), this.Le && this.k.removeEventListener("mousedown", this.Le)), this.I = null, this.W = null, this.Le = null;
    }
    K() {
      this.et();
      const t2 = this.getAttribute("for"), e2 = t2 ? document.getElementById(t2) : null;
      if (this.k = e2, e2 && (this.Le = () => {
        this.Te = true;
      }, this.W = () => {
        const t3 = this.Te;
        this.Te = false, t3 || this.rt() || this.m.isOpen || this.Ae || this.ut();
      }, this.I = () => {
        this.Te = false, this.rt() || (this.m.isOpen ? this.ft() : this.ut());
      }, e2.addEventListener("mousedown", this.Le), e2.addEventListener("click", this.I), e2.addEventListener("focus", this.W), e2.value && !this.value)) {
        const t3 = Et(e2.value, this.m.calendarId, this.m.locale, this.getAttribute("date-format"));
        t3 && (this.m = U(K(this.m, t3), V(t3)), this.U(), this.J(), this.nt());
      }
    }
    nt() {
      const t2 = this.displayValue;
      this.k && (this.k.value = t2), this.$ && (this.$.value = t2);
    }
    _e(t2) {
      const e2 = this.Nt;
      e2 && t2 && (e2.textContent = e2.textContent === t2 ? `${t2} ` : t2);
    }
    ue() {
      const t2 = "days" === this.v ? this.Qt() : 1, e2 = [];
      for (let i2 = 0; i2 < t2; i2++) e2.push(B(H(this.m, i2), this.h));
      this._e(e2.join(" – "));
    }
    ne(t2, e2 = false) {
      const i2 = this.m, { labels: n2 } = i2;
      if ("range" === i2.type || "week" === i2.type) {
        if (i2.rangeStart && i2.rangeEnd) this._e(r(n2.rangeSelected, { start: this.ae(i2.rangeStart), end: this.ae(i2.rangeEnd) }));
        else if (i2.rangeStart) {
          const t3 = this.At();
          this._e(`${this.ae(i2.rangeStart)}, ${n2.rangeStart}${t3 ? `. ${t3}` : ""}`);
        }
        return;
      }
      if (e2 || !t2) return;
      const s2 = "month" === i2.type || "year" === i2.type ? this.displayValue : this.ae(t2);
      this._e(`${s2}, ${n2.selected}`);
    }
    ae(t2) {
      try {
        return this.h.dayLabel.format(Y(t2));
      } catch {
        return `${t2.day}`;
      }
    }
    ht(t2) {
      const { type: e2 } = this.m;
      return "month" === e2 ? B(t2, this.h) : "year" === e2 ? this.h.year.format(Y(pt(t2, "year").start)) : R(t2, this.h);
    }
    se(t2) {
      return this.h.number.format(t2);
    }
    X() {
      this.m?.u ? this.setAttribute("dir", "rtl") : this.removeAttribute("dir");
    }
    re(t2) {
      try {
        const { locale: e2, firstDayOfWeek: i2 } = this.m, n2 = 7 - this.kt, s2 = $ad063034c8620db8$export$42c81a444fbfb5d4(t2, e2, i2), r2 = s2.add({ days: n2 }).set({ month: 1, day: 1 });
        let a2 = $ad063034c8620db8$export$42c81a444fbfb5d4(r2, e2, i2);
        return a2.add({ days: n2 }).compare(r2) < 0 && (a2 = a2.add({ days: 7 })), Math.floor(s2.compare(a2) / 7) + 1;
      } catch {
        return 0;
      }
    }
    tt() {
      this._ && (this._(), this._ = null);
    }
    _t(t2, e2) {
      this.dispatchEvent(new CustomEvent(t2, { detail: e2, bubbles: true, composed: true }));
    }
  }
  function zt() {
    "undefined" != typeof customElements && (customElements.get("intl-datepicker") || customElements.define("intl-datepicker", Wt));
  }
  zt();
  r$1("persian", () => new $a0cc0739a536c3b1$export$37fccdbfd14c5939());
  const a = Object.freeze({ today: "امروز", clear: "پاک کردن", clearDate: "پاک کردن تاریخ", datePicker: "انتخاب تاریخ", rangePresets: "پیش‌فرض‌های بازه تاریخ", calendarNavigation: "پیمایش تقویم", monthSelection: "انتخاب ماه", yearSelection: "انتخاب سال", previousMonth: "ماه قبل", nextMonth: "ماه بعد", previousDecade: "بیست سال قبل", nextDecade: "بیست سال بعد", selectMonth: "انتخاب ماه", selectYear: "انتخاب سال", weekNumber: "شماره هفته", selected: "انتخاب‌شده", rangeStart: "شروع بازه", rangeEnd: "پایان بازه", rangeSelected: "{start} تا {end}", formatHint: "مثال: {example}", invalidDate: "تاریخ را مانند {example} وارد کنید", dateUnavailable: "این تاریخ قابل انتخاب نیست", pleaseSelectDate: "لطفاً یک تاریخ انتخاب کنید", dateTooEarly: "تاریخ باید {date} یا بعد از آن باشد", dateTooLate: "تاریخ باید {date} یا قبل از آن باشد", rangeTooShort: "حداقل {nights} انتخاب کنید", rangeTooLong: "حداکثر {nights} انتخاب کنید", rangeUnavailable: "این بازه شامل تاریخ‌های غیرقابل‌انتخاب است", rangeIncomplete: "تاریخ پایان را انتخاب کنید", minNightsHint: "حداقل اقامت: {nights}", maxNightsHint: "حداکثر: {nights}", nights: "{n} شب" });
  a$1("fa", a);
  const persian = new $a0cc0739a536c3b1$export$37fccdbfd14c5939();
  const gregorian = new $93635573935797de$export$80ee6245ec4f29ec();
  const PERSIAN_LABELS = ["ps", "ckb"];
  const FALLBACK_LOCALES = { ps: "fa-AF", ckb: "fa-IR" };
  function language(locale) {
    return String(locale || "").toLowerCase().split("-")[0];
  }
  function hasJalaliNames(locale) {
    try {
      const format = new Intl.DateTimeFormat(locale, { calendar: "persian", month: "long", weekday: "long", timeZone: "UTC" });
      return format.resolvedOptions().calendar === "persian" && !/[A-Za-z]/.test(format.format(new Date(Date.UTC(2026, 9, 4))));
    } catch (error) {
      return false;
    }
  }
  window.PersianKitCalendar = {
    /** A Jalali date as an ISO date, or null when there is no such day. */
    jalaliToIso(year, month, day) {
      year = Number(year);
      month = Number(month);
      day = Number(day);
      if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day) || month < 1 || month > 12 || day < 1) {
        return null;
      }
      const date = new $2aaf608024c21ca1$export$99faa760c7908e4f(persian, year, month, 1);
      if (day > persian.getDaysInMonth(date)) {
        return null;
      }
      return $d07e34cce18680fd$export$b4a036af3fc0b032(date.set({ day }), gregorian).toString();
    },
    /** An ISO date as {year, month, day} in the Jalali calendar, or null. */
    isoToJalali(iso) {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
      if (!match) {
        return null;
      }
      const date = new $2aaf608024c21ca1$export$99faa760c7908e4f(gregorian, Number(match[1]), Number(match[2]), Number(match[3]));
      if (date.toString() !== match[0]) {
        return null;
      }
      const jalali = $d07e34cce18680fd$export$b4a036af3fc0b032(date, persian);
      return { year: jalali.year, month: jalali.month, day: jalali.day };
    },
    /**
     * The locale for a picker: the one asked for, or for Pashto and Kurdish,
     * fa-AF or fa-IR when the browser lacks their Jalali names. A locale it
     * does not know would fall back to English and the Gregorian calendar.
     */
    pickerLocale(locale) {
      const fallback = FALLBACK_LOCALES[language(locale)];
      return fallback && !hasJalaliNames(locale) ? fallback : locale;
    },
    /**
     * The Persian labels as JSON, for the picker's labels attribute, when
     * the locale is Pashto or Kurdish; otherwise null, and the picker uses
     * its own (Persian for fa, English for most others).
     */
    labelsFor(locale) {
      return PERSIAN_LABELS.includes(language(locale)) ? JSON.stringify(a) : null;
    }
  };
})();
