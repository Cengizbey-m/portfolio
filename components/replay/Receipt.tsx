import activity from "@/data/activity.json";
import { projects } from "@/data/projects";
import { barcode } from "@/lib/code39";
import { formatDate, monthName } from "@/lib/dates";
import "./receipt.css";

const { year } = activity;

/** The year as a till receipt. Every number on it comes from git (npm run snapshot). */
export function Receipt() {
  const counts = year.perProject as Record<string, number>;
  const items = projects
    .map(({ name, slug }) => ({ name, commits: counts[slug] ?? 0 }))
    .filter((item) => item.commits)
    .sort((a, b) => b.commits - a.commits);
  const most = Math.max(...year.months.map((m) => m.commits));
  const code = `MC-${year.year}-${year.commits}`;
  const bars = barcode(code, 46);
  return (
    <div className="receipt">
      <p className="receipt-head">
        <b className="display">Muhammed Cengiz</b>
        Toronto, Ontario
        <br />1 Jan to {formatDate(activity.syncedAt)}
      </p>

      <table>
        <caption className="sr-only">Commits for each project in {year.year}</caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Commits</th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ name, commits }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{commits}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Total</th>
            <td>{year.commits}</td>
          </tr>
        </tfoot>
      </table>

      <dl>
        <div>
          <dt>Days with a commit</dt>
          <dd>{year.activeDays}</dd>
        </div>
        <div>
          <dt>Longest streak</dt>
          <dd>{year.longestStreak} days</dd>
        </div>
        <div>
          <dt>Busiest day</dt>
          <dd>
            {formatDate(year.busiestDay.date).slice(0, -5)}, {year.busiestDay.commits}
          </dd>
        </div>
      </dl>

      <table className="receipt-months">
        <caption className="sr-only">Commits for each month in {year.year}</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Commits</th>
          </tr>
        </thead>
        <tbody>
          {year.months.map(({ month, commits }) => (
            <tr key={month}>
              <th scope="row">{monthName(Number(month.slice(5)) - 1)}</th>
              <td>
                <i style={{ width: `${(commits / most) * 82}%` }} />
                {commits}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="receipt-end">
        No refunds, only reverts.
        <svg viewBox={`0 0 ${bars.width} 46`} width={bars.width} height="46" aria-hidden="true">
          <path d={bars.path} />
        </svg>
        <span aria-hidden="true">{code}</span>
      </p>
    </div>
  );
}
