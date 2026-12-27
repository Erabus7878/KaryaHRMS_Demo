import React from 'react';
import { Clock3 } from 'lucide-react';

// Rule: someone late on more than LATE_LIMIT days in a week is flagged to their reporting manager.
export const LATE_LIMIT = 2;

// Sample week, 14 to 18 December. Replace with attendance records once the database is connected.
const LATE_LAST_WEEK = {
  'Aarav Mehta': { 'Wednesday, 16 Dec': '09:41 AM', 'Thursday, 17 Dec': '09:52 AM', 'Friday, 18 Dec': '09:47 AM' },
  'Kabir Sharma': { 'Wednesday, 16 Dec': '09:44 AM', 'Thursday, 17 Dec': '09:58 AM', 'Friday, 18 Dec': '10:06 AM' },
};

export const lateCount = name => Object.keys(LATE_LAST_WEEK[name] || {}).length;
const isOftenLate = name => lateCount(name) > LATE_LIMIT;
const lateReports = (manager, people) => people.filter(p => p.manager === manager && isOftenLate(p.name));
const dayList = name => Object.keys(LATE_LAST_WEEK[name]).map(day => day.slice(0, 3)).join(', ');

// Puts the late check-ins into a person's attendance history rows: [day, in, out, status].
export const withLateDays = (name, rows) => rows.map(row => {
  const time = LATE_LAST_WEEK[name]?.[row[0]];
  return time ? [row[0], time, row[2], 'Late'] : row;
});

export function LateAlert({ manager, people, onOpen }) {
  const late = lateReports(manager, people);
  if (!late.length) return null;
  const title = late.length === 1
    ? `${late[0].name} was late on ${lateCount(late[0].name)} days last week`
    : `${late.length} people in your team were late on more than ${LATE_LIMIT} days last week`;
  return (
    <section className="late-alert" role="status">
      <span className="late-alert-icon"><Clock3 size={20} /></span>
      <div>
        <b>{title}</b>
        <p>{late.map(p => (late.length > 1 ? `${p.name}: ` : '') + dayList(p.name)).join(' · ')}. You are told because they report to you.</p>
      </div>
      <button className="btn outline" onClick={onOpen}>View attendance</button>
    </section>
  );
}

export const LateBadge = ({ name }) => isOftenLate(name)
  ? <em className="late-badge">Late {lateCount(name)} days last week</em>
  : null;

export const lateNotifications = (manager, people) => lateReports(manager, people).map(p => (
  <p key={p.id}><b>Frequent late arrival</b><span>{p.name} · late on {lateCount(p.name)} days last week ({dayList(p.name)})</span></p>
));
