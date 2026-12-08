---
name: Minutehand
summary: Meeting transcripts, cited to the minute, so "who decided that?" has an answer with a timestamp.
category: Meetings
glyph: clock
status: Beta
reads:
  - Transcripts of recorded meetings in the workspaces you choose
  - Speaker names and timestamps
  - Meeting titles, dates and attendee lists
permissions:
  - Read transcripts from selected workspaces
  - Read attendee lists to restrict answers to people who were invited
sync: Within 15 minutes of a meeting ending
setupMinutes: 4
builtBy: Lampwright
docsUrl: https://docs.example.org/lampwright/minutehand
order: 7
---

## Decisions are made out loud

A lot of decisions never make it into a document. With Minutehand connected, answers can cite the moment a decision was made: the speaker, the meeting and the minute.

## Who can see what

Only people who were invited to a meeting get answers that quote its transcript. Everyone else gets the answer from other sources, or an honest "I can't find that".

## Beta notes

This connector is in beta. Speaker attribution is very good for meetings with fewer than eight people and less reliable above that. We'd love your feedback at {{site.support}}.
