# age-calculator

Calculate exact age in years, months and days on any date — handy for checking age limits in government job circulars, where age is counted on a specific date such as 1 November.

```js
const { exactAge, isWithinAgeLimit } = require("age-calculator");

exactAge("2000-01-15", "2026-12-24");
// { years: 26, months: 11, days: 9 }

isWithinAgeLimit("2000-06-01", 21, 32, "2026-11-01"); // true
```

## Tests

```bash
npm test
```

## License

MIT © Al Rafi Nayan
