// Speed drafts: a reusable frame for each Writing task and Speaking part, so
// the structure is automatic and all thinking time goes into content.
// `model` is the whole frame with [slots] to fill; `opening`, `body` and
// `ending` are CLB 11–12 phrase banks in "Use — phrase" form. Keyed by task id.
// Claude-written study aids, not official CELPIP material.

export const DRAFTS = {
  // ---------------- Writing ----------------
  'write-email': {
    note: 'Formal frame shown. For a friend or neighbour, swap in the informal opening and ending; the body frame stays the same.',
    model: `Dear [Mr./Ms. Surname / Hiring Manager / Customer Service Team],

I am writing to [express my concern about / request / inform you of] [topic], which [what happened] on [date] at [place].

[Bullet 1] To begin with, [describe the situation precisely, with one invented detail: number, time, amount]. As a result, [the effect on you: lost time, money, plans].

[Bullet 2] What concerns me most is that [key detail]. Had [the issue] been [handled / communicated] earlier, [the problem] could easily have been avoided.

[Bullet 3] I would therefore be grateful if you could [specific request] by [date]. Should this not be possible, [reasonable alternative] would also be acceptable.

Thank you for your attention to this matter. I look forward to your prompt reply.

Sincerely,
[Your name]`,
    opening: [
      'Complaint — "I am writing to bring to your attention a recurring issue with…"',
      'Request / inquiry — "I am writing to enquire whether it would be possible to…"',
      'Thanks / praise — "I am writing to express my sincere gratitude for…"',
      'Update / information — "I am writing to inform you of a change regarding…"',
      'Context line — "As a [tenant / member / customer] of [place] since [year], I…"',
      'Informal (friend) — "Hi [name], I hope you\'re doing well! I just wanted to let you know that…"',
    ],
    body: [
      'Describe the problem — "Regrettably, …" / "To make matters worse, …"',
      'Show the effect — "As a consequence, I was forced to…" / "This has caused considerable inconvenience, since…"',
      'Explain a reason — "This stems primarily from…" / "The main reason is that…"',
      'Suggest — "It might be worth considering…" / "One possible solution would be to…"',
      'Request — "I would appreciate it if you could… by [date]." / "Failing that, …"',
      'Conditional — "Should the problem persist, …" / "Had I been informed earlier, …"',
    ],
    ending: [
      'Formal close — "Thank you for looking into this matter. I look forward to hearing from you at your earliest convenience."',
      'Warm formal — "Thank you once again for your time and understanding."',
      'Sign-off (formal) — "Sincerely," / "Kind regards," + your full name',
      'Informal close — "Let me know what you think! Take care," + your first name',
    ],
  },

  'write-survey': {
    note: 'Fill the slots in the order shown: choice, reason 1, reason 2, concession, conclusion.',
    model: `Having considered both proposals, I firmly believe that Option [A/B], [paraphrase the option], would be far more beneficial for [our community / employees / residents].

First and foremost, [reason 1]. For instance, [specific example, figure or real-life situation]. As a result, [consequence that matters to the reader].

What is more, [reason 2]. [Short example: "Last year, my neighbour…"]. This is precisely why [link back to your choice].

Granted, Option [other letter] would [its strongest advantage]. Nevertheless, [why that matters less / how your option makes up for it].

All things considered, Option [A/B] is the more [practical / sustainable / cost-effective] choice, and I sincerely hope [the council / management] will adopt it.`,
    opening: [
      'State the choice — "Having weighed both options, I am convinced that Option [A] is the wiser choice."',
      'Paraphrase first — "While both proposals have merit, Option [B], which would [paraphrase], better serves…"',
      'Strong stance — "I wholeheartedly support Option [A], as it would markedly enhance…"',
    ],
    body: [
      'Reason 1 — "First and foremost, …" / "The most compelling reason is that…"',
      'Reason 2 — "What is more, …" / "By the same token, …" / "Equally important is the fact that…"',
      'Example — "For instance, …" / "A case in point is…" / "In my own neighbourhood, …"',
      'Consequence — "As a result, …" / "This would, in turn, …" / "Consequently, …"',
      'Concession — "Granted, Option [B] would… Nevertheless, …" / "Admittedly, …; however, …"',
    ],
    ending: [
      'Conclude — "All things considered, Option [A] is clearly the more sensible choice."',
      'Restate + hope — "For these reasons, I sincerely hope the [council] will opt for…"',
      'Long-term view — "In the long run, Option [A] would benefit far more [residents / employees]."',
    ],
  },

  // ---------------- Speaking ----------------
  'spk-advice': {
    note: '90 seconds: about 10 s opening, 25 s per piece of advice, 10 s ending.',
    model: `Hi [name], I heard that [restate the problem], and I totally understand how [stressful / frustrating] that must be. Let me give you a few ideas.

First, have you considered [advice 1]? That way, [benefit]. For example, [quick example].

Another thing that might be worth trying is [advice 2], because [reason]. Otherwise, you might end up [negative result].

Finally, if I were in your shoes, I would [advice 3], since [reason].

I'm sure things will work out. Let me know how it goes, and if you need a hand, just give me a call!`,
    opening: [
      'Empathise — "Hi [name], I know you\'ve been really worried about…, and I completely understand why."',
      'Restate — "So, if I\'ve got it right, you\'re trying to… but…"',
      'Lead in — "I\'ve been in a similar situation, so here\'s what I\'d suggest."',
    ],
    body: [
      'Advise — "Have you considered…?" / "It might be worth…" / "What I would do is…"',
      'Strong advice — "If I were in your shoes, I would…" / "The last thing you want is to…"',
      'Reason — "That way, …" / "This would give you…" / "The beauty of this is that…"',
      'Warning — "Otherwise, you might end up…" / "If you don\'t…, chances are…"',
    ],
    ending: [
      'Encourage — "I\'m sure everything will work out just fine."',
      'Offer help — "If you need a hand, just give me a call."',
      'Follow up — "Let me know how it goes!"',
    ],
  },

  'spk-personal': {
    note: '60 seconds: scene (10 s), story (35 s), reflection (15 s).',
    model: `I'd like to tell you about the time [one-line summary], which happened [when] in [where].

At the time, I was [background, past continuous]. I had just [earlier event, past perfect] when, out of nowhere, [main event].

At first, I felt [precise feeling], so I [action]. After that, [what happened next]. In the end, [outcome].

Looking back, I realise that [lesson]. If it hadn't been for that experience, I would never have [what you learned or gained].`,
    opening: [
      'Introduce — "One experience that really stands out for me is the time…"',
      'Set the scene — "About [two] years ago, shortly after I had moved to [city], …"',
      'Hook — "I\'ll never forget the day when…"',
    ],
    body: [
      'Background — "I was [doing] when…" / "I had just… when…"',
      'Sequence — "At first, …" / "Shortly afterwards, …" / "Before I knew it, …"',
      'Feelings — "I was absolutely [relieved / overwhelmed / taken aback]."',
      'Turning point — "That was when it hit me that…" / "To my surprise, …"',
    ],
    ending: [
      'Reflect — "Looking back, I realise that…"',
      'Third conditional — "If it hadn\'t been for…, I would never have…"',
      'Lasting effect — "Ever since then, I have always made sure to…"',
    ],
  },

  'spk-scene': {
    note: '60 seconds: overview (10 s), 4–5 details in one direction (40 s), atmosphere (10 s).',
    model: `This picture shows [place], where [overall activity] is taking place.

In the foreground, [person] is [action]. [She / He] appears to be [feeling], probably because [reason].

To the left, [group] are [action], while [another detail]. On the right-hand side, [person / object], which [extra detail].

In the background, I can see [objects / people] who seem to be [action].

Overall, the atmosphere seems [lively / tense / relaxed], and it looks like [time of day / occasion].`,
    opening: [
      'Overview — "This picture shows a busy [place] where [activity] is taking place."',
      'Setting + time — "It looks like a [sunny afternoon] at a [farmers\' market]."',
    ],
    body: [
      'Location — "In the foreground / background, …" / "Right next to the…" / "On the left-hand side, …"',
      'Action — "A woman is rushing towards…" / "Two children are being handed…"',
      'Relative clause — "a man, who seems to be the [coach], is…"',
      'Inference — "She appears to be…, probably because…" / "He looks as if he…"',
    ],
    ending: [
      'Atmosphere — "Overall, the atmosphere seems [lively / chaotic / peaceful]."',
      'Occasion — "It looks like everyone is getting ready for…"',
    ],
  },

  'spk-predictions': {
    note: '60 seconds: lead-in (5 s), 3–4 predictions with clue + result (45 s), wider prediction (10 s).',
    model: `Judging by what I can see, a lot is about to happen in this scene.

First, [person] is bound to [prediction], because [clue in the picture]. As a result, [consequence].

Meanwhile, [person 2] is likely to [prediction], since [clue]. Chances are that [consequence].

As for [person 3], there's a good chance [prediction]; however, it's doubtful that [alternative].

Later on, [wider prediction for the whole scene].`,
    opening: [
      'Lead-in — "Judging by what I can see, a lot is about to happen here."',
      'Focus — "Let me start with the [man] in the centre of the picture."',
    ],
    body: [
      'Certain — "She is bound to…" / "He is definitely going to…"',
      'Probable — "They are likely to…" / "Chances are that…" / "There is a good chance…"',
      'Unlikely — "It is doubtful that…" / "I don\'t think he will manage to…"',
      'Clue + result — "Since [clue], …; as a result, …"',
    ],
    ending: [
      'Wider prediction — "Later on, the whole [family] will probably…"',
      'Final outcome — "By the end of the day, I expect that…"',
    ],
  },

  'spk-compare': {
    note: '60 seconds: choice (10 s), two comparisons with numbers (30 s), concession (10 s), request (10 s).',
    model: `I understand why you like [their option], but I really think [my option] is the better choice for us.

First of all, [my option] is [considerably cheaper / much closer], at only [number] compared with [number]. That would leave us [benefit].

On top of that, while [their option] offers [feature], [my option] has [better feature], which really matters because [your needs].

Admittedly, [their option] [its advantage]; however, [why it matters less].

So, all things considered, I really think we should go with [my option]. What do you say?`,
    opening: [
      'Acknowledge + choose — "I can see why you like [option], but I\'m convinced [mine] is the better fit for us."',
      'Direct — "I\'ve looked at both carefully, and I think [mine] is the smarter choice."',
    ],
    body: [
      'Compare with numbers — "It\'s [$200] cheaper and only [ten] minutes from home."',
      'Strong comparison — "considerably more spacious" / "nowhere near as convenient" / "far better value for money"',
      'Contrast — "While [yours] offers…, [mine] has…" / "whereas…"',
      'Link to needs — "Since you work from home, you\'d really benefit from…"',
      'Concede — "Admittedly, [yours] is…; however, …"',
    ],
    ending: [
      'Persuade — "So, all things considered, I really think we should go with…"',
      'Invite agreement — "What do you say?" / "Don\'t you think that makes more sense?"',
    ],
  },

  'spk-difficult': {
    note: 'Follows your 4-step structure: acknowledge, empathise, decide, solve and close.',
    model: `[Name], I'm afraid there's something I need to talk to you about. I know [acknowledge the situation].

I'm really sorry for [the inconvenience / putting you in this position]; I know how much [it means to you].

After thinking it over carefully, I've decided to [your choice], because [reason].

What I can do is [solution / alternative]. Would that work for you? Thank you so much for understanding.`,
    opening: [
      'Soft start — "[Name], I\'m afraid there\'s something I need to talk to you about."',
      'Acknowledge — "I know you were counting on me to…"',
      'Polite request — "I was wondering if we could talk about…"',
    ],
    body: [
      'Empathise — "I\'m really sorry for…; I completely understand how…"',
      'Decide — "After thinking it over carefully, I\'ve decided to…"',
      'Explain — "The thing is, …" / "The reason is that…"',
      'Solve — "What I can do is…" / "Would it be possible to…?" / "How about if I…?"',
    ],
    ending: [
      'Check — "Would that work for you?"',
      'Thank — "Thank you so much for understanding."',
      'Reassure — "I promise I\'ll make it up to you."',
    ],
  },

  'spk-opinions': {
    note: '90 seconds, 1-3-1: opinion (10 s), two reasons + concession (65 s), conclusion (15 s).',
    model: `In my view, [restate the question], and I firmly [agree / disagree], for several reasons.

First and foremost, [reason 1, e.g. economic]. For example, [specific example]. As a result, [consequence].

On top of that, [reason 2, e.g. social or personal]. In my own experience, [short personal example].

Admittedly, some people argue that [opposite view]. However, [rebuttal]. In the long run, [broader impact on society].

To wrap it all up, [restate your opinion in different words].`,
    opening: [
      'Firm stance — "In my view, [restate], and I firmly believe that…"',
      'Clear position — "I\'m strongly in favour of…, and here\'s why."',
    ],
    body: [
      'Reason — "First and foremost, …" / "On top of that, …" / "Another key point is that…"',
      'Example — "For example, …" / "In my own experience, …" / "Take [my city], for instance."',
      'Concession — "Admittedly, some people argue that… However, …"',
      'Broader view — "In the long run, …" / "From a broader perspective, …"',
    ],
    ending: [
      'Conclude — "To wrap it all up, I strongly believe that…"',
      'Restate — "That\'s why, in my opinion, … is the way to go."',
    ],
  },

  'spk-unusual': {
    note: '60 seconds: what it is (10 s), size/shape/material (20 s), positions (15 s), why strange + reactions (15 s).',
    model: `I'm looking at something really unusual: it's a [object], but [what is strange about it].

It's roughly the size of [comparison], and it's made of [material]. It's [colour], with a [shape] [part].

On top of it, there's [detail], and underneath, [detail]. On the left side, [detail].

What makes it so strange is that normally [ordinary version], whereas this one [difference].

The people around it look [reaction], as if they [interpretation].`,
    opening: [
      'Name it + twist — "I\'m looking at a [bed], but instead of…, it…"',
      'Phone-call framing — "Picture a normal [phone booth], except that…"',
    ],
    body: [
      'Size — "roughly the size of a [fridge]" / "about as tall as a [person]"',
      'Shape + material — "cylindrical, made of transparent plastic" / "slanted, propped up against…"',
      'Position — "On top of it, …" / "Underneath, …" / "Attached to the left side, …"',
      'Compare — "Normally…, whereas this one…" / "It looks like a…, except that…"',
    ],
    ending: [
      'Reactions — "The people around it look [puzzled], as if they…"',
      'Sum up — "All in all, it\'s one of the strangest [objects] I\'ve ever seen."',
    ],
  },
};
