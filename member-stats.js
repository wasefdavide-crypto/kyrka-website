const MemberStats = (() => {
  function attendance(members, records) {
    const byMember = new Map(records.map(record => [record.member_id, record.present]));
    let present = 0;
    let absent = 0;
    for (const member of members) {
      if (byMember.get(member.user_id) === true) present++;
      else if (byMember.get(member.user_id) === false) absent++;
    }
    return { present, absent, unmarked: members.length - present - absent, total: members.length };
  }
  return { attendance };
})();
if (typeof module !== "undefined" && module.exports) module.exports = MemberStats;
