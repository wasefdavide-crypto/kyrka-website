const CopticCalendar = (() => {
  const entries = {
    "4-17": [["lukeTitle", "lukeText"], ["elijahTitle", "elijahText"]],
    "5-22": [["antonyTitle", "antonyText"]],
    "4-23": [["davidTitle", "davidText"], ["timothyTitle", "timothyText"]]
  };
  function dateParts(date) {
    const formatter = new Intl.DateTimeFormat("en-US-u-ca-coptic", { month: "numeric", day: "numeric" });
    if (formatter.resolvedOptions().calendar !== "coptic") throw new Error("Coptic calendar unavailable");
    return Object.fromEntries(formatter.formatToParts(date)
      .filter(part => part.type === "month" || part.type === "day").map(part => [part.type, Number(part.value)]));
  }
  function entriesFor(date) {
    const parts = dateParts(date);
    return entries[`${parts.month}-${parts.day}`] || [];
  }
  return { dateParts, entriesFor };
})();

if (typeof module !== "undefined" && module.exports) module.exports = CopticCalendar;
