(() => {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  });
  const weekdayFormatter = new Intl.DateTimeFormat("sv-SE", { timeZone, weekday: "long" });
  const weekdayIndexes = new Map([
    ["söndag", 0], ["måndag", 1], ["tisdag", 2], ["onsdag", 3],
    ["torsdag", 4], ["fredag", 5], ["lördag", 6]
  ]);
  const fields = date => Object.fromEntries(dateTimeFormatter.formatToParts(date)
    .filter(part => part.type !== "literal")
    .map(part => [part.type, Number(part.value)]));
  const dateKey = value => {
    const part = fields(value instanceof Date ? value : new Date(value));
    return `${part.year}-${String(part.month).padStart(2, "0")}-${String(part.day).padStart(2, "0")}`;
  };
  const todayKey = () => dateKey(new Date());
  const weekday = value => weekdayIndexes.get(weekdayFormatter.format(value instanceof Date ? value : new Date(value)));
  const format = (value, options) => new Intl.DateTimeFormat("sv-SE", { ...options, timeZone }).format(
    value instanceof Date ? value : new Date(value)
  );
  const formatDateOnly = (value, options) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) throw new RangeError("Datumet måste ha formatet ÅÅÅÅ-MM-DD.");
    return new Intl.DateTimeFormat("sv-SE", { ...options, timeZone: "UTC" })
      .format(new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12)));
  };
  const toDateTimeLocal = value => {
    const part = fields(value instanceof Date ? value : new Date(value));
    return `${part.year}-${String(part.month).padStart(2, "0")}-${String(part.day).padStart(2, "0")}T${String(part.hour).padStart(2, "0")}:${String(part.minute).padStart(2, "0")}`;
  };
  const fromDateTimeLocal = value => {
    const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
    if (!match) return null;
    const [, year, month, day, hour, minute] = match.map(Number);
    const wanted = Date.UTC(year, month - 1, day, hour, minute);
    let timestamp = wanted;
    for (let attempt = 0; attempt < 4; attempt++) {
      const part = fields(new Date(timestamp));
      const represented = Date.UTC(part.year, part.month - 1, part.day, part.hour, part.minute);
      const difference = wanted - represented;
      timestamp += difference;
      if (difference === 0) break;
    }
    const result = new Date(timestamp);
    return toDateTimeLocal(result) === value ? result : null;
  };

  window.SITE_TIME = {
    timeZone,
    fields,
    dateKey,
    todayKey,
    weekday,
    format,
    formatDateOnly,
    toDateTimeLocal,
    fromDateTimeLocal
  };
})();
