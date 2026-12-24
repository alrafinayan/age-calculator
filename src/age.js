/**
 * Exact age in years, months and days - useful for checking age limits
 * in government job circulars, where age is counted on a specific date.
 */
function exactAge(dateOfBirth, onDate = new Date()) {
  const dob = new Date(dateOfBirth);
  const on = new Date(onDate);
  if (Number.isNaN(dob.getTime()) || Number.isNaN(on.getTime())) throw new RangeError("Invalid date.");
  if (dob > on) throw new RangeError("Date of birth is in the future.");
  let years = on.getFullYear() - dob.getFullYear();
  let months = on.getMonth() - dob.getMonth();
  let days = on.getDate() - dob.getDate();
  if (days < 0) {
    months -= 1;
    const previousMonth = new Date(on.getFullYear(), on.getMonth(), 0);
    days += previousMonth.getDate();
  }
  if (months < 0) { years -= 1; months += 12; }
  return { years, months, days };
}

function isWithinAgeLimit(dateOfBirth, minAge, maxAge, onDate = new Date()) {
  const { years } = exactAge(dateOfBirth, onDate);
  return years >= minAge && years <= maxAge;
}

module.exports = { exactAge, isWithinAgeLimit };
