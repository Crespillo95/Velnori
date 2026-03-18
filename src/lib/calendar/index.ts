import { randomUUID } from "node:crypto";

import { addMinutes } from "date-fns";

import { isDatabaseReady, withDatabaseFallback } from "@/lib/database";
import { prisma } from "@/lib/prisma";

export async function getAvailableSlots(daysAhead = 14) {
  if (!(await isDatabaseReady())) {
    return [];
  }

  const [rules, meetings] = await Promise.all([
    withDatabaseFallback(
      () =>
        prisma.availabilityRule.findMany({
          where: { isActive: true },
          orderBy: [{ weekday: "asc" }, { startTime: "asc" }]
        }),
      []
    ),
    withDatabaseFallback(
      () =>
        prisma.meetingBooking.findMany({
          where: {
            status: {
              in: ["PENDING", "CONFIRMED", "RESCHEDULED"]
            },
            startsAt: {
              gte: new Date()
            }
          }
        }),
      []
    )
  ]);

  if (rules.length === 0) {
    return [];
  }

  const slots: Array<{ startsAt: Date; endsAt: Date; label: string }> = [];
  const now = new Date();

  for (let offset = 0; offset < daysAhead; offset += 1) {
    const current = new Date(now);
    current.setDate(now.getDate() + offset);
    current.setHours(0, 0, 0, 0);
    const weekday = current.getDay();

    for (const rule of rules.filter((item) => item.weekday === weekday)) {
      const [startHours, startMinutes] = rule.startTime.split(":").map(Number);
      const [endHours, endMinutes] = rule.endTime.split(":").map(Number);

      const windowStart = new Date(current);
      windowStart.setHours(startHours, startMinutes, 0, 0);

      const windowEnd = new Date(current);
      windowEnd.setHours(endHours, endMinutes, 0, 0);

      for (
        let slotStart = new Date(windowStart);
        addMinutes(slotStart, rule.durationMin) <= windowEnd;
        slotStart = addMinutes(slotStart, rule.durationMin + rule.bufferAfter + rule.bufferBefore)
      ) {
        const slotEnd = addMinutes(slotStart, rule.durationMin);
        const isBooked = meetings.some(
          (booking) => slotStart < booking.endsAt && slotEnd > booking.startsAt
        );

        if (slotStart > now && !isBooked) {
          slots.push({
            startsAt: slotStart,
            endsAt: slotEnd,
            label: `${rule.label} · ${rule.durationMin} min`
          });
        }
      }
    }
  }

  return slots.slice(0, 18);
}

export async function createCalendarEvent({
  title,
  startsAt,
  endsAt
}: {
  title: string;
  startsAt: Date;
  endsAt: Date;
}) {
  const provider = (process.env.CALENDAR_PROVIDER ?? "jitsi").trim().toLowerCase();

  if (provider === "manual") {
    return {
      eventId: undefined,
      meetingUrl: undefined
    };
  }

  const baseUrl = (process.env.JITSI_BASE_URL ?? "https://meet.jit.si").replace(/\/+$/, "");
  const roomSlug = [
    "velnori",
    startsAt.toISOString().slice(0, 10).replace(/-/g, ""),
    randomUUID().slice(0, 12)
  ].join("-");

  return {
    eventId: roomSlug,
    meetingUrl: `${baseUrl}/${roomSlug}?subject=${encodeURIComponent(title)}`
  };
}
