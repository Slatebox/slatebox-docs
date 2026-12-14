// The claim switches of scripts/pro-figures.json, held against every docs page (posture 2026-12-14 claims P2-3: mcp.md
// listed import_classroom_class and send_classroom_grades with no word that both are off on Slatebox Cloud, while the
// figures in this repo said classroom.enabled and gradePassback false). Ported from the site's
// tests/lib/claim-switches.mjs (claimSwitchProblems), with two docs rules added: a Google Classroom class brought or
// imported into Slatebox, and the Live try's minutes. scripts/check-pricing.mjs runs it over every page.
//
// While classroom.gradePassback is not true: no grade column, grade passback or gradebook, and no sentence that puts
// scores or grades with Google Classroom, an LMS or LTI. While classroom.enabled is not true: no class or roster brought
// in from Google Classroom (Share to Classroom, a plain classroom.google.com/share link, stays true and is allowed).
// A docs section (a part under one heading) may list those tools when it says, in one sentence, that they work on a
// self-hosted Slatebox whose admin turns Classroom on and not on Slatebox Cloud (HEDGE): the hedge covers that section only.
// While agentsEditDirectly is false: "edit directly" only in a sentence that says a self-hosted Slatebox whose admin
// turns it on, or on a page that says once that the switch is only on a self-hosted Slatebox whose admin turns it on, not
// on Slatebox Cloud (EDIT_HEDGE: the docs describe the switch at length, so the page says it once). While mobile.appStoreUrl and mobile.playStoreUrl are null: no store link and no "Get it on" or
// "Download on the App Store". An "N-minute try" must say live.tryMinutes, and there is no try while it is 0.

const sentences = text => String(text).split(/(?<=[.!?;])\s+|\n/)
const cut = sentence => sentence.trim().replace(/\s+/g, ' ').slice(0, 160)

/** A sentence that says the Classroom roster and grade tools are for a self-hosted Slatebox with Classroom on, not Cloud. */
export const HEDGE = sentence => /Google Classroom/.test(sentence) && /self-hosted Slatebox/i.test(sentence) &&
  /\b(turns?|turned) (Classroom|it) on\b|\bwith Classroom turned on\b/i.test(sentence) && /\bnot on Slatebox Cloud\b|\boff on Slatebox Cloud\b/i.test(sentence)

/** A sentence that says agents edit directly only on a self-hosted Slatebox whose admin turns it on, not on Cloud. */
export const EDIT_HEDGE = sentence => /self-hosted Slatebox/i.test(sentence) && /\badmin\b/i.test(sentence) &&
  /\bturns? it on\b/i.test(sentence) && /\bnot on Slatebox Cloud\b|\boff on Slatebox Cloud\b/i.test(sentence)

/** The page cut at its headings (#, ##, ###...), each part with its heading. */
const sections = text => String(text).split(/^(?=#{1,6} )/m)

function classroomProblems(sentence, classroom) {
  const problems = []
  if (classroom.gradePassback !== true) {
    // A sentence that says what Slatebox does not do ("no SCORM package", "its own gradebook ... but not") is allowed.
    const denies = /\b(no|not|never|isn't|doesn't|without)\b/i.test(sentence)
    const lms = /\b(Google Classroom|Classroom|LMS|LMSs|LTI)\b/.test(sentence)
    if (/grade ?columns?|grade ?passback|gradebooks?/i.test(sentence) && !denies)
      problems.push('names a grade column, grade passback or a gradebook while classroom.gradePassback is off on Slatebox Cloud: ' + cut(sentence))
    else if (lms && !denies && (/\b(send|sends|sent|post|posts|posted|pass|passes|push|pushes|sync|syncs|return|returns)\b[^.]{0,50}\b(scores?|grades?)\b/i.test(sentence) ||
      /\b(scores?|grades?)\b[^.]{0,40}\b(to|into|back)\b[^.]{0,40}\b(Classroom|LMS|LTI)\b/i.test(sentence) || /\b(and|with) grades\b/i.test(sentence)))
      problems.push('says scores or grades go to Classroom, an LMS or LTI while classroom.gradePassback is off: ' + cut(sentence))
  }
  if (classroom.enabled !== true && (/\b(rosters?|class(es)?|class lists?|students?)\b[^.]{0,60}\b(from|out of|in from)\b[^.]{0,20}\bGoogle Classroom\b/i.test(sentence) ||
    /\b(bring|brings|import|imports)\b[^.]{0,30}\bGoogle Classroom (class|classes|roster|rosters)\b/i.test(sentence)))
    problems.push('brings classes or rosters in from Google Classroom while classroom.enabled is off on Slatebox Cloud: ' + cut(sentence))
  return problems
}

export function claimSwitchProblems(text, figures) {
  const problems = []
  const classroom = figures?.classroom || {}, mobile = figures?.mobile || {}
  const tryMinutes = figures?.live?.tryMinutes
  const editHedged = sentences(text).some(EDIT_HEDGE)
  for (const part of sections(text)) {
    const hedged = sentences(part).some(HEDGE)
    for (const sentence of sentences(part)) {
      if (!hedged) problems.push(...classroomProblems(sentence, classroom))
      if (figures?.agentsEditDirectly !== true && !editHedged && /\bedits? directly\b/i.test(sentence) && !(/self-hosted/i.test(sentence) && /\badmin/i.test(sentence)))
        problems.push('"edit directly" without "a self-hosted Slatebox whose admin turns it on" while agentsEditDirectly is off: ' + cut(sentence))
      for (const m of sentence.matchAll(/\b(\d+)-minute (free )?try\b/gi))
        if (Number(m[1]) !== tryMinutes) problems.push('says a ' + m[1] + '-minute try while live.tryMinutes is ' + tryMinutes + ': ' + cut(sentence))
      if (!tryMinutes && /\b(free try|try (Slatebox )?Live (free|for free))\b/i.test(sentence))
        problems.push('offers a Live try while live.tryMinutes is 0: ' + cut(sentence))
    }
  }
  if (!mobile.appStoreUrl && /apps\.apple\.com|Download on the App Store|\bApp Store\b[^.]{0,30}\b(download|get|install)/i.test(text))
    problems.push('links or offers the App Store while mobile.appStoreUrl is null')
  if (!mobile.playStoreUrl && /play\.google\.com\/store|\bGet it on\b/i.test(text))
    problems.push('links or offers Google Play ("Get it on") while mobile.playStoreUrl is null')
  return problems
}
